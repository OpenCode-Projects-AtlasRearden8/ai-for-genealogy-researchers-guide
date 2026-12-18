# Family Historian Manual

A beginner manual for family historians, designed to help people who are drowning in uncited sources, DNA match lists, and conflicting records across platforms. It covers AI-assisted source citation building, evidence correlation, research question framing, and report drafting, checked against genealogy standards. Education only, calm step-by-step tone.

Created by Asdale Dynamics, LLC (Indiana, formed October 2026).

## Usage

Run the offline validation and automated tests from the project root:

```bash
npm test
node validate.js
```

Serve the static HTML site locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/site/index.html` in a browser.

The full documentation lives in the `docs/` folder:
- [Getting Started](docs/getting-started.md)
- [Citation Templates](docs/citation-templates.md)
- [Research Logs & DNA Match Tracker](docs/research-logs-and-dna.md)

For more details see the project's [README](../README.md) or the [static site](../site/index.html).
