# Customizing this site for a remodeler

Work down this list. Save a file and the running site updates by itself.

## 1. The company (`src/config/site.ts`)

Name, phone, address, hours, license and menu links. The logo is the name in text, so changing
`name` changes it everywhere. `sampleNumber` is the house number shown until a visitor types
theirs. `lead` is the person who does the first visit.

**Booking:** `times` are the visits on offer, `closed` is the days of the week with none,
`holidays` is the dates closed every year, and `notice` is how many days ahead people must book.
Already using Calendly, Jobber, Houzz Pro or similar? Paste the link into `booking.url` and every
button goes there.

Without that link, a booking arrives as an email. Nothing checks whether that hour is free, so
**somebody has to text each person back**.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `egg`, `bluebird`, `mint` or `coral`. For the client's own brand,
copy a block, rename it and change the values. `egg` is the color that means "this stays", `door`
is the one you press, and `iron` is the dark one. Then run `npm test`: it fails if any text would
be hard to read.

## 3. Logo and typefaces

To use an image for the logo, change `Wordmark` in `src/components/demo/company.tsx`. The browser
tab icon is `src/app/icon.svg`.

For another typeface, put a `.woff2` file in `src/fonts` and point to it in `src/app/layout.tsx`.
If you change the display face, update `WIDTHS` in `src/lib/number.ts` too, so the number plate
still fits its digits.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, and describe the picture in `alt`. Use photos
at least 2000 pixels wide.

**The front door** is special. The wall above it has to be bare, because the visitor's number hangs
there. Crop the photo to 1400 by 1712, then adjust the number's place (`top-[4.5%]`) and size in
`NumberOnNail`, in `src/components/home/porch.tsx`.

## 5. Rooms, weeks and prices

- `src/content/rooms.ts`: each room's weeks and starting price. The home page sum, the Rooms page
  and the booking page all use them. The home page also names the weeks in words, in
  `src/content/home.ts`, and `npm test` fails if they disagree.
- `src/content/home.ts`: the rates behind "What would leaving cost?". Check them with a local
  agent.
- `src/lib/work.ts`: the rule for rooms done together, which is the longest one plus two fifths of
  the others.
- `src/content/living.ts`: the week-by-week kitchen. It needs as many weeks as the kitchen has in
  `rooms.ts`.

## 6. The promises and the people

- `src/content/stays.ts`: what people keep, and how it's protected.
- `src/content/people.ts`: the crew, the key and the papers.
- `src/content/visit.ts` and `src/content/privacy.ts`: the booking page and people's details.

## Before a real company goes live

- [ ] Replace every sample: crew, prices, weeks, rates, phone number and address. Search `src` for
      "sample" and for `[`.
- [ ] Put the contractor's license number on the site and in its ads. Florida requires it, so
      check the wording with the client's license holder.
- [ ] The client confirms every promise: a free first visit, a price in writing before work, the
      same crew every day, a working sink every night, knocking, one key signed for on paper, no
      surprise visitors, their own bathroom, and a photo within the hour of finding a problem.
- [ ] The client confirms how lead paint and asbestos are tested and removed, and that their
      engineer signs off on load-bearing walls.
- [ ] Rewrite the lines that claim real experience, such as "the window from 1911", unless they're
      true.
- [ ] Get written consent wording for text messages from the client's lawyer or texting service.
- [ ] Replace the photos with the company's own finished jobs and real crew, with permission. See
      [CREDITS.md](CREDITS.md).
- [ ] A lawyer reviews `src/content/privacy.ts` and how the company handles what people send.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a
      booking.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the
      panel and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
