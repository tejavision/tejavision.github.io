# Vizag today

A one-page list of what is on in Visakhapatnam for a single day, on a map and in a list.
Live at https://tejavision.github.io/vizag/

Plain HTML, no build step, no login, no server code. It reads one JSON file and draws it.
Online only: nothing is cached or stored on the device.

```
vizag/
  index.html        the page (map, list, search, empty and stale states)
  data/events.json  the only file a refresh needs to touch
  README.md         this file
```

## Install the app

Android: download [VizagToday-1.0.apk](VizagToday-1.0.apk) (16.9 KB) and open it. Android will ask you to allow
installing from the browser the first time. Package `com.divinestudio.vizagtoday`, version 1.0, minSdk 21,
targetSdk 34. The app is a WebView around this screen, so it always shows the current published page and data.

## What the page does with the data

- Shows the events whose day is `list_date`, pins numbered to match the list, and the search box filters
  both together (title, venue, area, category, tags, price, note).
- Shows `updated_at` as "Updated 2 Jan, 06:15 · 4h ago" so an old list cannot pass for today's.
- If `list_date` is in the future it says so; if it is in the past it says the list has not been refreshed.
- If `events` is empty it says plainly that nothing has been confirmed for that date.
- If the data file fails to load it shows an error, not an empty list.

## events.json

```json
{
  "city": "Visakhapatnam",
  "list_date": "2027-01-02",
  "updated_at": "2027-01-02T06:15:00+05:30",
  "notes": "One or two sentences shown on the page about the day or the coverage.",
  "map": {
    "center": [17.706, 83.30],
    "bounds": [[17.54, 83.09], [17.93, 83.47]],
    "zoom": 12
  },
  "events": [
    {
      "id": "vu27-main-stage-sat",
      "title": "Jonita Gandhi live, then a DJ set",
      "venue": "RK Beach main stage",
      "area": "Beach Road",
      "start": "20:00",
      "end": "",
      "all_day": false,
      "category": "event",
      "tags": ["concert", "music", "dj"],
      "price": "",
      "lat": 17.7114,
      "lng": 83.3180,
      "source_name": "The Times of India, 1 Jan 2027",
      "source_url": "https://timesofindia.indiatimes.com/...",
      "note": "Anything the reader needs that the title cannot carry."
    }
  ]
}
```

### Fields

| field | required | notes |
|---|---|---|
| `city` | yes | Shown nowhere yet, kept for clarity. |
| `list_date` | yes | `YYYY-MM-DD`. The day the list is for. The page compares it with the visitor's own date. |
| `updated_at` | yes | ISO 8601 **with the +05:30 offset**. This is the "last updated" the page prints. |
| `notes` | no | One or two sentences, shown in an "About this list" box. |
| `map` | no | `center`, `bounds`, `zoom` for the map. Defaults are Visakhapatnam. |
| `events[]` | yes | May be `[]`. An empty array is a valid, deliberate state. |
| `events[].id` | yes | Stable slug. Reuse the same id when updating the same listing so links and diffs stay readable. |
| `events[].title` | yes | What it is. No hype, no invented detail. |
| `events[].venue` | yes | Venue name as published. |
| `events[].area` | no | Neighbourhood, e.g. `Beach Road`, `Siripuram`, `MVP Colony`. Searchable. |
| `events[].start` / `end` | no | `HH:MM`, 24-hour. Leave empty when the organisers did not publish a time. |
| `events[].all_day` | no | `true` shows "All day" instead of a time. |
| `events[].category` | yes | One of `event`, `sport`, `culture`, `food`, `offer`, `mall`, `opening`. Colours follow it. |
| `events[].tags` | no | Free keywords, including food type ("biryani", "street food"). All searchable. |
| `events[].price` | no | Short string, e.g. `Free`, `₹200`. Leave empty when no charge or booking route has been announced. |
| `events[].lat` / `lng` | for a pin | Decimal degrees. Without them the item stays in the list but gets no pin, so only omit when the location cannot be confirmed. |
| `events[].source_name` | yes | Publication and date, e.g. `The Hindu, 27 Dec 2026`. |
| `events[].source_url` | yes | The page it was checked against. It is the item's link on the page. |
| `events[].note` | no | Caveats: unpublished timings, "runs daily", how long it lasts. |

## Rules for a refresh

1. **Only what can be checked.** Every entry needs a `source_url` that says it, with a date on the source.
   Nothing is carried over from a previous day without re-checking it.
2. **No invented times.** If the source does not publish a start time, leave `start` empty; the page then
   prints "Time not published" instead of a guess.
3. **A coordinate or no pin.** Use a geocoded venue (Nominatim/OSM is fine). If the venue cannot be located,
   leave `lat`/`lng` out and say why in `note`.
4. **Empty is allowed.** If nothing can be confirmed for the day, set `events: []`. The page has a deliberate
   empty state for exactly that.
5. **Touch nothing else.** Only `data/events.json` changes in a refresh: `list_date`, `updated_at`, `notes`
   and `events`. `index.html` is app code and does not need to change day to day.
6. **Set `updated_at` to the real time of the edit**, in `+05:30`. The page turns that into the freshness
   line, so a wrong value here is a wrong claim on the page.
7. **One day per file.** The file describes one day. Do not mix days to fill space.

### Where the listings come from

Public sources that carry dated Visakhapatnam listings: The Hindu (Visakhapatnam city pages), The Times of
India (Vijayawada/Visakhapatnam city pages), The New Indian Express (Vizag), Vizag Updates, the district
administration and GVMC announcements, and venue or mall pages for offers and openings. BookMyShow and
District carry ticketed events with dates.

## Map

Leaflet 1.9.4 from unpkg, OpenStreetMap standard tiles, no key. Attribution is on the map. Tiles are only
requested when the page is open.
