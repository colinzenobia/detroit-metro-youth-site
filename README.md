# Detroit Metro Youth website

Plain HTML, CSS and JavaScript. There is nothing to install or build. Open `index.html` to see the page.

## Common changes

- **Events:** each event is one `<article class="card">` in `index.html`. Set `data-end` to the last day of the event (`2027-02-13`). The card comes down the next day, and the scrolling dates follow the cards. The scrolling dates in `.ticker-run` are only a backup for when JavaScript is off.
- **Events page:** `events.html` has one block per event, with `data-start` and `data-end`. Finished events get a "that's a wrap" stamp and the countdown moves on. Each event also has a file in `calendar/` for Apple and Outlook, so change that date too.
- **New here:** `new.html`. The "Pick a night" step shows the first event that isn't over, from the `night` blocks, so update those when dates change.
- **Photos:** `photos.html` has one `figure` per photo in the pile.
- **Menu:** each page has its own copy, so add a new page to all of them.
- **Ministry pages and Give:** one HTML file each, sharing `ministry.css` and `ministry.js`. The quiz verses are the list at the bottom of `ministry.js`.
- **Team page:** `team.html` has one list item per person. Baby pictures are `images/team-*.webp`, 900 by 1200.
- **Hands-on parts:** `play.js` runs the spray paint, `photos.js` runs the photo pile, and `move.js` lets people drag any photo with `class="grab"`.
- **Detroit Metro Convention registration:** when the link is live, change the button on the first card and the first `night` block in `new.html`, and the button on `events.html`.
- **Email signup:** taken off for launch because there is no email tool yet. The old form is in the history of `index.html`.
- **Old links:** `studentevangelism.html` forwards the old Squarespace address, and `404.html` catches the rest.
- **Colors and fonts:** the `:root` block at the top of `styles.css`.

## Before launch

- The site runs on GitHub Pages at `www.detroitmetroyouth.com`, so a push to `main` updates it. Keep the `CNAME` file. The domain is managed in Squarespace. "Give to DMY" goes to the Detroit Metro District giving page, where people pick the "Youth Ministries" fund.
