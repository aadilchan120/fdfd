# LinkedIn Profile Optimizer

A lightweight web app that analyzes pasted LinkedIn profile text and suggests improvements.

## Features

- Profile strength score (0-100)
- Quick-win recommendations
- Section-level feedback
- Suggested improved headline
- Suggested improved About summary
- Sample profile loader for demo use

## Run locally

Because this is a static web app, you can open `index.html` directly in your browser.

Or run a simple local server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Notes

This app uses heuristic text analysis and does not call LinkedIn APIs.
