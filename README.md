# Tanvi Dixit · personal site

Live at https://tanvidixit2804.github.io/

Single static page: no build step. GitHub Pages deploys it automatically
(`.github/workflows/static.yml`) on every push to `main`.

## Files
- `index.html`: all content
- `style.css`: all styling (tokens at the top)
- `script.js`: nav highlight, mobile menu, photo filters and photo viewer
- `assets/profile.jpg`: hero photo
- `assets/tanvi_resume.pdf`: public résumé (no phone number or home address)
- `assets/photos/`: Outdoors gallery photos (resized, location data removed)

## Adding a photo to Outdoors
1. Resize to about 1400px on the long side and add it to `assets/photos/`.
2. In `index.html`, copy one `<figure class="snap">` block inside `<div class="snaps">`.
3. Change the `src`, `width`/`height`, `alt`, the place in `<small>` and the caption in `<span>`.
4. Set `data-cat` to `high`, `water`, `sky` or `moments` so the filters pick it up.
