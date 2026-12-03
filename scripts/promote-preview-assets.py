#!/usr/bin/env python3
"""Promote selected successful-CI browser captures into optimized static assets."""
from __future__ import annotations
import argparse
import json
from pathlib import Path
from PIL import Image

PREVIEWS = {
    "commerce-storefront": {
        "desktop": "commerce-storefront-evidence/commerce-preview-desktop.png",
        "mobile": "commerce-storefront-evidence/commerce-preview-mobile.png",
        "alt": "FORMA Objects storefront with product collection and editorial hero",
    },
    "operations-dashboard": {
        "desktop": "operations-dashboard-evidence/operations-dashboard-preview-desktop.png",
        "mobile": "operations-dashboard-evidence/operations-dashboard-preview-mobile.png",
        "alt": "Northstar Operations dashboard with service health metrics and incident overview",
    },
    "appointment-booking": {
        "desktop": "appointment-booking-evidence/appointment-booking-preview-desktop.png",
        "mobile": "appointment-booking-evidence/appointment-booking-preview-mobile.png",
        "alt": "Stillpoint Studio appointment booking flow with service selection and session summary",
    },
    "creative-portfolio": {
        "desktop": "creative-portfolio-evidence/creative-portfolio-preview-desktop.png",
        "mobile": "creative-portfolio-evidence/creative-portfolio-preview-mobile.png",
        "alt": "Aster Studio creative portfolio with editorial typography and selected projects",
    },
}

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--run-id", required=True)
    args = parser.parse_args()
    source_root = args.source.resolve()
    output_root = Path("assets/previews")
    output_root.mkdir(parents=True, exist_ok=True)
    manifest = {"source_run_id": args.run_id, "format": "WebP", "quality": 84, "previews": {}}
    for slug, variants in PREVIEWS.items():
        manifest["previews"][slug] = {"alt": variants["alt"], "files": {}}
        for viewport in ("desktop", "mobile"):
            relative = variants[viewport]
            matches = list(source_root.rglob(Path(relative).name))
            if len(matches) != 1:
                raise SystemExit(f"Expected exactly one {relative}; found {len(matches)}")
            with Image.open(matches[0]) as image:
                image = image.convert("RGB")
                max_width = 1440 if viewport == "desktop" else 780
                if image.width > max_width:
                    height = round(image.height * max_width / image.width)
                    image = image.resize((max_width, height), Image.Resampling.LANCZOS)
                target = output_root / f"{slug}-{viewport}.webp"
                image.save(target, "WEBP", quality=84, method=6)
                manifest["previews"][slug]["files"][viewport] = {
                    "path": f"/assets/previews/{target.name}",
                    "width": image.width,
                    "height": image.height,
                    "bytes": target.stat().st_size,
                }
    (output_root / "browser-captures-manifest.json").write_text(
        json.dumps(manifest, indent=2) + "\n", encoding="utf-8"
    )
    total = sum(entry["bytes"] for preview in manifest["previews"].values() for entry in preview["files"].values())
    print(f"Promoted 8 browser captures from CI run {args.run_id}; total WebP size: {total:,} bytes")

if __name__ == "__main__":
    main()
