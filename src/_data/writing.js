// Pieces for the home page and the filterable Writing page, shown in the exact
// order they appear in portfolio.json. Edit pieces there, not here.
const portfolio = require("./portfolio.json");

// "type" in portfolio.json → filter group and tag text.
const types = {
  article: ["articles", "Article"],
  "review-nonfiction": ["reviews", "Review · Non-fiction"],
  "review-poetry": ["reviews", "Review · Poetry"],
  fiction: ["fiction", "Short fiction"],
};

module.exports = portfolio.map((item) => {
  if (!types[item.type]) {
    throw new Error(
      `portfolio.json: "${item.title}" has type "${item.type}". ` +
        `Use one of: ${Object.keys(types).join(", ")}.`,
    );
  }
  const [group, label] = types[item.type];
  return { ...item, group, label, yearNum: item.year };
});
