module.exports = function (eleventyConfig) {
  // Copy static assets straight through to the build output.
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // Root favicon.ico: browsers (notably Safari) request it even when <link> icons exist.
  eleventyConfig.addPassthroughCopy("src/favicon.ico");

  // Writing page filter counts.
  eleventyConfig.addFilter("inGroup", (items, group) =>
    items.filter((i) => i.group === group),
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    // Custom-domain deploy: site served at the root.
    pathPrefix: "/",
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
