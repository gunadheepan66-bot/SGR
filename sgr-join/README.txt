SGR /join page files

1. Copy join.html, join.css and join.js into the root of your existing SGR repository (same folder as index.html).
2. In index.html, add this link inside the existing <nav class="nav">:
   <a href="join.html" class="nav-cta">உறுப்பினராக இணைய</a>
   If you want to keep the current contact button too, add the join link before it and give the contact link a normal nav class.
3. Commit and push to GitHub.
4. Visit https://gunadheepan66-bot.github.io/SGR/join.html

Privacy model:
- No form submission, API request, database, localStorage, cookies or analytics are used by this page.
- The selected image is read locally by the browser and drawn to an in-memory canvas.
- Reloading/leaving the page clears the generated canvas.
- Google Fonts are loaded from Google Fonts; the user's form fields and image are not sent to Google Fonts.
- The random reference code is not globally unique and cannot be verified. This is a local digital card generator, not a validated official membership registration system.
