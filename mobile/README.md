# KMD Express (Flutter)

Quick-commerce app concept for interior materials — plywood, taps, pipes,
paint, tools and hardware delivered to site, mostly the same day, from
sellers around Mumbai.

![Screens](screenshots/overview.png)

## Screens

| Screen | File | What it shows |
| --- | --- | --- |
| Home | `lib/screens/home_screen.dart` | Delivery ETA header, search, promo, 12-category grid, "Arriving today" rail, nearby sellers rail |
| Category | `lib/screens/category_screen.dart` | Category sidebar + product grid, filters (arrives today / fastest / nearest / price) |
| Product | `lib/screens/product_screen.dart` | Variants (thickness, size, finish), delivery card, seller card, specs, similar items |
| Cart / checkout | `lib/screens/cart_screen.dart` | Items split into one shipment per seller with its own ETA, bill, address, pay bar |
| Order tracking | `lib/screens/order_screen.dart` | Route map, live ETA, per-shipment timeline, delivery partner |
| Orders | `lib/screens/orders_screen.dart` | Order history |

Every product card shows the **seller name**, the **seller's distance from
Mumbai** and the **delivery date and time**.

## Building the real product

Step-by-step prompts for turning this prototype into a launched app (backend,
payments, seller and driver apps, admin panel, store release) are in
[`docs/build-prompts.md`](docs/build-prompts.md).

## Mock data

`lib/data/catalog.dart` holds about 35 products. Seller, distance (2–50 km) and
ETA are generated from a fixed random seed, so they look varied but stay the
same between runs. Delivery is estimated as 1.5 h + travel time + up to 4 h of
packing. About 1 listing in 10 takes an extra day. Anything that would land
outside 8 AM–10 PM moves to the next morning, so most items arrive within a day.

`kDemoData` in `lib/main.dart` fills the cart and adds one active order. Set it
to `false` to start with an empty cart.

## Run

```bash
cd mobile
flutter pub get
flutter run                      # device / emulator
flutter run -d chrome            # web
```

Deep links work on web, e.g. `/#/product/p0`, `/#/cart`, `/#/order/KMD480213`.

No packages beyond Flutter itself. Inter is bundled in `assets/fonts`
(SIL Open Font License).
