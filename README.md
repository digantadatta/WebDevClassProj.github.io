# WebDevClassProj

A static website for a web development class project. The home page lists the class projects (project name, contributor name, roll number and batch). It currently links to one project, a Whack A Mole browser game.

Live site: https://digantadatta.github.io/WebDevClassProj.github.io/

## Pages

| Page | Path | Description |
| --- | --- | --- |
| Projects list | `index.html` | Table of class projects, a short loading spinner and a dark/light mode toggle button. |
| Whack A Mole | `projects/whack_a_mole/mole.html` | A 4x4 grid game. Click a mole for +5 points, click an empty square for -2 points. The game runs for 120 seconds and then shows a report of moles hit and missed. |

## Project structure

```
.
├── index.html                       # Projects list (inline CSS and JS)
├── projects/
│   └── whack_a_mole/
│       ├── mole.html                # Game page
│       ├── script.js                # Game logic
│       ├── style.css                # Game styles
│       └── mole.png                 # Mole image
├── .github/
│   └── scripts/check-links.js       # Checks local links in the HTML files
├── .htmlvalidate.json               # html-validate rule configuration
├── .gitignore
├── LICENSE
└── README.md
```

There is no build step and there are no dependencies. The site is plain HTML, CSS and JavaScript.

## Viewing locally

Open `index.html` in a web browser. Alternatively, serve the folder with any static file server and open the printed address, for example:

```
python -m http.server 8000
```

then visit http://localhost:8000/.

## Deployment

The site is served by GitHub Pages from the root (`/`) of the `main` branch. Merging a change into `main` publishes it automatically; there is no separate deploy step.

## Checks

Two checks run automatically in GitHub Actions (`.github/workflows/ci.yml`) on every pull request and on pushes to `main`:

1. HTML validation with [html-validate](https://html-validate.org/), using the rules in `.htmlvalidate.json`. Minor style issues are warnings; real HTML errors fail the check.
2. A link check that makes sure local `href` and `src` links in the HTML files point to files that exist (case-sensitive, as on GitHub Pages).

To run them locally you need Node.js:

```
npx html-validate@9.7.2 --config .htmlvalidate.json index.html "projects/**/*.html"
node .github/scripts/check-links.js
```

## License

Released under the MIT License. See [LICENSE](LICENSE).
