import 'package:flutter/widgets.dart';

import '../data/models.dart';

class CartLine {
  CartLine(this.product, this.variant, this.qty);

  final Product product;
  final Variant variant;
  int qty;

  int get total => variant.price * qty;
  int get mrpTotal => variant.mrp * qty;
}

class Cart extends ChangeNotifier {
  final Map<String, CartLine> _lines = {};

  /// Placed orders, newest first.
  final List<Order> orders = [];

  static String _key(Product p, Variant v) => '${p.id}|${v.label}';

  List<CartLine> get lines => _lines.values.toList();
  bool get isEmpty => _lines.isEmpty;
  int get itemCount => _lines.values.fold(0, (s, l) => s + l.qty);
  int get subtotal => _lines.values.fold(0, (s, l) => s + l.total);
  int get mrpTotal => _lines.values.fold(0, (s, l) => s + l.mrpTotal);

  int qtyOf(Product p, [Variant? v]) =>
      _lines[_key(p, v ?? p.defaultVariant)]?.qty ?? 0;

  void add(Product p, [Variant? v]) {
    final variant = v ?? p.defaultVariant;
    _lines.update(
      _key(p, variant),
      (l) => l..qty += 1,
      ifAbsent: () => CartLine(p, variant, 1),
    );
    notifyListeners();
  }

  void remove(Product p, [Variant? v]) {
    final key = _key(p, v ?? p.defaultVariant);
    final line = _lines[key];
    if (line == null) return;
    if (line.qty <= 1) {
      _lines.remove(key);
    } else {
      line.qty -= 1;
    }
    notifyListeners();
  }

  void clear() {
    _lines.clear();
    notifyListeners();
  }

  /// Each seller ships separately, so the cart is split into shipments.
  Map<Seller, List<CartLine>> get bySeller {
    final out = <Seller, List<CartLine>>{};
    for (final l in _lines.values) {
      out.putIfAbsent(l.product.seller, () => []).add(l);
    }
    return out;
  }
}

/// Pricing rules shared by the cart and order screens.
class Fees {
  static const freeDeliveryAbove = 2999;
  static const perShipment = 49;
  static const bulkyHandling = 79;
  static const bulkyCategories = {'ply', 'tiles'};

  static int delivery(int subtotal, int shipments) =>
      subtotal >= freeDeliveryAbove ? 0 : perShipment * shipments;

  static int handling(Iterable<CartLine> lines) =>
      lines.any((l) => bulkyCategories.contains(l.product.category.id)) ? bulkyHandling : 0;
}

class Shipment {
  Shipment(this.seller, this.lines, {DateTime? eta}) : _eta = eta;

  final Seller seller;
  final List<CartLine> lines;
  final DateTime? _eta;

  /// A shipment leaves when its slowest item is ready.
  DateTime get eta =>
      _eta ?? lines.map((l) => l.product.deliveryAt).reduce((a, b) => a.isAfter(b) ? a : b);

  double get distanceKm =>
      lines.map((l) => l.product.distanceKm).reduce((a, b) => a < b ? a : b);
}

class Order {
  Order({required this.id, required this.placedAt, required this.shipments, required this.total});

  final String id;
  final DateTime placedAt;
  final List<Shipment> shipments;
  final int total;

  DateTime get eta =>
      shipments.map((s) => s.eta).reduce((a, b) => a.isAfter(b) ? a : b);
  int get itemCount => shipments.fold(0, (s, sh) => s + sh.lines.fold(0, (a, l) => a + l.qty));
}

extension CartShipments on Cart {
  List<Shipment> get shipments =>
      [for (final e in bySeller.entries) Shipment(e.key, e.value)]
        ..sort((a, b) => a.eta.compareTo(b.eta));

  int get deliveryFee => Fees.delivery(subtotal, bySeller.length);
  int get handlingFee => Fees.handling(lines);
  int get grandTotal => subtotal + deliveryFee + handlingFee;

  Order placeOrder() {
    final order = Order(
      id: 'KMD${DateTime.now().millisecondsSinceEpoch % 1000000}',
      placedAt: DateTime.now(),
      shipments: shipments
          .map((s) => Shipment(s.seller, [for (final l in s.lines) CartLine(l.product, l.variant, l.qty)]))
          .toList(),
      total: grandTotal,
    );
    orders.insert(0, order);
    clear();
    return order;
  }
}

class CartScope extends InheritedNotifier<Cart> {
  const CartScope({super.key, required Cart cart, required super.child})
      : super(notifier: cart);

  static Cart of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<CartScope>()!.notifier!;
}
