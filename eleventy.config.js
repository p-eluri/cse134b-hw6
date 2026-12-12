module.exports = function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("styles.css");
    eleventyConfig.addPassthroughCopy("theme.js");
    eleventyConfig.addPassthroughCopy("explorer.js");
    eleventyConfig.addPassthroughCopy({"src/_data/projects.json": "projects-data.json"});
    eleventyConfig.addPassthroughCopy("github-repo.js");
    eleventyConfig.addPassthroughCopy("repo-preference.js");
    eleventyConfig.addPassthroughCopy("cat-facts.js");
    eleventyConfig.addPassthroughCopy("form.js");
    eleventyConfig.addPassthroughCopy("favicon.svg");
    eleventyConfig.addPassthroughCopy("assets");

    return {
        dir: {
            input: "src",
            includes: "../_includes",
            output: "_site"
        }
    };
};
