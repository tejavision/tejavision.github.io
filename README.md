# tejavision.github.io

Live at **https://tejavision.github.io/**

This is the portfolio site. You do not need to touch the design to change it.

All the words, projects, links and contact details live in **one file: `content.js`.**
`index.html` only draws the page from that file. Leave `index.html` alone.

---

## Editing on your phone (GitHub website, no app, no computer)

1. Open `github.com/tejavision/tejavision.github.io` in your phone browser.
2. Tap **content.js** in the file list.
3. Tap the **pencil** icon (top right) to edit.
4. Change the words. **Keep every `"` quote and every `,` comma exactly where it is.**
5. Scroll to the bottom and tap **Commit changes**. The site updates by itself in about a minute.

If you break something, the page shows an error instead of your text. Undo it:
open the file's **History**, tap the previous version, and copy the old lines back.

---

## The five things you will actually change

### 1. A sentence

Find the line, change the words inside the quotes:

    intro: "I build games and Android apps that work offline.",

Only change what is between the quotes. Keep the quotes and the comma at the end.

### 2. A link

Every link looks like this:

    { label: "Play", href: "https://tejavision.github.io/nightshift/" }

`label` is the text on the button. `href` is where it goes. Change the `href`
and leave the quotes alone. `primary: true` makes that link blue; drop it to make
the link plain.

### 3. Add a new game

Copy a whole game block, from its `{` to its closing `},`, and paste it under the
last one. Then change the words. It looks like this:

    {
      name: "New Game",
      tagline: "One line about the kind of game",
      description: "Two or three sentences about it.",
      image: "assets/newgame.jpg",
      tags: ["Browser", "Offline"],
      links: [
        { label: "Play", href: "https://example.com", primary: true }
      ]
    },

**Do not forget the comma** at the end of the block, after the `}`. Every block
except the last one needs it.

For the picture: upload a screenshot with **Add file → Upload files** (it lands in
the same folder as this file), then write its file name, like `yourgame.jpg`. Use a
wide picture, about 1200 pixels across. Until the picture exists, that card shows an
empty dark box.

### 4. Remove a game

Delete its whole block, from `{` to `},`. Make sure the block before it still ends
with a comma.

### 5. Contact details

    contactWhatsApp: "919032675863",     // country code and number, digits only
    contactEmail: "teja.vision20@gmail.com",

Change the number or the email inside the quotes. The WhatsApp button is built
from that number automatically.

---

## Rules that keep the page working

- Text always sits inside `"double quotes"`.
- If you need a `"` inside a sentence, write `\"` instead, or use a single quote `'`.
- Every entry ends with a comma, except the last one in a list. A comma after the
  last one is also fine.
- Do not rename `content.js` or move it out of the folder.
- Do not edit `index.html` unless you are changing the design.

## What is in the folder

    index.html      the design (do not edit for text changes)
    content.js      everything you read on the page
    *.jpg           the pictures, in the same folder
    README.md       this file

## Facts on the page

Every claim on the site is checked against the real build. There are no download
counts, no testimonials, no client names and no years of experience, because none
of those are verifiable. Keep it that way: it is the reason the page is credible.
