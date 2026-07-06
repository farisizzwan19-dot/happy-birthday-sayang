# Happy Birthday Sayang

A premium, romantic, interactive birthday website built with only HTML, CSS, and vanilla JavaScript.

Features
- Landing with animated petals, sparkles, and soft pink gradient
- Envelope that opens to reveal a typed love letter
- Memory Garden with clickable flowers that open memory cards
- Polaroid Photo Gallery with fullscreen modal and heart particles
- 23 Reasons: interactive gift boxes with ribbon that unties and progress tracking
- Love Meter that animates to "Infinity Love ♾❤️" with confetti
- Interactive Birthday Cake with 23 candles to blow out; fireworks & confetti on completion
- Final night-sky scene with stars, moon, lanterns, and heart explosion
- Smooth CSS animations, canvas fireworks, mouse-trail sparkles, cursor hearts
- Music control (play after user interaction, mute/unmute)
- Responsive layout for desktop and mobile
- Accessibility: respects prefers-reduced-motion, readable fonts, ARIA where helpful
- Easter eggs:
  - Press "I" → shows "I Love You ❤️"
  - Double-click moon → "You're My Favorite Person ❤️"

Folder Structure
/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── music.mp3 (your music file)
│   ├── flower.png
│   ├── heart.png
│   ├── envelope.png
│   └── photos/
│       ├── photo1.jpg
│       ├── photo2.jpg
│       ├── photo3.jpg
│       ├── photo4.jpg
│       ├── photo5.jpg
│       ├── photo6.jpg
│       ├── photo7.jpg
│       └── photo8.jpg
└── README.md

How to use
1. Place your image assets and music file into the `assets/` folder with the names above.
2. Open `index.html` in a browser or host on GitHub Pages.
3. Click "Open My Surprise" to begin. Music will start only after you interact.

Customization
- All text content is in `script.js` (letter, memories, reasons), so you can edit there.
- Styles are in `style.css`—colors, radius, fonts, and glass effects are defined as variables.
- Add or replace photos in `assets/photos/` (the gallery expects `photo1.jpg` .. `photo8.jpg`).

Accessibility notes
- The site respects the user's `prefers-reduced-motion` setting and reduces animations when set.
- Fonts are chosen for readability and elegant styling. You can change fonts in the HTML head.

License
- Use freely for personal birthday cards and celebrations.

Enjoy — and Happy Birthday Sayang! ❤️