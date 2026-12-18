# Kingdom Hill Church of God website

A static, mobile-first site for Kingdom Hill Church of God, 2049 Utica Ave, Brooklyn, NY 11234.
It has no build step: open `index.html` in a browser, or serve the folder with any static host.

## Files

- `index.html`: every section (Visit, About, Ministries, Events, Give)
- `assets/css/style.css`: brand colors (navy, ivory, gold and slate from the logo) and layout
- `assets/js/main.js`: the mobile menu, plus code that hides each event after its date
- `assets/img/`: the logo, with its black background made transparent, and the favicons

## Updating

- **Events:** copy an `<article class="event" data-date="YYYY-MM-DD">` block in `index.html`.
  Each event hides itself the day after its date. When no events are left, the page shows a "coming soon" note.
- **Still to fill in:** search `index.html` for `TODO(Gary)`. Two items are left: the regular Sunday service time and an online giving link.

## Preview locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
