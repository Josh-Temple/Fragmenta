# Pose plates

The site ships static WebP figures and projected guide paths only. The offline renderer uses [Mannequin.js](https://boytchev.github.io/mannequin.js/docs/licence.html) (GPL-3.0, separate terms for generated figures) and Three.js (MIT). No model or runtime is distributed in the website.

From this directory, in a Python virtual environment:

```sh
npm install --prefix . --no-save --package-lock=false mannequin-js@5.2.3 three@0.187.0
pip install playwright
playwright install chromium
python generate.py
```

Set CHROME_BIN to use an existing Chromium executable. Inspect both variants after changing the joint angles. Image encoding can vary by browser version.
