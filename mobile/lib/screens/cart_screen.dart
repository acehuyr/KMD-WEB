import 'package:flutter/material.dart';

import '../format.dart';
import '../state/cart.dart';
import '../theme.dart';
import '../widgets/common.dart';

class CartScreen extends StatelessWidget {
  const CartScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final cart = CartScope.of(context);

    if (cart.isEmpty) {
      return Scaffold(
        appBar: AppBar(title: const Text('Your cart')),
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(32),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.shopping_bag_outlined, size: 56, color: AppColors.inkMuted),
                const SizedBox(height: 12),
                const Text('Your cart is empty', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
                const SizedBox(height: 4),
                const Text(
                  'Add ply, fittings or paint — most items reach your site today.',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: AppColors.inkMuted),
                ),
                const SizedBox(height: 20),
                FilledButton(
                  onPressed: () => Navigator.of(context).popUntil((r) => r.isFirst),
                  child: const Text('Browse materials'),
                ),
              ],
            ),
          ),
        ),
      );
    }

    final shipments = cart.shipments;
    final savings = cart.mrpTotal - cart.subtotal;
    final toFree = Fees.freeDeliveryAbove - cart.subtotal;

    return Scaffold(
      appBar: AppBar(
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Checkout'),
            Text(
              '${cart.itemCount} items · ${shipments.length} shipment${shipments.length == 1 ? '' : 's'}',
              style: const TextStyle(fontSize: 12, color: AppColors.inkMuted, fontWeight: FontWeight.w500),
            ),
          ],
        ),
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
        children: [
          if (savings > 0)
            _Banner(
              color: AppColors.brandSoft,
              icon: Icons.savings_outlined,
              text: 'You save ${rupees(savings)} on this order',
            ),
          if (toFree > 0) ...[
            const SizedBox(height: 8),
            _Banner(
              color: AppColors.amberSoft,
              icon: Icons.local_shipping_outlined,
              text: 'Add ${rupees(toFree)} more for free delivery',
            ),
          ],
          const SizedBox(height: 12),
          for (var i = 0; i < shipments.length; i++) ...[
            _ShipmentCard(index: i + 1, total: shipments.length, shipment: shipments[i]),
            const SizedBox(height: 12),
          ],
          const _AddressCard(),
          const SizedBox(height: 12),
          _BillCard(cart: cart),
          const SizedBox(height: 12),
          const Text(
            'Bulky items (ply, tiles) are delivered by tempo with one helper for unloading at ground level.',
            style: TextStyle(fontSize: 11.5, color: AppColors.inkMuted, height: 1.4),
          ),
        ],
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          color: AppColors.surface,
          border: Border(top: BorderSide(color: AppColors.line)),
        ),
        child: SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(16, 10, 16, 12),
            child: Row(
              children: [
                const SizedBox(
                  width: 96,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text('PAY USING', style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w800, color: AppColors.inkMuted, letterSpacing: 0.8)),
                      SizedBox(height: 2),
                      Row(
                        children: [
                          Icon(Icons.account_balance_wallet_outlined, size: 16),
                          SizedBox(width: 4),
                          Text('UPI', style: TextStyle(fontWeight: FontWeight.w800)),
                          Icon(Icons.keyboard_arrow_up, size: 18),
                        ],
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: FilledButton(
                    onPressed: () {
                      final order = cart.placeOrder();
                      Navigator.of(context).pushReplacementNamed('/order/${order.id}');
                    },
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(rupees(cart.grandTotal)),
                        const Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [Text('Place order'), SizedBox(width: 2), Icon(Icons.chevron_right)],
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _Banner extends StatelessWidget {
  const _Banner({required this.color, required this.icon, required this.text});

  final Color color;
  final IconData icon;
  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(12)),
      child: Row(
        children: [
          Icon(icon, size: 18, color: AppColors.brand),
          const SizedBox(width: 8),
          Text(text, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
        ],
      ),
    );
  }
}

class _ShipmentCard extends StatelessWidget {
  const _ShipmentCard({required this.index, required this.total, required this.shipment});

  final int index;
  final int total;
  final Shipment shipment;

  @override
  Widget build(BuildContext context) {
    final sameDay = isSameDay(shipment.eta);
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.line),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(14, 14, 14, 12),
            child: Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: sameDay ? AppColors.amber : AppColors.brandSoft,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(sameDay ? Icons.bolt : Icons.schedule, color: AppColors.ink),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Arrives ${deliveryLabel(shipment.eta)}',
                        style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        'Shipment $index of $total · ${shipment.seller.name}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 12, color: AppColors.inkMuted),
                      ),
                      Text(
                        '${shipment.distanceKm} km from Mumbai',
                        style: const TextStyle(fontSize: 12, color: AppColors.inkMuted),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const Divider(),
          for (final l in shipment.lines)
            Padding(
              padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
              child: Row(
                children: [
                  SizedBox(width: 56, height: 56, child: ProductArt(product: l.product, size: 28, radius: 12)),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          l.product.name,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, height: 1.25),
                        ),
                        const SizedBox(height: 2),
                        Text(l.variant.label, style: const TextStyle(fontSize: 12, color: AppColors.inkMuted)),
                      ],
                    ),
                  ),
                  const SizedBox(width: 8),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      AddButton(product: l.product, variant: l.variant),
                      const SizedBox(height: 6),
                      Text(rupees(l.total), style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800)),
                    ],
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

class _AddressCard extends StatelessWidget {
  const _AddressCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.line),
      ),
      child: Row(
        children: [
          const CircleAvatar(
            radius: 20,
            backgroundColor: AppColors.brandSoft,
            child: Icon(Icons.home_work_outlined, color: AppColors.brand, size: 20),
          ),
          const SizedBox(width: 12),
          const Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Delivering to site', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w800)),
                SizedBox(height: 2),
                Text(
                  'Flat 1204, Tower B, Link Road, Andheri West, Mumbai 400053',
                  style: TextStyle(fontSize: 12.5, color: AppColors.inkMuted, height: 1.35),
                ),
              ],
            ),
          ),
          TextButton(onPressed: () {}, child: const Text('Change')),
        ],
      ),
    );
  }
}

class _BillCard extends StatelessWidget {
  const _BillCard({required this.cart});

  final Cart cart;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.line),
      ),
      child: Column(
        children: [
          const Align(
            alignment: Alignment.centerLeft,
            child: Text('Bill details', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800)),
          ),
          const SizedBox(height: 10),
          _BillRow('Item total (MRP)', rupees(cart.mrpTotal)),
          _BillRow('Product discount', '-${rupees(cart.mrpTotal - cart.subtotal)}', valueColor: AppColors.success),
          _BillRow(
            'Delivery (${cart.bySeller.length} shipment${cart.bySeller.length == 1 ? '' : 's'})',
            cart.deliveryFee == 0 ? 'FREE' : rupees(cart.deliveryFee),
            valueColor: cart.deliveryFee == 0 ? AppColors.success : null,
          ),
          if (cart.handlingFee > 0) _BillRow('Bulky item handling', rupees(cart.handlingFee)),
          const Padding(padding: EdgeInsets.symmetric(vertical: 8), child: Divider()),
          _BillRow('To pay', rupees(cart.grandTotal), bold: true),
        ],
      ),
    );
  }
}

class _BillRow extends StatelessWidget {
  const _BillRow(this.label, this.value, {this.valueColor, this.bold = false});

  final String label;
  final String value;
  final Color? valueColor;
  final bool bold;

  @override
  Widget build(BuildContext context) {
    final style = TextStyle(
      fontSize: bold ? 16 : 13,
      fontWeight: bold ? FontWeight.w800 : FontWeight.w500,
    );
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          Expanded(child: Text(label, style: style.copyWith(color: bold ? null : AppColors.inkMuted))),
          Text(value, style: style.copyWith(color: valueColor, fontWeight: bold ? FontWeight.w800 : FontWeight.w700)),
        ],
      ),
    );
  }
}
