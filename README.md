# Stay Put: demo remodeler website by GMAX Digital Solutions

Stay Put is a **made-up** home remodeler in Jacksonville. This is a portfolio demo of a website
for Florida remodelers, built so it can become a real one by editing a few files.

> **All content is sample data.** The crew, prices, rates, weeks and contact details are invented,
> and the photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

People who love their street but have outgrown their house are afraid of losing the life they
built. So the site holds one thing still, the visitor's own house number, and lets the rooms
change behind it.

- **Yellow means "this stays."** It's on the number, the tape and the sum you'd lose by leaving.
- **Words sit on painted boards**, fixed to an edge of the screen. No photo is darkened to fit text.
- **The colors come from the photos:** the pink front door, the green bathtub, the dark shutters.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3060>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                  | Edit                     |
| ------------------------------------------ | ------------------------ |
| Name, phone, address, hours, booking times | `src/config/site.ts`     |
| Colors                                     | `src/config/palettes.ts` |
| Photos                                     | `src/config/images.ts`   |
| Rooms, weeks and starting prices           | `src/content/rooms.ts`   |
| What stays, and how it's protected         | `src/content/stays.ts`   |
| The week-by-week kitchen                   | `src/content/living.ts`  |
| The crew and their papers                  | `src/content/people.ts`  |
| Wording of every other page                | `src/content/*.ts`       |

## The interactive parts

- **The house number** (home): a text box dressed as the number on the house. It hangs over the
  front door, stays put while the rooms scroll past, and turns up in sentences on every page.
- **What stays** (home and its own page): tap a line to tape it down, or add your own. Page one of
  the plan writes itself, saying how each thing is protected.
- **What would leaving cost?** (home): slide to a house price. It adds up what moving alone costs
  and says what that money could do here, using the prices in `rooms.ts`.
- **Open a door** (rooms): five painted doors. Below, tape several rooms to see how long they
  take together.
- **Week by week** (living through it): slide through nine weeks. The louder the week, the bigger
  the word.
- **Put out two chairs** (booking): the number, the rooms and the tape are already filled in. Only
  open days are offered, worked out in Florida time, and the server checks every answer again.

What a visitor types is kept in their own browser tab and sent only if they book. The samples on
show (house 1027, three taped things, two rooms) are never sent.

## Motion

The number counts up the street to the house, the one over the door swings on its nail, tape goes
down, doors open on their hinges, painted boards slide in, and the page glides as you scroll.
Visitors who ask their device for less motion get none of it. See `src/components/motion`.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their company's name and city and switch colors.
It changes only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Oak+and+Main&city=Tampa&palette=bluebird
```

`palette` is `egg`, `bluebird`, `mint` or `coral`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis
smooth scroll, Zod, and Resend for optional email. Vitest and ESLint for checks. There is no
database.

| Command             | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                             |
| `npm test`          | Checks colors, photos, dates, sums, content and the form |
| `npm run typecheck` | Catches mistakes in the config and content files         |
| `npm run lint`      | Code checks                                              |
| `npm run build`     | Builds the live version                                  |

## Credits

Photos: see [CREDITS.md](CREDITS.md). Corben and Gabarito are used under the SIL Open Font
License (`src/fonts`).
