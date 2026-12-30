# Detroit Metro Youth website

Plain HTML, CSS and JavaScript. There is nothing to install or build. Open `index.html` to see the page.

## Common changes

- **Events:** each event is one `<article class="card">` in `index.html`. Set `data-end` to the last day of the event (`2027-02-13`). The card comes down the next day, and the scrolling dates follow the cards. The scrolling dates in `.ticker-run` are only a backup for when JavaScript is off.
- **Events page:** `events.html` has one block per event, with `data-start` and `data-end`. Finished events get a "that's a wrap" stamp and the countdown moves on. Each event also has a file in `calendar/` for Apple and Outlook, so change that date too.
- **Ministry pages and Give:** one HTML file each, sharing `ministry.css` and `ministry.js`. The quiz verses are the list at the bottom of `ministry.js`.
- **Team page:** `team.html` has one list item per person. For Alberto, replace the yellow `blank` box with an `<img class="grab">` like the others.
- **Hands-on parts:** `play.js` runs the spray paint and photo pile, and `move.js` lets people drag any photo with `class="grab"`.
- **Convention registration:** when the link is live, change the button on the first card and the "Pick a night" step (`#next-text`, `#next-link`), and the button on `events.html`.
- **Email signup:** put the email tool's form address in the form's `action=""`. Until then the form saves nothing and points people to Instagram.
- **Colors and fonts:** the `:root` block at the top of `styles.css`.

## Before launch

- "Give to DMY" on `give.html` still goes to the giving page on the current Squarespace site. It needs a direct giving link before the domain moves.
- `student-leadership.html` says applications are closed. When they open, change that section and link the form.
