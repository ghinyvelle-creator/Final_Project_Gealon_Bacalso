DURDAS DESSERTS WEBSITE — BEGINNER SETUP

1. Extract the ZIP file.
2. Open the "durdas-desserts-website" folder in VS Code.
3. Open index.html. Right-click and choose "Open with Live Server".
   If Live Server is not installed: go to Extensions, search "Live Server", install it, then try again.
4. The website uses three main files:
   - index.html: website structure and content
   - style.css: colors, layout, fonts, responsive design
   - script.js: product filtering, cart, demo sign-in/sign-out, checkout and contact form behavior

CUSTOMIZE YOUR WEBSITE
- Edit product names, descriptions and prices in the "products" array near the top of script.js.
- Replace the image URLs in the products array and the CSS background-image URLs with your own dessert photos.
- To add music: place an MP3 file inside the assets folder and name it "your-song.mp3", or change the source in index.html.
- Update the contact details in index.html if needed.

IMPORTANT LIMITATIONS
- Sign-in/sign-up is a front-end demonstration using localStorage. It is not secure authentication and must not be used for real customer accounts.
- Orders are saved only in the current browser/device. There is no owner/admin order inbox yet.
- GCash and bank transfer are payment-method selections only. No money is collected or transferred.
- To accept real orders, receive messages, manage accounts, and process payments, connect a secure backend/database and an approved payment provider. Never store card numbers, CVV, or real passwords in this front-end demo.
