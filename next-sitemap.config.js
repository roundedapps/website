/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.roundedapps.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
    ],
  },
  exclude: [
    "/dashboard/*", "/app", "/app/*", "/signin", "/signup",
    // Old article addresses — now redirects to /accessbox/learn/*.
    "/learn/*", "/accessbox/password-strength",
    ...["es", "pt-br", "de", "fr"].map((locale) => `/${locale}/learn/*`),
  ],
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, path) => {
    const priorities = {
      "/": 1.0,
      "/accessbox": 0.9,
      "/support": 0.6,
      "/privacy": 0.3,
      "/terms": 0.3,
      "/story": 0.5,
      "/accessbox/learn/pwned-passwords": 0.6,
      "/accessbox/learn/import-passwords": 0.6,
      "/accessbox/learn/password-strength": 0.6,
      "/accessbox/learn/password-bits": 0.6,
    };
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorities[path] ?? config.priority,
      lastmod: new Date().toISOString(),
    };
  },
};
