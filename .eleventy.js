const pluginRss = require("@11ty/eleventy-plugin-rss")
const eleventyAsciidoc = require("eleventy-plugin-asciidoc")
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight")
const markdownIt = require("markdown-it")
const markdownItFootnote = require("markdown-it-footnote")

/**
 * @param {import("@11ty/eleventy/src/UserConfig")} eleventyConfig
 * @returns {ReturnType<import("@11ty/eleventy/src/defaultConfig")>}
 */
module.exports = eleventyConfig => {
	const input = 'site'
	const output = "_output"


	eleventyConfig.addPlugin(pluginRss)
	eleventyConfig.addPlugin(eleventyAsciidoc, {
		template_dir: `${__dirname}/asciidoc-templates`,
	})
	eleventyConfig.addPlugin(syntaxHighlight)
	eleventyConfig.setLibrary(
		"md",
		markdownIt({
			html: true, // Enable HTML tags in source
			breaks: false,  // Convert '\n' in paragraphs into <br>
			linkify: true // Autoconvert URL-like text to links
		})
			.use(markdownItFootnote)
	)

	// Copy CSS
	// https://michaelsoolee.com/add-css-11ty/
	eleventyConfig.addPassthroughCopy(`${input}/css`)
	// Copy media
	eleventyConfig.addPassthroughCopy(`${input}/media`)
	eleventyConfig.addPassthroughCopy(`${input}/webring.json`)
	eleventyConfig.addPassthroughCopy(`${input}/webring.js`)

	return {
		passthroughFileCopy: true,
		dir: {
			input,
			output,
		}
	}
}
