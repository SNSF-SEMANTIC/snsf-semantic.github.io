# snsf-semantic.github.io

The public website of SEMANTIC, served by GitHub Pages at https://snsf-semantic.github.io.

Plain HTML, CSS and JavaScript: no build step, no dependencies. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Structure

| Path | What |
|---|---|
| `index.html` | The whole site, one page with sections |
| `404.html` | Page not found |
| `assets/site.css` | Site layout, built only on the design tokens |
| `assets/site.js` | Theme switch, menu, Review demo, work package chart |
| `assets/design/` | Copy of the design language (tokens, components, logo) |
| `assets/images/` | Copies of the public diagrams |

## Rules

- **Design**: follow the design language in [SNSF-SEMANTIC/.github/design](https://github.com/SNSF-SEMANTIC/.github/tree/main/design). Ink on paper; hue only where it carries data (who acted). Buttons, chips and focus rings are ink.
- **Design files are copies.** `assets/design/` and `assets/images/` are copied from the `.github` repository (`design/` and `profile/images/`). Change them there first, then copy them here; never edit the copies.
- **Words**: English only. Use the names in the project glossary (Session, Subject, Practitioner, SEM, SEMANTIC Engine, Review...). sêma and sêmata are invariable and lower case. The system proposes, the Practitioner validates: never write that it "diagnoses" or "understands".
- **No personal data.** The Review demo uses invented, illustrative data. Never put recordings, screenshots of real Sessions or partner material on this site.
- Every page states that the project is funded by the Swiss National Science Foundation (SNSF).

## Adding news or a publication

Add an `<article class="news-item">` at the top of the News list in `index.html`. For the first publication, replace the `.empty` block under Publications with a list in the same format.

## License

Content: CC BY 4.0 (proposed). Code: Apache License 2.0. The name SEMANTIC and the logo are not covered by these licenses.
