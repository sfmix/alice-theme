/*
 * Texts in Alice's own pages. The site header and footer are in site.js.
 */
Alice.updateContent({
  header: {
    logo: "Search all", // Alice links this to its start page: the first tab
    title: "Route Browser",
    tagline: "The routes each network announces to the SFMIX route servers, and why any were filtered.",
  },
  lookup: {
    title: "Search all route servers",
    examples: [
      ["asn", "AS12276"],
      ["q", "SFMIX"],
      ["community", 63055, 1000, 1],
      ["community", 63055, 1900, 0],
      ["community", 63055, 1900, 2],
      ["community", 63055, 1984, 1],
      ["community", 63055, 1984, 3],
    ],
  },
  // The top of /data. Alice inserts this as HTML, above the license and contact.
  // The manifest comes first: it is the interface for everything automated.
  snapshots: {
    intro: `
      Daily snapshots of all routes on the SFMIX route servers, for research,
      monitoring and everything else that needs more than a lookup.
      <section class="manifest" aria-labelledby="manifest-title">
        <h2 id="manifest-title">Robots and scripts: start at the manifest</h2>
        <a class="manifest-url" href="/data/manifest.json">https://alice.sfmix.org/data/manifest.json</a>
        <p>
          This JSON document is the interface for automation. It lists the latest
          files of every route server, with format, size and SHA-256, and the
          index of all earlier snapshots. Its paths are relative to
          <code>/data/</code>.
        </p>
        <pre>curl -s https://alice.sfmix.org/data/manifest.json | jq -r '.sources[].latest.files[].path'</pre>
        <p>Please use it instead of crawling these pages or the API.</p>
      </section>`,
  },
});
