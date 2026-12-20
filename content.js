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
});
