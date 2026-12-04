# Paw Pantry

A mobile-friendly, static pet-food shop preview with a PWA shell, eight categories, 200 generated sample products, and a local cart.

## Run and publish

Open `index.html` for a quick visual preview. For PWA and service-worker features, serve the folder over HTTPS or use a local static server. Push the files to GitHub, then select **Settings → Pages → Source → GitHub Actions**. The included workflow publishes the static site on each push to `main`.

## Preview limitations

GitHub Pages serves static files; it does not provide a database or trusted server for authentication. The preview stores only the cart and favorites in the current browser. Checkout and admin tools are intentionally disabled; orders cannot be submitted yet.

Before accepting real orders, connect Supabase for shared product/order storage, server-side order validation, and Supabase Auth with row-level security for admin tools. Never put a service-role key or admin password in frontend code.

Product photos are loaded from Wikimedia Commons and Unsplash over the network; photo availability and licensing/attribution requirements should be checked before commercial use.
