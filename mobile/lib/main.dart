import 'package:flutter/material.dart';

import 'data/catalog.dart';
import 'screens/cart_screen.dart';
import 'screens/category_screen.dart';
import 'screens/home_screen.dart';
import 'screens/order_screen.dart';
import 'screens/orders_screen.dart';
import 'screens/product_screen.dart';
import 'state/cart.dart';
import 'theme.dart';
import 'widgets/common.dart';

/// Pre-fills the cart and order history so every screen has something to show.
/// Turn off once the app is wired to a real backend.
const kDemoData = true;

void main() {
  final cart = Cart();
  if (kDemoData) _seedDemo(cart);
  runApp(KmdExpressApp(cart: cart));
}

class KmdExpressApp extends StatelessWidget {
  const KmdExpressApp({super.key, required this.cart});

  final Cart cart;

  @override
  Widget build(BuildContext context) {
    return CartScope(
      cart: cart,
      child: MaterialApp(
        title: 'KMD Express',
        debugShowCheckedModeBanner: false,
        theme: buildTheme(),
        onGenerateRoute: (settings) => MaterialPageRoute(
          settings: settings,
          builder: (_) => _route(settings.name ?? '/'),
        ),
      ),
    );
  }

  /// Routes: /  /category/:id  /product/:id  /cart  /order/:id
  /// Deep links also work on web, e.g. `#/product/p0`.
  Widget _route(String name) {
    final seg = Uri.parse(name).pathSegments;
    if (seg.length == 2) {
      switch (seg[0]) {
        case 'category':
          return CategoryScreen(initialCategoryId: seg[1]);
        case 'product':
          return ProductScreen(product: Catalog.instance.byId(seg[1]));
        case 'order':
          final order = cart.orders.where((o) => o.id == seg[1]).firstOrNull;
          if (order != null) return OrderScreen(order: order);
      }
    }
    if (seg.length == 1 && seg[0] == 'cart') return const CartScreen();
    if (seg.length == 1 && seg[0] == 'orders') return const AppShell(initialTab: 2);
    return const AppShell();
  }
}

class AppShell extends StatefulWidget {
  const AppShell({super.key, this.initialTab = 0});

  final int initialTab;

  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  late int _tab = widget.initialTab;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          IndexedStack(
            index: _tab,
            children: const [
              HomeScreen(),
              CategoryScreen(embedded: true),
              OrdersScreen(),
            ],
          ),
          if (_tab != 2)
            Align(
              alignment: Alignment.bottomCenter,
              child: CartBar(onTap: () => Navigator.of(context).pushNamed('/cart')),
            ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tab,
        onDestinationSelected: (i) => setState(() => _tab = i),
        destinations: [
          const NavigationDestination(icon: Icon(Icons.home_outlined), selectedIcon: Icon(Icons.home), label: 'Home'),
          const NavigationDestination(
            icon: Icon(Icons.grid_view_outlined),
            selectedIcon: Icon(Icons.grid_view_rounded),
            label: 'Categories',
          ),
          NavigationDestination(
            icon: Badge(
              isLabelVisible: CartScope.of(context).orders.isNotEmpty,
              smallSize: 8,
              backgroundColor: AppColors.amber,
              child: const Icon(Icons.receipt_long_outlined),
            ),
            selectedIcon: const Icon(Icons.receipt_long),
            label: 'Orders',
          ),
        ],
      ),
    );
  }
}

void _seedDemo(Cart cart) {
  final c = Catalog.instance;
  final now = DateTime.now();

  // An order placed earlier that is currently out for delivery.
  final pipe = c.inCategory('pipes').first;
  final valve = c.inCategory('taps').last;
  final primer = c.inCategory('paint')[1];
  cart.orders.add(
    Order(
      id: 'KMD480213',
      placedAt: now.subtract(const Duration(hours: 2, minutes: 10)),
      shipments: [
        Shipment(pipe.seller, [CartLine(pipe, pipe.variants[1], 6), CartLine(valve, valve.defaultVariant, 2)],
            eta: now.add(const Duration(minutes: 75))),
        Shipment(primer.seller, [CartLine(primer, primer.defaultVariant, 2)],
            eta: now.add(const Duration(hours: 3, minutes: 20))),
      ],
      total: 6 * pipe.variants[1].price + 2 * valve.price + 2 * primer.price,
    ),
  );

  // Something in the cart so the cart bar and checkout have content.
  cart.add(c.inCategory('ply').first);
  cart.add(c.inCategory('ply').first);
  cart.add(c.inCategory('hw').first);
  cart.add(c.inCategory('taps').first);
}
