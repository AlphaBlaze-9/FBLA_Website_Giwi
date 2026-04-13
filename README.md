# BHS FBLA Chapter Portal

A multi-page website for the Bridgeland High School FBLA chapter.

## Folder Structure

```
fbla-portal/
├── index.html          ← Homepage with hero banner
├── points.html         ← Points tracker (S-Number search)
├── leadership.html     ← Adviser + Officer cards
├── resources.html      ← AI chatbot + file upload
├── calendar.html       ← Event timeline (officer edit mode)
├── css/
│   └── styles.css      ← All styles
├── js/
│   └── auth.js         ← Shared authentication + navbar logic
├── img/
│   └── hero-bg.jpg     ← ⬅ PUT YOUR BACKGROUND PHOTO HERE
└── README.md
```

## How to Use

1. Open `index.html` in any browser
2. Sign in with one of the access codes:
   - **Member (view-only):** `BHSFBLA2025`
   - **Officer (edit mode):** `BHSOFFICER26`

## Adding Your Background Photo

Drop your image into the `img/` folder and name it `hero-bg.jpg`.
The homepage hero section will automatically display it with a navy overlay.

## Officer Features

When signed in with the officer code:
- **Calendar:** "+ Add New Event" button appears, plus edit/delete icons on each event
- A red "Officer" badge shows in the navbar

## Customization

- **Colors:** Edit CSS variables at the top of `css/styles.css`
- **Logo:** Replace every "BHS LOGO" placeholder box with an `<img>` tag
- **Points data:** Edit the `POINTS` object in `points.html`
- **Officers:** Edit the `officers` array in `leadership.html`
- **Events:** Edit the `events` array in `calendar.html`
