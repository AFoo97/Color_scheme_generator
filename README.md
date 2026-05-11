# Color Scheme Generator

A small light-background color scheme generator built with HTML, CSS, and JavaScript.

## Files

- `index.html` - app markup, form controls, palette area, and swatch template.
- `styles.css` - light UI styling, responsive layout, and swatch presentation.
- `script.js` - calls The Color API scheme endpoint, renders colors, and copies hex values.
- `dev-server.mjs` - tiny dependency-free local server for previewing the app.
- `README.md` - project notes and steps.

## Steps Followed

1. Created the base HTML structure with a color picker, scheme mode dropdown, submit button, and palette display.
2. Added light-background CSS inspired by the provided Figma reference: white app surface, subtle border, compact toolbar, and five color columns.
3. Wired the app to `https://www.thecolorapi.com/scheme` with `hex`, `mode`, and `count=5`.
4. Rendered the API response as swatches with hex values and color names.
5. Added click-to-copy behavior for both the color swatch and the hex label.
6. Added a fallback palette so the page still shows useful colors if the API request fails.

## Run

Open `index.html` in a browser, or run the local static server from this folder.

```powershell
node dev-server.mjs
```

Then visit `http://localhost:8000`.
