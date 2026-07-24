// ──────────────────────────────────────────────────────
// Static writings data — add your articles here!
// Each entry needs a unique `slug` (used in the URL).
// ──────────────────────────────────────────────────────

export const writings = [
    {
        id: 1,
        slug: "html-data-extraction-tool",
        title: "Building a Data Extraction Tool from Raw HTML",
        description:
            "A deep dive into building a specialized data scraping tool that parses raw HTML content to extract product metadata — including item IDs, names, configurator links, and image URLs — and exports them into structured CSV and JSON formats.",
        platform: "Project",
        date: "Jul 2026",
        url: null,
        thumbnail: "/images/data-extraction-cover.png",

        // ── Full article content (static) ──
        content: {
            overview:
                "This tool is a specialized data scraping utility designed to parse HTML content from a product configurator page. Its primary function is to extract crucial product metadata — including item IDs, product names, configurator links, and image URLs — and export this information into structured formats (CSV and JSON) for further analysis, database population, or API integrations.",

            architecture: [
                {
                    name: "input.html",
                    desc: "The source data file. Users must paste the raw HTML containing the product grid into this file.",
                },
                {
                    name: "extract.py",
                    desc: "A robust Python extraction script. It utilizes Python's built-in html.parser.HTMLParser to traverse the DOM tree safely, avoiding the pitfalls of regex-based HTML parsing.",
                },
                {
                    name: "extract.js",
                    desc: "A lightweight Node.js alternative. It leverages regular expressions (RegExp) to quickly parse the HTML string and extract the corresponding data attributes.",
                },
                {
                    name: "Output: CSV",
                    desc: "Comma-separated values file, ideal for spreadsheet applications (Excel, Google Sheets).",
                },
                {
                    name: "Output: JSON",
                    desc: "JSON file, ideal for programmatic consumption and API integration.",
                },
            ],

            prerequisites: [
                "Python 3.x (for extract.py)",
                "Node.js (for extract.js)",
            ],

            usageSteps: [
                {
                    heading: "Prepare the Data Source",
                    description:
                        "Navigate to the target product configurator page in your web browser. Open DevTools by pressing F12, then locate the HTML block containing the product listings — this is typically a grid or list container wrapping all product cards. Right-click the container element and select \"Copy → Copy outerHTML\". Paste this content into the input.html file and save it.",
                    codeSnippet: null,
                },
                {
                    heading: "Execute the Extractor",
                    description:
                        "Open your terminal, navigate to the project directory, and run either the Python or Node.js script depending on your environment:",
                    codeSnippet:
`# Using Python
python extract.py

# Or using Node.js
node extract.js`,
                },
                {
                    heading: "Verify the Output",
                    description:
                        "The terminal will output a summary table of the extracted products. You will find the generated .csv and .json files in the same directory, ready for use.",
                    codeSnippet:
`# Example terminal output:
┌─────┬────────────┬─────────────────────┬──────────────────────────┐
│  #  │  Item ID   │   Product Name      │   Image URL              │
├─────┼────────────┼─────────────────────┼──────────────────────────┤
│  1  │  PRD_001   │   Modern Panel      │   https://cdn.ex.com/... │
│  2  │  PRD_002   │   Classic Fence     │   https://cdn.ex.com/... │
└─────┴────────────┴─────────────────────┴──────────────────────────┘
✅ Exported 2 products to products.csv and products.json`,
                },
            ],

            dataSchema: [
                { field: "item_id", desc: "The unique identifier for the product model (e.g., PRD_001)." },
                { field: "product_name", desc: "The human-readable name of the product (e.g., Modern Panel)." },
                { field: "configurator_url", desc: "The absolute URL to launch the configurator for this specific item." },
                { field: "image_url", desc: "The URL pointing to the product's thumbnail/preview image." },
            ],

            techStack: ["Python", "Node.js", "HTML Parser", "RegExp"],
        },
    },
]
