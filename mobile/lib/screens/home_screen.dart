import 'package:flutter/material.dart';

import '../data/catalog.dart';
import '../data/models.dart';
import '../format.dart';
import '../theme.dart';
import '../widgets/common.dart';
import '../widgets/product_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final catalog = Catalog.instance;
    final fastest = catalog.fastest;

    return CustomScrollView(
      slivers: [
        SliverToBoxAdapter(child: _Header(eta: fastest.first.deliveryAt)),
        const SliverToBoxAdapter(child: _PromoBanner()),
        const SliverToBoxAdapter(child: SectionTitle('Shop by category')),
        SliverPadding(
          padding: const EdgeInsets.symmetric(horizontal: 12),
          sliver: SliverGrid.builder(
            itemCount: Catalog.categories.length,
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 4,
              mainAxisSpacing: 12,
              crossAxisSpacing: 8,
              childAspectRatio: 0.74,
            ),
            itemBuilder: (context, i) => _CategoryTile(category: Catalog.categories[i]),
          ),
        ),
        SliverToBoxAdapter(
          child: SectionTitle(
            'Arriving today',
            action: 'See all',
            onAction: () => Navigator.of(context).pushNamed('/category/ply'),
          ),
        ),
        SliverToBoxAdapter(child: _Rail(products: fastest.take(8).toList())),
        const SliverToBoxAdapter(child: SectionTitle('Sellers near Mumbai')),
        SliverToBoxAdapter(child: _SellerRail(products: catalog.products)),
        SliverToBoxAdapter(
          child: SectionTitle(
            'Plywood & boards',
            action: 'See all',
            onAction: () => Navigator.of(context).pushNamed('/category/ply'),
          ),
        ),
        SliverToBoxAdapter(child: _Rail(products: catalog.inCategory('ply'))),
        SliverToBoxAdapter(
          child: SectionTitle(
            'Taps & showers',
            action: 'See all',
            onAction: () => Navigator.of(context).pushNamed('/category/taps'),
          ),
        ),
        SliverToBoxAdapter(child: _Rail(products: catalog.inCategory('taps'))),
        const SliverToBoxAdapter(child: SizedBox(height: 96)),
      ],
    );
  }
}

class _Header extends StatelessWidget {
  const _Header({required this.eta});

  final DateTime eta;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: AppColors.brand,
      padding: EdgeInsets.fromLTRB(16, MediaQuery.paddingOf(context).top + 12, 16, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'KMD EXPRESS',
                      style: TextStyle(
                        color: Colors.white.withValues(alpha: 0.7),
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.4,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Materials in ${etaShort(eta)}',
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 26,
                        fontWeight: FontWeight.w800,
                        letterSpacing: -0.5,
                      ),
                    ),
                    const SizedBox(height: 4),
                    const Row(
                      children: [
                        Text(
                          'Site · Andheri West, Mumbai 400053',
                          style: TextStyle(color: Colors.white, fontSize: 13, fontWeight: FontWeight.w600),
                        ),
                        Icon(Icons.keyboard_arrow_down, color: Colors.white, size: 18),
                      ],
                    ),
                  ],
                ),
              ),
              CircleAvatar(
                radius: 20,
                backgroundColor: Colors.white.withValues(alpha: 0.15),
                child: const Icon(Icons.person_outline, color: Colors.white),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Container(
            height: 48,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14)),
            child: const Row(
              children: [
                Icon(Icons.search, color: AppColors.inkMuted),
                SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Search "18mm plywood"',
                    style: TextStyle(color: AppColors.inkMuted, fontSize: 14),
                  ),
                ),
                Icon(Icons.mic_none, color: AppColors.brand),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _PromoBanner extends StatelessWidget {
  const _PromoBanner();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 0),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: AppColors.amberSoft,
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: AppColors.amber.withValues(alpha: 0.5)),
        ),
        child: Row(
          children: [
            const Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Site ran out mid-job?',
                    style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800, letterSpacing: -0.2),
                  ),
                  SizedBox(height: 4),
                  Text(
                    'Ply, plumbing and paint dispatched from sellers across Mumbai — at your site the same day.',
                    style: TextStyle(fontSize: 12.5, color: AppColors.inkMuted, height: 1.35),
                  ),
                  SizedBox(height: 10),
                  Text(
                    'Free delivery over ₹2,999',
                    style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: AppColors.brand),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 12),
            Container(
              width: 72,
              height: 72,
              decoration: const BoxDecoration(color: AppColors.amber, shape: BoxShape.circle),
              child: const Icon(Icons.local_shipping, size: 36, color: AppColors.ink),
            ),
          ],
        ),
      ),
    );
  }
}

class _CategoryTile extends StatelessWidget {
  const _CategoryTile({required this.category});

  final Category category;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      borderRadius: BorderRadius.circular(14),
      onTap: () => Navigator.of(context).pushNamed('/category/${category.id}'),
      child: Column(
        children: [
          AspectRatio(
            aspectRatio: 1,
            child: DecoratedBox(
              decoration: BoxDecoration(color: category.tint, borderRadius: BorderRadius.circular(16)),
              child: Icon(category.icon, size: 30, color: AppColors.ink.withValues(alpha: 0.75)),
            ),
          ),
          const SizedBox(height: 6),
          Text(
            category.name,
            maxLines: 2,
            textAlign: TextAlign.center,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 11.5, fontWeight: FontWeight.w600, height: 1.2),
          ),
        ],
      ),
    );
  }
}

class _Rail extends StatelessWidget {
  const _Rail({required this.products});

  final List<Product> products;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 318,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 16),
        itemCount: products.length,
        separatorBuilder: (_, _) => const SizedBox(width: 10),
        itemBuilder: (_, i) => RailProductCard(product: products[i]),
      ),
    );
  }
}

class _SellerRail extends StatelessWidget {
  const _SellerRail({required this.products});

  final List<Product> products;

  @override
  Widget build(BuildContext context) {
    // Nearest dispatch point and item count per seller.
    final stats = <Seller, (double, int)>{};
    for (final p in products) {
      final s = stats[p.seller];
      stats[p.seller] = s == null
          ? (p.distanceKm, 1)
          : (p.distanceKm < s.$1 ? p.distanceKm : s.$1, s.$2 + 1);
    }
    final sellers = stats.entries.toList()..sort((a, b) => a.value.$1.compareTo(b.value.$1));

    return SizedBox(
      height: 112,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 16),
        itemCount: sellers.length,
        separatorBuilder: (_, _) => const SizedBox(width: 10),
        itemBuilder: (_, i) {
          final e = sellers[i];
          return Container(
            width: 196,
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppColors.surface,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: AppColors.line),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const CircleAvatar(
                      radius: 14,
                      backgroundColor: AppColors.brandSoft,
                      child: Icon(Icons.storefront, size: 16, color: AppColors.brand),
                    ),
                    const SizedBox(width: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                      decoration: BoxDecoration(color: AppColors.success, borderRadius: BorderRadius.circular(6)),
                      child: Text(
                        '★ ${e.key.rating}',
                        style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w800),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  e.key.name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 2),
                Text(
                  '${e.value.$1} km from Mumbai · ${e.value.$2} items',
                  style: const TextStyle(fontSize: 11.5, color: AppColors.inkMuted),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
