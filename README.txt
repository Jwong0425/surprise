# Birthday Love Letter

A small, mobile-friendly birthday website made with HTML, CSS and JavaScript.

## Run it
1. Open this folder in Visual Studio Code.
2. Open `index.html` with the VS Code Live Server extension (or open the file in a browser).
3. Click **Open your letter**. Music starts after this click because browsers block autoplay before user interaction.
4. The 13-photo scrapbook slideshow advances automatically. The birthday letter button appears after the last photo.

## Project files
- `index.html` — the three stages: envelope, photo slideshow and letter
- `style.css` — pink scrapbook styling, responsive layout and animations
- `script.js` — envelope interaction, music controls and slideshow
- `images/` — optimized JPG copies of the photos included in the original ZIP
- `music/music.mp3` — the music file included in the original ZIP

## Personalize it
- Edit the captions and notes in the `memories` array in `script.js`.
- Edit the letter paragraphs in `index.html` so they sound exactly like you.
- If you replace a photo, keep its filename (`memory-01.jpg` through `memory-13.jpg`) or update the matching path in `script.js`.
- The letter intentionally says “Happy 21st birthday” without a fixed date, so it won't show an incorrect date.

## Before sharing
Test the site on your phone and computer. Keep the `images` and `music` folders beside `index.html`; the site needs those files to display the photos and play the song.
