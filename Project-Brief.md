Project Brief: The 2026 Avian Marine Symposium (Penguin Days)
Objective: Build a single-page, professional event invitation and RSVP website focused on marine and spheniscidae conservation. The design must be clean, authoritative, and visually crisp.

1. Tech Stack
We are keeping the architecture lightweight so you can build and deploy quickly without complex setups in VS Code.

Structure: HTML5

Styling: Tailwind CSS (via CDN for instant styling without extra files)

Interactivity: Vanilla JavaScript (for the countdown)

Hosting: Netlify or GitHub Pages (drag-and-drop deployment)

2. Core Features
To prevent scope creep, the functionality is strictly limited to these three elements:

Functional RSVP Form: Powered by Formspree to capture attendee names and emails directly to your inbox without needing a backend server.

Add to Calendar Link: A one-click utility allowing guests to save the event to their Google or Apple calendar.

Interactive Countdown: A JavaScript timer calculating the days and hours until the symposium begins to build anticipation.

3. Page Sections (Top to Bottom)
The site will be a single, smooth-scrolling page to maximize user flow and keep the information hierarchy clear.

Hero Section: High-definition, professional-grade penguin photography (using transparent PNGs), the symposium title, and a clear "Register Now" call-to-action button.

The "When & Where": The exact date, time, and a link to the venue's location map.

The Itinerary: A structured breakdown of the day's events, keynotes, and observational periods.

Registration (RSVP): The minimalist form where attendees secure their spot.

Footer: Essential contact links, copyright, and a clean sign-off.

4. Build Steps
Follow this exact order in your VS Code workspace (index.html, styles.css, script.js) to ensure a smooth development process:

The Skeleton (Structure): Write out the pure HTML. Put all your text, headings, and the RSVP form onto the page. Ignore how it looks for now; just ensure the information is correct.

The Paint (Styling): Hook up the Tailwind CSS CDN. Apply a stark white background and use the precise #007BFF blue for your primary buttons and accents. Bring in your high-resolution, studio-lit images to establish that premium, scientific feel.

The Brains (Logic): Write the JavaScript for your countdown timer in your script.js file and link your HTML form to your Formspree endpoint.

The Launch (Deployment): Drag your project folder into Netlify to generate your live URL and test it on your own device.