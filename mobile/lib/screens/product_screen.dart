import 'package:flutter/material.dart';

import '../data/catalog.dart';
import '../data/models.dart';
import '../format.dart';
import '../state/cart.dart';
import '../theme.dart';
import '../widgets/common.dart';
import '../widgets/product_card.dart';

class ProductScreen extends StatefulWidget {
  const ProductScreen({super.key, required this.product});

  final Product product;

  @override
  State<ProductScreen> createState() => _ProductScreenState();
}

class _ProductScreenState extends State<ProductScreen> {
  late Variant _variant = widget.product.defaultVariant;

  Product get p => widget.product;

  @override
  Widget build(BuildContext context) {
    final similar = Catalog.instance.inCategory(p.category.id).where((x) => x.id != p.id).toList();
    final cart = CartScope.of(context);

    return Scaffold(
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            pinned: true,
            expandedHeight: 320,
            backgroundColor: p.category.tint,
            leading: const _RoundIcon(icon: Icons.arrow_back, pop: true),
            actions: [
              const _RoundIcon(icon: Icons.share_outlined),
              const SizedBox(width: 8),
              _RoundIcon(
                icon: Icons.shopping_bag_outlined,
                badge: cart.itemCount,
                onTap: () => Navigator.of(context).pushNamed('/cart'),
              ),
              const SizedBox(width: 12),
            ],
            flexibleSpace: FlexibleSpaceBar(
              background: Stack(
                children: [
                  Positioned.fill(child: ProductArt(product: p, size: 140, radius: 0)),
                  Positioned(left: 16, bottom: 16, child: EtaBadge(eta: p.deliveryAt)),
                ],
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 16, 16, 0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    p.brand.toUpperCase(),
                    style: const TextStyle(
                      fontSize: 11.5,
                      fontWeight: FontWeight.w800,
                      color: AppColors.brand,
                      letterSpacing: 1.1,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    p.name,
                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, letterSpacing: -0.3, height: 1.2),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      PriceTag(price: _variant.price, mrp: _variant.mrp, large: true),
                      const SizedBox(width: 10),
                      if (_variant.mrp > _variant.price)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 4),
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: AppColors.brandSoft,
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text(
                              '${((1 - _variant.price / _variant.mrp) * 100).round()}% OFF',
                              style: const TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w800,
                                color: AppColors.brand,
                              ),
                            ),
                          ),
                        ),
                      const Spacer(),
                      const Padding(
                        padding: EdgeInsets.only(bottom: 4),
                        child: Text('incl. GST', style: TextStyle(fontSize: 12, color: AppColors.inkMuted)),
                      ),
                    ],
                  ),
                  if (p.variants.length > 1) ...[
                    const SizedBox(height: 18),
                    const Text('Select variant', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w800)),
                    const SizedBox(height: 10),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        for (final v in p.variants)
                          _VariantChip(
                            variant: v,
                            selected: v == _variant,
                            onTap: () => setState(() => _variant = v),
                          ),
                      ],
                    ),
                  ],
                  const SizedBox(height: 18),
                  _DeliveryCard(product: p),
                  const SizedBox(height: 12),
                  _SellerCard(product: p),
                  const SizedBox(height: 18),
                  const Text('Specifications', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
                  const SizedBox(height: 10),
                  _Specs(specs: p.specs),
                ],
              ),
            ),
          ),
          if (similar.isNotEmpty) ...[
            const SliverToBoxAdapter(child: SectionTitle('Similar items')),
            SliverToBoxAdapter(
              child: SizedBox(
                height: 318,
                child: ListView.separated(
                  scrollDirection: Axis.horizontal,
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  itemCount: similar.length,
                  separatorBuilder: (_, _) => const SizedBox(width: 10),
                  itemBuilder: (_, i) => RailProductCard(product: similar[i]),
                ),
              ),
            ),
          ],
          const SliverToBoxAdapter(child: SizedBox(height: 24)),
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
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(_variant.label, style: const TextStyle(fontSize: 12, color: AppColors.inkMuted)),
                      Text(rupees(_variant.price), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
                    ],
                  ),
                ),
                AddButton(product: p, variant: _variant, large: true),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _RoundIcon extends StatelessWidget {
  const _RoundIcon({required this.icon, this.onTap, this.pop = false, this.badge = 0});

  final IconData icon;
  final VoidCallback? onTap;
  final bool pop;
  final int badge;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(6),
      child: Badge(
        isLabelVisible: badge > 0,
        label: Text('$badge'),
        backgroundColor: AppColors.brand,
        child: Material(
          color: Colors.white,
          shape: const CircleBorder(),
          child: InkWell(
            customBorder: const CircleBorder(),
            onTap: pop ? () => Navigator.of(context).maybePop() : (onTap ?? () {}),
            child: Padding(
              padding: const EdgeInsets.all(8),
              child: Icon(icon, size: 20, color: AppColors.ink),
            ),
          ),
        ),
      ),
    );
  }
}

class _VariantChip extends StatelessWidget {
  const _VariantChip({required this.variant, required this.selected, required this.onTap});

  final Variant variant;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
        decoration: BoxDecoration(
          color: selected ? AppColors.brandSoft : AppColors.surface,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: selected ? AppColors.brand : AppColors.line, width: selected ? 1.5 : 1),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(variant.label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
            const SizedBox(height: 2),
            Text(rupees(variant.price), style: const TextStyle(fontSize: 12, color: AppColors.inkMuted)),
          ],
        ),
      ),
    );
  }
}

class _DeliveryCard extends StatelessWidget {
  const _DeliveryCard({required this.product});

  final Product product;

  @override
  Widget build(BuildContext context) {
    final sameDay = isSameDay(product.deliveryAt);
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: sameDay ? AppColors.amberSoft : AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: sameDay ? AppColors.amber.withValues(alpha: 0.6) : AppColors.line),
      ),
      child: Row(
        children: [
          Container(
            width: 44,
            height: 44,
            decoration: BoxDecoration(
              color: sameDay ? AppColors.amber : AppColors.brandSoft,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(sameDay ? Icons.bolt : Icons.local_shipping_outlined, color: AppColors.ink),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Arrives ${deliveryLabel(product.deliveryAt)}',
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 2),
                Text(
                  'To Andheri West · ${etaShort(product.deliveryAt)} from now',
                  style: const TextStyle(fontSize: 12.5, color: AppColors.inkMuted),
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

class _SellerCard extends StatelessWidget {
  const _SellerCard({required this.product});

  final Product product;

  @override
  Widget build(BuildContext context) {
    final s = product.seller;
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.line),
      ),
      child: Column(
        children: [
          Row(
            children: [
              const CircleAvatar(
                radius: 22,
                backgroundColor: AppColors.brandSoft,
                child: Icon(Icons.storefront, color: AppColors.brand),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Sold & dispatched by', style: TextStyle(fontSize: 11.5, color: AppColors.inkMuted)),
                    Text(s.name, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800)),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right, color: AppColors.inkMuted),
            ],
          ),
          const SizedBox(height: 12),
          const Divider(),
          const SizedBox(height: 12),
          Row(
            children: [
              _Stat(value: '★ ${s.rating}', label: 'Rating'),
              _Stat(value: '${product.distanceKm} km', label: 'From Mumbai'),
              _Stat(value: '${(s.ordersServed / 1000).toStringAsFixed(1)}k', label: 'Orders'),
            ],
          ),
        ],
      ),
    );
  }
}

class _Stat extends StatelessWidget {
  const _Stat({required this.value, required this.label});

  final String value;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Column(
        children: [
          Text(value, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800)),
          const SizedBox(height: 2),
          Text(label, style: const TextStyle(fontSize: 11.5, color: AppColors.inkMuted)),
        ],
      ),
    );
  }
}

class _Specs extends StatelessWidget {
  const _Specs({required this.specs});

  final Map<String, String> specs;

  @override
  Widget build(BuildContext context) {
    final entries = specs.entries.toList();
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.line),
      ),
      child: Column(
        children: [
          for (var i = 0; i < entries.length; i++) ...[
            if (i > 0) const Divider(),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SizedBox(
                    width: 110,
                    child: Text(entries[i].key, style: const TextStyle(fontSize: 13, color: AppColors.inkMuted)),
                  ),
                  Expanded(
                    child: Text(entries[i].value, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                  ),
                ],
              ),
            ),
          ],
        ],
      ),
    );
  }
}
