# Portfolio source — krisnaaroraa-cpu.github.io

Source for [my portfolio site](https://krisnaaroraa-cpu.github.io/): video editing, motion graphics and Blender 3D.

## What this is

A static site with no build step and no framework. Open `index.html` and it runs.

```
index.html              the page
assets/css/site.css     all styling
assets/js/site.js       the reel player, scroll behaviour, section transitions
assets/data/works.js    the work index: one object per piece, this is the only file to edit to add work
assets/media/           posters, stills and the video files
assets/credentials/     the Google Ads Video certification
teleprompter/           a small offline teleprompter page (not linked from the menu)
```

To add a piece: drop `<slug>.mp4` and `<slug>-poster.jpg` into `assets/media/`, then append an object to `PIECES` in `assets/data/works.js`. Nothing else needs touching.

## The work in it

Edits, motion pieces and 3D studies made by me, plus a few samples made for real briefs. Every piece is labelled in the site itself:

- **practice** — made to learn, not for a client.
- **sample** — made for a brief, not a paid job.
- Where a piece uses free-licence stock footage, the piece says so in its own note.

Kadak is an invented brand, not a client. No paid-client work is claimed anywhere on the site.

## Running it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly works too, except the video pieces, which need a server for range requests.
