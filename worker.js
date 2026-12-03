export default {
  async fetch(request, env) {
    // Matching files are served directly; unmatched paths use the same asset router.
    return env.ASSETS.fetch(request);
  }
};
