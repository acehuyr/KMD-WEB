import 'package:flutter/material.dart';

import '../data/models.dart';
import '../format.dart';
import '../state/cart.dart';
import '../theme.dart';

/// Product "photo" placeholder: category tint with a large glyph.
/// Swap for `Image.network` once real product photography exists.
class ProductArt extends StatelessWidget {
  const ProductArt({super.key, required this.product, this.size = 64, this.radius = 14});

  final Product product;
  final double size;
  final double radius;

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: BoxDecoration(
        color: product.category.tint,
        borderRadius: BorderRadius.circular(radius),
      ),
      child: Center(
        child: Icon(product.category.icon, size: size, color: AppColors.ink.withValues(alpha: 0.72)),
      ),
    );
  }
}

/// Amber bolt pill — the quick-commerce speed cue.
class EtaBadge extends StatelessWidget {
  const EtaBadge({super.key, required this.eta, this.dense = false});

  final DateTime eta;
  final bool dense;

  @override
  Widget build(BuildContext context) {
    final sameDay = isSameDay(eta);
    return Container(
      padding: EdgeInsets.symmetric(horizontal: dense ? 6 : 8, vertical: dense ? 3 : 4),
      decoration: BoxDecoration(
        color: sameDay ? AppColors.amber : AppColors.surface,
        borderRadius: BorderRadius.circular(6),
        border: sameDay ? null : Border.all(color: AppColors.line),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(sameDay ? Icons.bolt : Icons.schedule, size: dense ? 12 : 14, color: AppColors.ink),
          const SizedBox(width: 2),
          Text(
            etaShort(eta),
            style: TextStyle(fontSize: dense ? 10.5 : 12, fontWeight: FontWeight.w800, color: AppColors.ink),
          ),
        ],
      ),
    );
  }
}

/// Seller name, distance from Mumbai and delivery slot, stacked.
class SellerMeta extends StatelessWidget {
  const SellerMeta({super.key, required this.product, this.showDelivery = true});

  final Product product;
  final bool showDelivery;

  @override
  Widget build(BuildContext context) {
    final sameDay = isSameDay(product.deliveryAt);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _MetaRow(icon: Icons.storefront_outlined, text: product.seller.name),
        const SizedBox(height: 3),
        _MetaRow(icon: Icons.place_outlined, text: '${product.distanceKm} km from Mumbai', fit: true),
        if (showDelivery) ...[
          const SizedBox(height: 3),
          _MetaRow(
            icon: Icons.local_shipping_outlined,
            text: deliveryLabel(product.deliveryAt),
            color: sameDay ? AppColors.success : AppColors.ink,
            bold: true,
          ),
        ],
      ],
    );
  }
}

class _MetaRow extends StatelessWidget {
  const _MetaRow({required this.icon, required this.text, this.color, this.bold = false, this.fit = false});

  final IconData icon;
  final String text;
  final Color? color;
  final bool bold;

  /// Shrink to fit rather than ellipsize (for values that must stay whole).
  final bool fit;

  @override
  Widget build(BuildContext context) {
    final c = color ?? AppColors.inkMuted;
    return Row(
      children: [
        Icon(icon, size: 13, color: c),
        const SizedBox(width: 4),
        Expanded(
          child: fit
              ? FittedBox(
                  fit: BoxFit.scaleDown,
                  alignment: Alignment.centerLeft,
                  child: Text(
                    text,
                    maxLines: 1,
                    style: TextStyle(fontSize: 11.5, color: c, fontWeight: bold ? FontWeight.w700 : FontWeight.w500),
                  ),
                )
              : Text(
                  text,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 11.5, color: c, fontWeight: bold ? FontWeight.w700 : FontWeight.w500),
                ),
        ),
      ],
    );
  }
}

/// "ADD" that turns into a − qty + stepper once in the cart.
class AddButton extends StatelessWidget {
  const AddButton({super.key, required this.product, this.variant, this.large = false});

  final Product product;
  final Variant? variant;
  final bool large;

  @override
  Widget build(BuildContext context) {
    final cart = CartScope.of(context);
    final qty = cart.qtyOf(product, variant);
    final height = large ? 48.0 : 34.0;
    final width = large ? 132.0 : 64.0;

    if (qty == 0) {
      return SizedBox(
        height: height,
        width: width,
        child: OutlinedButton(
          onPressed: () => cart.add(product, variant),
          style: OutlinedButton.styleFrom(
            padding: EdgeInsets.zero,
            foregroundColor: AppColors.brand,
            backgroundColor: AppColors.brandSoft,
            side: const BorderSide(color: AppColors.brand, width: 1.2),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
          child: Text('ADD', style: TextStyle(fontWeight: FontWeight.w800, fontSize: large ? 15 : 13)),
        ),
      );
    }

    return Container(
      height: height,
      width: width,
      decoration: BoxDecoration(color: AppColors.brand, borderRadius: BorderRadius.circular(10)),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          _StepIcon(icon: Icons.remove, onTap: () => cart.remove(product, variant)),
          Text('$qty',
              style: TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: large ? 16 : 13)),
          _StepIcon(icon: Icons.add, onTap: () => cart.add(product, variant)),
        ],
      ),
    );
  }
}

class _StepIcon extends StatelessWidget {
  const _StepIcon({required this.icon, required this.onTap});

  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(10),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 6),
        child: Icon(icon, size: 15, color: Colors.white),
      ),
    );
  }
}

class PriceTag extends StatelessWidget {
  const PriceTag({super.key, required this.price, required this.mrp, this.large = false});

  final int price;
  final int mrp;
  final bool large;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(rupees(price), maxLines: 1, softWrap: false, style: TextStyle(fontSize: large ? 22 : 14, fontWeight: FontWeight.w800)),
        if (mrp > price)
          Text(
            rupees(mrp),
            style: TextStyle(
              fontSize: large ? 13 : 11,
              color: AppColors.inkMuted,
              decoration: TextDecoration.lineThrough,
            ),
          ),
      ],
    );
  }
}

/// Floating "View cart" bar shown above content while the cart has items.
class CartBar extends StatelessWidget {
  const CartBar({super.key, required this.onTap});

  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final cart = CartScope.of(context);
    if (cart.isEmpty) return const SizedBox.shrink();

    final earliest = cart.lines.map((l) => l.product.deliveryAt).reduce((a, b) => a.isBefore(b) ? a : b);

    return SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(12, 0, 12, 10),
        child: Material(
          color: AppColors.brand,
          borderRadius: BorderRadius.circular(16),
          child: InkWell(
            borderRadius: BorderRadius.circular(16),
            onTap: onTap,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.14),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: const Icon(Icons.shopping_bag_outlined, color: Colors.white, size: 20),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${cart.itemCount} item${cart.itemCount == 1 ? '' : 's'} · ${rupees(cart.subtotal)}',
                          style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 14),
                        ),
                        Text(
                          'First drop ${deliveryLabel(earliest)}',
                          style: TextStyle(color: Colors.white.withValues(alpha: 0.8), fontSize: 11.5),
                        ),
                      ],
                    ),
                  ),
                  const Text('View cart',
                      style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 14)),
                  const Icon(Icons.chevron_right, color: Colors.white),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class SectionTitle extends StatelessWidget {
  const SectionTitle(this.title, {super.key, this.action, this.onAction});

  final String title;
  final String? action;
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 20, 8, 10),
      child: Row(
        children: [
          Expanded(
            child: Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, letterSpacing: -0.2)),
          ),
          if (action != null)
            TextButton(
              onPressed: onAction,
              child: Text(action!, style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.brand)),
            ),
        ],
      ),
    );
  }
}
