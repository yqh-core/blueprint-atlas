export default {
  async fetch(request, env) {
    // Serve the generated static site through the Worker asset binding.
    // Matching files are served directly by Cloudflare before this handler runs.
    return env.ASSETS.fetch(request);
  }
};
