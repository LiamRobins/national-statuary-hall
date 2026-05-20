// Tiny helper around Wikipedia's REST API summary endpoint.
//
// fetchWikiSummary("Norman_Borlaug") → Promise<{title, thumbnail, original, wikiUrl, extract}>
// Returns null if the request fails (rather than throwing). Caches results.

(function () {
  const cache = new Map();

  async function fetchWikiSummary(slug) {
    if (!slug) return null;
    if (cache.has(slug)) return cache.get(slug);

    const url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(slug);
    const promise = fetch(url, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j) return null;
        return {
          title: j.title,
          thumbnail: j.thumbnail ? j.thumbnail.source : null,
          original: j.originalimage ? j.originalimage.source : null,
          wikiUrl: j.content_urls ? j.content_urls.desktop.page : ("https://en.wikipedia.org/wiki/" + encodeURIComponent(slug)),
          extract: j.extract || ""
        };
      })
      .catch(() => null);
    cache.set(slug, promise);
    return promise;
  }

  function wikiPageUrl(slug) {
    return "https://en.wikipedia.org/wiki/" + encodeURIComponent(slug);
  }

  window.fetchWikiSummary = fetchWikiSummary;
  window.wikiPageUrl = wikiPageUrl;
})();
