# netpress

The Netpress homepage at https://netpress.com/.

## Publishing

Every push to `main` is checked, built and published to GitHub Pages from `public/`
(`.github/workflows/deploy.yml`), so `main` is what's live.

## Local preview

```
npm run build
npm run server
```

Then open http://localhost:8000/.
