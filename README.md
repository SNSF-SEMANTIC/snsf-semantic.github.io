# snsf-semantic.github.io

The public web page of SEMANTIC, served by GitHub Pages at https://semantic.care.

For now it is a single landing page: name, one sentence on what SEMANTIC is, the project line and the contact address. Plain HTML and CSS, no build step, no scripts, no cookies, no tracking, and nothing loaded from outside (the Sora font is served from `assets/fonts/`).

```
python -m http.server 8000
```

## Structure

| Path | What |
|---|---|
| `index.html` | The landing page |
| `404.html` | Page not found |
| `assets/landing.css` | Styles; colour and type values from the design language |
| `assets/design/logo/` | Wordmark and mark, copied from the `.github` repository |
| `assets/fonts/` | Sora (SIL Open Font License 1.1, see `OFL.txt`) |
| `CNAME` | Custom domain for GitHub Pages |

## The full website

The first version of the website (approach, architecture, research, partners, team, news) is not served. It is kept in the history of this repository (commit `65af8e5`); the coordinator's PC also has it on a local branch, which is not on GitHub. It comes back only by a decision of the coordinator.

## Rules

- Follow the design language in [SNSF-SEMANTIC/.github/design](https://github.com/SNSF-SEMANTIC/.github/tree/main/design). Logo files are copies: change them there first.
- English only. Use the project glossary names. The system proposes, the practitioner validates.
- No personal data, no recordings, no partner material.
- State that the project is funded by the Swiss National Science Foundation (SNSF).

## License

Content: CC BY 4.0 (proposed). The name SEMANTIC and the logo are not covered. Sora: SIL Open Font License 1.1.
