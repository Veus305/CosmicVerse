# Arngren

Online store for bikes, scooters, drones and gadgets. Static site, no build step.

## Run
Open `index.html`, or serve the folder: `python3 -m http.server`.

## Structure
- `index.html` – markup, metadata, dialogs
- `style.css` – styles, themes, responsive layout
- `script.js` – catalogue, search, filters, sorting, cart, settings
- `j1.jpg`–`j5.jpg`, `Cutout_2.jpg` – product images and logo
- `manifest.webmanifest` – install metadata

## Features
Search, category filters, sorting, deals view, persistent cart with quantities and checkout, light/dark/auto theme, six font styles, help centre, responsive layout with mobile tab bar, loading screen, WCAG-minded accessibility (skip link, labels, focus states, reduced motion).

## Edit products
Edit the `products` array at the top of `script.js`.
