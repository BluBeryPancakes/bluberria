# Encyclopaedia Imperialis Bluberriana

The historical encyclopedia of the Blueberry Empire of Bluberria, home of the Bluberrian warriors, the crown province of Pancakistan, and His Imperial Majesty Emperor Pancakes.

A plain static site: HTML, one stylesheet, and a little JavaScript. There is no build step.

## Pages

| File | Article |
|---|---|
| `index.html` | Main page |
| `emperor.html` | Emperor Pancakes |
| `empire.html` | The Empire, with map and provinces |
| `provinces/pancakistan.html` | Pancakistan, the crown jewel |
| `warriors.html` | Bluberrian Warriors |
| `chronicles.html` | Timeline of the eras |

Shared files live in `assets/` (`css/style.css`, `js/site.js`, `img/crest.svg`).

## Preview locally

```sh
cd ~/bluberria
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Adding an article

1. Copy an existing page, such as `warriors.html`. For a page inside `provinces/`, copy `provinces/pancakistan.html` so the `../` paths stay correct.
2. Set `data-page` on `<body>` and add a link with a matching `data-nav` to the sidebar on **every** page.
3. Follow the article pattern: `h1`, `.from`, an optional `.infobox`, a `.lede` paragraph, `.toc`, sections, "See also", and `.references`.

## Editing "On this day"

The events list lives in `assets/js/site.js`. Months are imperial names mapped to common months (Frostberry = January … Longnight = December).
