# KMD Express — step-by-step build prompts

Prompts for building KMD Express from the current design prototype
(`mobile/`) into a launched product, using an AI coding agent such as
Claude Code.

## How to use this file

1. Start a **new agent session for each phase**. Paste **Part A (project
   context)** first, then that phase's prompt from **Part C**.
2. Work through the phases in order. Each one assumes the previous one is
   merged.
3. At the end of each phase, check the **Done when** list yourself before
   moving on. Run the app and click through it. Don't rely only on the
   agent's summary.
4. **Part B** lists the work an agent cannot do for you: business
   registration, accounts, KYC. Start it on day one, because some steps take
   weeks.
5. Wherever a prompt says `<…>`, replace it with your own value before
   pasting.

---

## Part A — Project context (paste at the start of every session)

```text
You are working on KMD Express, a quick-commerce marketplace for interior and
construction materials in Mumbai (plywood, boards, taps, pipes and fittings,
paint, power and hand tools, door and cabinet hardware, electricals, lighting,
kitchen fittings, adhesives, tiles and laminates). Customers order from
nearby independent sellers and get delivery to their home or site, mostly the
same day.

Repository: acehuyr/KMD-WEB. The repo root is a Next.js marketing website; do
not change it unless the task says so. The Flutter app lives in `mobile/`.

What exists today (a design prototype, no backend):
- `mobile/lib/theme.dart` — design tokens (warm off-white canvas, forest
  green brand #1B4D3E, amber #F5B301 used only for speed/ETA cues, Inter font
  bundled in `mobile/assets/fonts`). Keep this visual language.
- `mobile/lib/data/catalog.dart` — mock catalogue: ~35 products, 12
  categories, generic sellers; seller, distance and ETA are random from a
  fixed seed.
- `mobile/lib/state/cart.dart` — cart, shipments (one per seller), fees
  (free delivery over ₹2,999, ₹49 per shipment otherwise, ₹79 bulky handling
  for ply/tiles), orders.
- Screens in `mobile/lib/screens/`: home, category (sidebar + grid), product
  detail, cart/checkout (split by seller), order tracking (route map +
  timeline), orders list. Shared widgets in `mobile/lib/widgets/`.
- `kDemoData` in `mobile/lib/main.dart` seeds a demo cart and order.
- Every product card shows the seller name, the seller's distance and the
  delivery date/time. That must stay true in every version.

Target architecture:
- Customer app, seller app and driver app: Flutter (Android + iOS).
- Backend: Supabase (Postgres + PostGIS, Auth with phone OTP, Storage,
  Realtime, Edge Functions).
- Push: Firebase Cloud Messaging (push only; no other Firebase backend).
- Payments: Razorpay Standard Checkout; seller settlement via Razorpay Route
  (or manual payouts if Route is not enabled on the account).
- Maps and distance: Ola Maps or Google Maps Platform, behind one interface so
  the provider can be swapped.
- SMS OTP: MSG91 as Supabase's SMS provider.
- Admin panel: a separate Next.js app in `admin/`, deployed as its own Vercel
  project.
- CI/CD: Codemagic for store builds; GitHub Actions for tests and analysis.

Rules for every session:
1. Read the relevant existing code before changing it. Reuse existing
   widgets, theme tokens and formatting helpers (`mobile/lib/format.dart`:
   Indian rupee grouping, delivery labels) instead of duplicating them.
2. Before adding a package, check its current version and docs on pub.dev or
   npm. Use the latest stable release, and say which version you chose and why.
3. Never commit secrets. Mobile config goes through `--dart-define-from-file`
   with a git-ignored `env/*.json` and a committed `env/example.json`. Server
   secrets live only in Supabase Edge Function secrets or Vercel env vars.
   Ship only the Supabase anon key in apps, and rely on Row Level Security.
4. All money is stored as integer paise in the database and shown as rupees
   in the UI. All times are stored in UTC and shown in Asia/Kolkata.
5. Write tests for the logic you add: unit tests for pricing, ETA and state;
   widget tests for key screens; SQL tests for RLS policies.
6. Run `flutter analyze` and `flutter test` (and `npm run lint` / `npm run
   build` for web code) before you finish. Fix all errors. Report anything you
   could not run.
7. Make small, focused commits with clear messages, and work on a feature
   branch.
8. If a step needs an account, key or decision only I can provide, stop and
   ask me, listing exactly what you need. Do not invent credentials or sign
   up for paid services.
9. At the end, give me: what you built, how to run it, what you tested,
   what is left or blocked, and anything I must do by hand.
```

---

## Part B — Things you must do yourself (start on day one)

An agent cannot do these. Several have waiting periods, so run them in
parallel with Phases 1–3.

| # | Task | Why / notes | Typical wait |
|---|---|---|---|
| 1 | Register the business (proprietorship, LLP or Pvt Ltd), get a GST number, open a current account | Needed for Razorpay KYC, store organization accounts and invoices | 1–3 weeks |
| 2 | Apply for a **D-U-N-S number** (free) | Needed for Apple and Google **organization** developer accounts | Up to 30 days |
| 3 | Create a **Google Play Console organization account** ($25, one time) | Personal accounts must run a 12-tester, 14-day closed test before going public | Days |
| 4 | Enroll in the **Apple Developer Program** ($99/yr, about ₹8,700) through the Apple Developer app | Needed for TestFlight and the App Store | Days to 2 weeks |
| 5 | Create a **Supabase** organization; start on Free, move to Pro ($25/mo) before launch | Backend | Minutes |
| 6 | Create a **Firebase** project (for push only) | FCM | Minutes |
| 7 | **Razorpay** account and KYC; ask sales about **Route** for marketplace splits | Payments; Route pricing is negotiated and needs approval | 1–3 weeks |
| 8 | **MSG91** account and **DLT registration** (entity, sender ID, OTP template) | Indian SMS regulations; OTP won't deliver without it | 1–2 weeks |
| 9 | **Ola Maps** or **Google Maps Platform** keys, with billing alerts | Maps, geocoding, distance | Minutes |
| 10 | **Codemagic** account linked to GitHub | iOS builds without a Mac | Minutes |
| 11 | Check the "KMD Express" trademark; buy a domain | Brand protection, links, emails | Days |
| 12 | Privacy policy, terms of use, refund and cancellation policy, seller agreement | Both stores, the DPDP Act and the Consumer Protection (E-Commerce) Rules require them. Have a lawyer review. | 1–2 weeks |
| 13 | Sign **5–10 pilot sellers** in one area (for example Andheri); collect their catalogue, prices, stock, location, opening hours and how they deliver today | Real data for launch | Ongoing |

---

## Part C — Phase prompts

### Phase 1 — Restructure the prototype into production foundations

```text
Goal: turn `mobile/` from a single prototype into a foundation that three
apps (customer, seller, driver) can share, without changing how the customer
app looks.

Do this:
1. Restructure into a Flutter workspace (Dart pub workspaces, or melos if
   workspaces don't fit):
   - `mobile/apps/customer` — the current app, moved here
   - `mobile/apps/seller` — empty shell app
   - `mobile/apps/driver` — empty shell app
   - `mobile/packages/core` — theme.dart, format.dart, shared widgets
     (ProductArt, EtaBadge, PriceTag, SectionTitle…), models, and the
     Supabase client setup
   Move the Inter fonts to `core` and reference them from there.
2. State management: migrate the customer app from InheritedNotifier to
   Riverpod (current stable). Keep the behaviour identical.
3. Routing: migrate to go_router with the same paths as today (/,
   /category/:id, /product/:id, /cart, /order/:id, /orders). Support
   deep links on Android and iOS.
4. Environments: add dev and prod flavours (Android productFlavors, iOS
   schemes) with app ids `com.kmd.express.customer[.dev]`,
   `com.kmd.express.seller[.dev]` and `com.kmd.express.driver[.dev]`. Config
   comes from `--dart-define-from-file=env/dev.json`; commit
   `env/example.json` only, and git-ignore the rest.
5. Put the mock catalogue behind a repository interface
   (`CatalogRepository`, `OrderRepository`) with a `Mock…` implementation,
   so Phase 3 can swap in Supabase without touching the screens.
6. Add app icons and splash screens (flutter_launcher_icons,
   flutter_native_splash) using a simple placeholder logo, the brand green
   and the amber bolt motif.
7. Add GitHub Actions: on every PR touching `mobile/`, run `flutter analyze`
   and `flutter test` for all packages.
8. Add widget tests: the home screen renders categories; adding to cart shows
   the cart bar; checkout groups items by seller; fees are correct at
   ₹2,998, ₹2,999 and ₹3,000.

Done when:
- All three apps build for Android (`flutter build apk --flavor dev`) and the
  customer app looks and behaves exactly as before.
- `flutter analyze` is clean, tests pass, and CI is green.
- `mobile/README.md` explains the workspace, flavours and how to run each app.
```

### Phase 2 — Supabase backend: schema, security, core functions

```text
Goal: create the database and server logic for the marketplace in Supabase,
managed as code with the Supabase CLI under `supabase/` at the repo root.

Do this:
1. Initialise the Supabase CLI project and use local development
   (`supabase start`). All schema changes are SQL migrations in
   `supabase/migrations`.
2. Enable PostGIS. Create these tables (snake_case, uuid primary keys,
   created_at/updated_at, money in paise):
   - profiles (id = auth.users.id, role: customer | seller_staff | driver |
     admin, name, phone)
   - sellers (name, gstin, phone, location geography(Point), address,
     opening hours as jsonb per weekday, packing_minutes default 30,
     delivery_radius_km, is_active, rating, razorpay_account_id)
   - seller_members (seller_id, profile_id, role owner|staff)
   - categories (slug, name, icon_key, tint_hex, sort_order)
   - products (category_id, brand, name, description, specs jsonb, images
     text[], is_bulky)
   - variants (product_id, label, mrp_paise, sku)
   - listings (seller_id, variant_id, price_paise, stock_qty, is_active) —
     the same variant can be sold by several sellers
   - addresses (profile_id, label, line1, line2, landmark, pincode,
     location geography(Point), is_default)
   - carts and cart_items (server-side cart so it syncs across devices)
   - orders (customer_id, address snapshot jsonb, status, item_total_paise,
     discount_paise, delivery_fee_paise, handling_fee_paise, total_paise,
     payment_status, razorpay_order_id, razorpay_payment_id, placed_at)
   - shipments (order_id, seller_id, driver_id, status: pending | accepted |
     packed | picked_up | out_for_delivery | delivered | cancelled |
     rejected, eta, distance_km, delivery_otp, proof_photo_path,
     status timestamps)
   - shipment_items (shipment_id, listing_id, product and variant name
     snapshot, price_paise, qty)
   - drivers (profile_id, vehicle_type bike|tempo, vehicle_number,
     is_online, current_location geography(Point), last_seen_at)
   - device_tokens (profile_id, fcm_token, platform)
   - fee_config (single row: free_delivery_above_paise=299900,
     per_shipment_paise=4900, bulky_handling_paise=7900, commission_pct)
3. Row Level Security on every table:
   - customers read the active catalogue and only their own addresses, cart
     and orders;
   - seller members read and write only their own seller's listings and
     shipments;
   - drivers read only shipments assigned to them and update only their own
     location;
   - admins (role = admin) can do everything.
   Write pgTAP tests (or SQL test scripts) proving each policy, including
   negative cases.
4. Postgres functions (RPC), SECURITY DEFINER only where needed:
   - `nearby_listings(lat, lng, category_slug?, search?, sort?)` — active
     listings with stock, from sellers whose delivery radius covers the
     point, returning price, seller name, distance_km (ST_Distance) and an
     estimated delivery time.
   - `estimate_eta(seller_id, lat, lng, at)` — now + packing_minutes +
     travel time (assume 20 km/h city average for now; Phase 3 can call a
     maps API), rounded up to 15 minutes. If that is outside the seller's
     opening hours or outside 8 AM–10 PM IST, move it to the next opening
     slot. Unit-test this with times around 7 PM, 9:45 PM and Sunday closures.
   - `place_order(address_id)` — in one transaction: re-read cart prices
     and stock, lock and decrement stock, split items into one shipment per
     seller, compute fees from fee_config, create the order with
     payment_status = pending, and return the order and totals. Fail cleanly
     if stock or prices changed.
   Distance shown to customers: from the seller to the customer's selected
   address. When no address is set, measure from Mumbai city centre (lat
   18.9388, lng 72.8354) and label it "km from Mumbai", as the prototype does.
5. Storage buckets: product-images (public read, sellers write their own),
   delivery-proofs (private; driver writes, customer/seller/admin read for
   their own shipments).
6. Realtime: enable for shipments and drivers.current_location.
7. Seed script (`supabase/seed.sql`): the 12 categories, the ~35 prototype
   products and variants from `catalog.dart`, 9 sellers placed at real
   locations around Mumbai (Andheri, Bandra, Dadar, Kurla, Thane, Vashi,
   Bhiwandi, Vasai, Borivali) with listings, and one test user per role.
8. Generate Dart types or hand-write models matching the schema in
   `mobile/packages/core`.

Done when:
- `supabase db reset` builds everything from scratch with seed data.
- The RLS tests and ETA tests pass.
- `supabase/README.md` documents the schema (with a short ER diagram in
  Mermaid), how to run locally, and how to push migrations to the hosted
  project.
- You list the exact steps I must run to link and push to my hosted Supabase
  project (I will run them myself).
```

### Phase 3 — Customer app on real data: login, addresses, catalogue, cart

```text
Goal: the customer app works end to end on Supabase, up to (not including)
payment.

Do this:
1. Implement `SupabaseCatalogRepository` and `SupabaseOrderRepository` and
   switch to them via a provider. Keep the mock ones for tests and for a
   `demo` flavour.
2. Auth: phone number + OTP with Supabase Auth (SMS provider MSG91 is
   configured in the dashboard; for local dev use Supabase's test OTPs).
   Screens: phone entry with a +91 prefix and 10-digit validation, OTP entry
   with resend timer and auto-read on Android, and a name capture on first
   login. Let people browse without logging in, and require login at
   checkout.
3. Addresses: list, add and edit. Use a map-pin picker built on a
   `MapsProvider` interface with one implementation (Ola Maps or Google
   Maps, whichever key I provide), plus search and reverse geocoding. Check
   serviceability (some seller covers the pin) and show a friendly "not
   delivering here yet" state if none does.
4. Home header shows the real selected address and the fastest real ETA.
   Product cards and detail pages show the real seller, distance from the
   delivery address and ETA from `nearby_listings`. If several sellers list
   the same variant, the product page shows "Other sellers" with their
   price, distance and ETA, and lets the customer pick one.
5. Search: search box on home opens a search screen with debounce, recent
   searches and category suggestions, backed by Postgres full-text search
   (add the index in a migration).
6. Cart: server-side cart synced with the local state; works offline and
   syncs on login; shows price or stock changes clearly.
7. Images: real product photos from Storage with caching
   (cached_network_image) and the existing ProductArt as placeholder and
   fallback.
8. Empty, loading and error states for every screen; pull to refresh.
9. Analytics events (Firebase Analytics): view_item, add_to_cart,
   begin_checkout, search. Crash reporting with Crashlytics.

Done when:
- A new user can log in with OTP, set an address by map pin, browse real
  listings with correct distance and ETA, search, and fill a cart that
  survives an app restart and a reinstall-plus-login.
- Tests cover the repositories (with a fake Supabase client), the address
  serviceability state and the cart sync logic.
```

### Phase 4 — Payments and order placement

```text
Goal: customers can pay and place orders safely; money reaches sellers.

Do this:
1. Edge Function `create-payment`: calls `place_order`, creates a Razorpay
   order for total_paise (receipt = order id), stores razorpay_order_id, and
   returns what the app needs to open checkout. Razorpay keys live only in
   function secrets.
2. App: open Razorpay Standard Checkout (razorpay_flutter) with UPI first,
   then cards and netbanking. Handle success, failure and user cancel. On
   success, call `verify-payment`.
3. Edge Function `verify-payment`: verify the signature with HMAC-SHA256 and
   mark the order paid. Also add a `razorpay-webhook` function (verify the
   webhook signature; handle payment.captured, payment.failed and
   refund.processed) so orders are correct even if the app closes
   mid-payment. Make both idempotent.
4. Unpaid orders: a scheduled function cancels orders still pending after
   15 minutes and restores stock.
5. Seller settlement: if Route is enabled, create transfers per shipment
   (shipment total minus commission_pct) on the seller's linked account, held
   until the shipment is delivered. If Route is not enabled, write a
   `payouts` table that the admin panel can export for manual payout. Make
   this choice a config flag.
6. Refunds: function to refund a cancelled or rejected shipment (full or
   partial) and update payout records.
7. GST invoice: generate a PDF invoice per shipment (seller as supplier, with
   GSTIN, HSN codes from product specs, tax split) stored in Storage and
   downloadable from the order screen. Ask me before choosing tax rates; give
   me a table to confirm.
8. Order confirmation screen, then go straight to tracking (existing
   screen, now on real data).

Done when:
- In Razorpay test mode: successful UPI and card payments, a failed payment,
  a cancelled payment and a killed-app-mid-payment case all leave the order
  in the right state, with no double stock deduction.
- Function tests cover signature verification (valid and tampered), the
  webhook being idempotent, and the pending-order expiry.
```

### Phase 5 — Seller app

```text
Goal: sellers can run their side of the business from `mobile/apps/seller`.

Do this:
1. Login with phone OTP; access only if the profile is a seller_member.
   Owners can invite staff by phone number.
2. Orders inbox with Realtime updates and a loud, repeating alert for new
   shipments. The seller must accept within a configurable time (default 5
   minutes) or the shipment auto-rejects and the customer is refunded for
   that part.
3. Shipment detail: items with quantities, pick list, "Mark packed", and an
   assigned driver with contact. Print or share a packing slip.
4. Catalogue: list own listings; edit price and stock; toggle active; add a
   listing by choosing an existing product and variant (seller product
   creation goes to admin for approval); upload photos with compression.
5. Store settings: opening hours, packing time, delivery radius, store open
   or closed toggle (closing hides listings immediately).
6. Earnings: today, this week and this month; list of payouts and their status.
7. Same design language as the customer app (core theme), optimised for a
   busy shop counter: large tap targets, high contrast, works in Hindi and
   Marathi as well as English (set up i18n with ARB files; English complete,
   with placeholders for the other two).

Done when:
- On two devices: a customer places an order, the seller phone rings within
  seconds, the seller accepts and packs, and the customer's tracking screen
  updates live.
- RLS prevents a seller from seeing another seller's data (test it).
```

### Phase 6 — Driver app and live tracking

```text
Goal: deliveries can be assigned, tracked live and proven.

Do this:
1. `mobile/apps/driver`: login with OTP (driver role only), online/offline
   toggle, list of assigned jobs.
2. Assignment: start with manual assignment from the admin panel and seller
   app (pick from online drivers sorted by distance). Put assignment behind an
   interface so automatic assignment or a third-party fleet API (for example
   Porter) can be added later. Write a short design note for that.
3. Job flow: navigate to seller (open Google Maps or Ola Maps app via intent)
   → "Picked up" with item checklist → navigate to customer → "Delivered"
   with the 4-digit delivery OTP shown to the customer in their app, plus a
   proof photo upload.
4. Location: while online and on a job, send location every 10–15 seconds
   (foreground service on Android with a visible notification; proper
   background location permissions and usage strings on iOS). Stop when
   offline. Respect battery: lower frequency when stationary.
5. Customer tracking screen: replace the drawn route with a real map showing
   the driver's live position (Realtime), the route polyline from the maps
   provider and a live ETA. Keep the existing timeline and cards.
6. Edge cases: customer not reachable (call button, wait timer, return to
   seller flow), partial delivery, and a failed delivery reason.

Done when:
- A full delivery runs on three real devices (customer, seller, driver),
  with live movement visible to the customer and an OTP-verified handover.
- Location permission denial and app-killed-mid-job are handled gracefully.
```

### Phase 7 — Notifications and admin panel

```text
Goal: everyone gets timely updates, and I can operate the marketplace.

Part 1 — Push notifications:
1. FCM in all three apps; store tokens in device_tokens; refresh on login
   and on token rotation; remove on logout.
2. A database trigger on shipment and order status changes calls an Edge
   Function that sends the right message: customer (accepted, out for
   delivery with ETA, delivered, refund issued); seller (new order, payment
   captured, driver arriving); driver (new job assigned).
3. Tapping a notification deep-links to the right screen.

Part 2 — Admin panel in `admin/` (new Next.js app, separate from the
marketing site; deployed as its own Vercel project):
- Before writing code, read the Next.js docs bundled in
  `admin/node_modules/next/dist/docs/`. This Next.js version has breaking
  changes from what you may know. Follow any deprecation notices.
- Supabase Auth login restricted to role = admin, with server-side checks on
  every route.
- Live orders board (Realtime) with filters by status, seller and area;
  manual driver assignment; cancel and refund actions with a reason.
- Sellers: onboarding form, KYC documents upload, approve or suspend, set
  commission, view performance (acceptance rate, average packing time,
  cancellations).
- Catalogue: approve seller-submitted products, edit categories, bulk import
  products from CSV.
- Drivers: onboard, documents, online map.
- Payouts: list, export CSV, mark as paid.
- Config: fees, service areas (draw or select pincodes), banners shown on the
  customer home screen.
- Use the KMD Express visual language (forest green, amber accents, Inter)
  but in a dense, practical admin layout.

Done when:
- Every status change sends the right push to the right person on a real
  device.
- I can onboard a seller, approve their products, watch an order move live,
  assign a driver and issue a refund entirely from the admin panel.
- `admin/README.md` covers local setup, env vars and Vercel deployment.
```

### Phase 8 — Quality, compliance and release

```text
Goal: the apps are ready for store submission and a pilot launch.

Do this:
1. Testing: raise coverage on pricing, ETA, cart and order state machines;
   add integration tests (integration_test) for login → address → add to
   cart → pay (Razorpay test mode) → delivered, using a seeded staging
   project.
2. Performance: check startup time and scrolling on a low-end Android phone
   (2–3 GB RAM). Paginate listings, size images properly, and remove
   rebuild hot spots.
3. Accessibility: semantic labels on icons and buttons, minimum 48 px tap
   targets, text scaling up to 1.3× without overflow, and colour contrast
   checked (amber backgrounds always carry dark text).
4. Security review: RLS on every table, no secrets in the app bundle,
   webhook signatures verified, rate limits on OTP and payment functions,
   input validation in every Edge Function. Give me a written summary.
5. Privacy and compliance: in-app account deletion (stores require it),
   data export on request, links to the privacy policy, terms and refund
   policy inside the app, an accurate Play Data Safety form and Apple privacy
   nutrition labels (draft both for me), and location permission rationale
   screens.
6. CI/CD with Codemagic (`codemagic.yaml`): on tags `customer-v*`,
   `seller-v*` and `driver-v*`, build release Android App Bundles and iOS
   IPAs, sign them (I will add keystores and App Store Connect API keys as
   Codemagic secrets — tell me exactly which), upload Android builds to the
   Play internal testing track and iOS builds to TestFlight.
7. Store listing kit for each app in `mobile/store/`: title, short and full
   description (English; Hindi optional), keywords, category, phone and
   tablet screenshots generated from the app in a fixed demo state, feature
   graphic, support URL and email placeholders, and reviewer notes with a
   demo login and test OTP.
8. A release checklist (`mobile/RELEASE.md`) covering version bump rules,
   tagging, what to test on TestFlight and Play internal testing, staged
   rollout percentages, and rollback steps.
9. Monitoring: Crashlytics alerts, Supabase usage and spend alerts, Razorpay
   webhook failure alerts, and a simple uptime check on Edge Functions.

Done when:
- Signed builds of all three apps are on Play internal testing and TestFlight
  via Codemagic.
- The integration test passes against staging.
- I have a filled-in store listing kit and a release checklist to follow.
```

---

## Part D — Launch sequence (you, after Phase 8)

1. **Staging pilot (1–2 weeks):** 5–10 sellers in one area, staff and friends
   as customers, real payments in small amounts. Fix what breaks.
2. **Play Store:** organization account → internal testing → production
   with a **staged rollout** (10% → 50% → 100%).
3. **App Store:** TestFlight → submit with reviewer notes and demo login →
   release manually after approval.
4. **Seller and driver apps:** these can stay on TestFlight and Play
   closed testing (or private distribution) during the pilot, since only your
   partners use them.
5. **After launch:** watch crash-free rate, order acceptance time, on-time
   delivery %, and cancellations by reason every week. Expand one area at a
   time.
