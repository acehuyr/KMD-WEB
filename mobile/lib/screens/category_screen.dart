import 'package:flutter/material.dart';

import '../data/catalog.dart';
import '../data/models.dart';
import '../format.dart';
import '../theme.dart';
import '../widgets/common.dart';
import '../widgets/product_card.dart';

enum _Sort { fastest, nearest, priceLow }

/// Two-pane browse: category rail on the left, product grid on the right.
class CategoryScreen extends StatefulWidget {
  const CategoryScreen({super.key, this.initialCategoryId = 'ply', this.embedded = false});

  final String initialCategoryId;

  /// True when shown as a bottom-nav tab (no back button, no cart bar).
  final bool embedded;

  @override
  State<CategoryScreen> createState() => _CategoryScreenState();
}

class _CategoryScreenState extends State<CategoryScreen> {
  late String _categoryId = widget.initialCategoryId;
  _Sort _sort = _Sort.fastest;
  bool _todayOnly = false;

  List<Product> get _products {
    var list = Catalog.instance.inCategory(_categoryId);
    if (_todayOnly) list = list.where((p) => isSameDay(p.deliveryAt)).toList();
    switch (_sort) {
      case _Sort.fastest:
        list.sort((a, b) => a.deliveryAt.compareTo(b.deliveryAt));
      case _Sort.nearest:
        list.sort((a, b) => a.distanceKm.compareTo(b.distanceKm));
      case _Sort.priceLow:
        list.sort((a, b) => a.price.compareTo(b.price));
    }
    return list;
  }

  @override
  Widget build(BuildContext context) {
    final category = Catalog.category(_categoryId);
    final products = _products;

    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: !widget.embedded,
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(category.name),
            Text(
              '${Catalog.instance.inCategory(_categoryId).length} items · sellers across Mumbai',
              style: const TextStyle(fontSize: 12, color: AppColors.inkMuted, fontWeight: FontWeight.w500),
            ),
          ],
        ),
        actions: [
          IconButton(onPressed: () {}, icon: const Icon(Icons.search)),
          if (!widget.embedded)
            IconButton(
              onPressed: () => Navigator.of(context).pushNamed('/cart'),
              icon: const Icon(Icons.shopping_bag_outlined),
            ),
        ],
      ),
      body: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _Sidebar(
            selected: _categoryId,
            onSelect: (id) => setState(() => _categoryId = id),
          ),
          Expanded(
            child: Column(
              children: [
                SizedBox(
                  height: 52,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
                    children: [
                      _Chip(
                        label: 'Arrives today',
                        icon: Icons.bolt,
                        selected: _todayOnly,
                        onTap: () => setState(() => _todayOnly = !_todayOnly),
                      ),
                      _Chip(
                        label: 'Fastest',
                        selected: _sort == _Sort.fastest,
                        onTap: () => setState(() => _sort = _Sort.fastest),
                      ),
                      _Chip(
                        label: 'Nearest',
                        selected: _sort == _Sort.nearest,
                        onTap: () => setState(() => _sort = _Sort.nearest),
                      ),
                      _Chip(
                        label: 'Price: low',
                        selected: _sort == _Sort.priceLow,
                        onTap: () => setState(() => _sort = _Sort.priceLow),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: products.isEmpty
                      ? const _Empty()
                      : GridView.builder(
                          padding: const EdgeInsets.fromLTRB(8, 0, 8, 110),
                          itemCount: products.length,
                          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: 2,
                            mainAxisSpacing: 8,
                            crossAxisSpacing: 8,
                            mainAxisExtent: 312,
                          ),
                          itemBuilder: (_, i) => ProductCard(product: products[i]),
                        ),
                ),
              ],
            ),
          ),
        ],
      ),
      bottomNavigationBar: widget.embedded
          ? null
          : CartBar(onTap: () => Navigator.of(context).pushNamed('/cart')),
    );
  }
}

class _Sidebar extends StatelessWidget {
  const _Sidebar({required this.selected, required this.onSelect});

  final String selected;
  final ValueChanged<String> onSelect;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 78,
      color: AppColors.surface,
      child: ListView(
        padding: const EdgeInsets.only(bottom: 110),
        children: [
          for (final c in Catalog.categories)
            InkWell(
              onTap: () => onSelect(c.id),
              child: Container(
                padding: const EdgeInsets.fromLTRB(6, 12, 6, 12),
                decoration: BoxDecoration(
                  color: c.id == selected ? AppColors.canvas : null,
                  border: Border(
                    right: BorderSide(
                      color: c.id == selected ? AppColors.brand : Colors.transparent,
                      width: 3,
                    ),
                  ),
                ),
                child: Column(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(color: c.tint, borderRadius: BorderRadius.circular(14)),
                      child: Icon(c.icon, size: 24, color: AppColors.ink.withValues(alpha: 0.75)),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      c.name,
                      textAlign: TextAlign.center,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 10.5,
                        height: 1.2,
                        fontWeight: c.id == selected ? FontWeight.w800 : FontWeight.w500,
                        color: c.id == selected ? AppColors.ink : AppColors.inkMuted,
                      ),
                    ),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _Chip extends StatelessWidget {
  const _Chip({required this.label, required this.selected, required this.onTap, this.icon});

  final String label;
  final bool selected;
  final VoidCallback onTap;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(20),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 12),
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: selected ? AppColors.brand : AppColors.surface,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: selected ? AppColors.brand : AppColors.line),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              if (icon != null) ...[
                Icon(icon, size: 14, color: selected ? AppColors.amber : AppColors.ink),
                const SizedBox(width: 4),
              ],
              Text(
                label,
                style: TextStyle(
                  fontSize: 12.5,
                  fontWeight: FontWeight.w700,
                  color: selected ? Colors.white : AppColors.ink,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _Empty extends StatelessWidget {
  const _Empty();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.all(24),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.schedule, size: 40, color: AppColors.inkMuted),
          SizedBox(height: 12),
          Text(
            'Nothing here lands today',
            style: TextStyle(fontWeight: FontWeight.w800, fontSize: 15),
          ),
          SizedBox(height: 4),
          Text(
            'Turn off "Arrives today" to see items delivering tomorrow morning.',
            textAlign: TextAlign.center,
            style: TextStyle(color: AppColors.inkMuted, fontSize: 12.5),
          ),
        ],
      ),
    );
  }
}
