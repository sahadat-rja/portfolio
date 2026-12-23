Md. Sahadat Hossain - portfolio v5 (static site, no build step, no frameworks)

Run: open index.html through any static host (or: python3 -m http.server).
Content: content.js (window.SITE): works, journey chapters, contact. Images: work/. Fonts: fonts/ (self-hosted). Styles: inline template CSS + css/extra.css. Scripts: js/core.js (lightbox, grid), js/app.js (hanging gallery, video row, filters, journey, contact).

External requests (verified at runtime):
- Fonts, images, thumbnails and the CV are all local.
- The only third-party request is the muted YouTube preview in the video row (youtube-nocookie.com). It loads one player at a time, only while that row is on screen and the tab is visible, and is removed when you scroll away, change video or open the viewer.
- It is skipped with reduced-motion, Data Saver or a 2G/3G connection. The thumbnail and the "Watch on YouTube" link always remain.
- Facebook reels are not embedded: they open as a link.
- The WhatsApp button opens wa.me only when clicked.

Contact: WhatsApp, email and phone links are generated from contact.phone and contact.email in content.js.
Address is intentionally not published.
Statistics (2000+ designs, 600+ videos, 5+ years) are the owner's own figures and are shown as supplied. Verify before using them in a bid or contract.
