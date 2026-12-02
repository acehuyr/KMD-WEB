import 'package:flutter/material.dart';

import '../format.dart';
import '../state/cart.dart';
import '../theme.dart';

class OrdersScreen extends StatelessWidget {
  const OrdersScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final orders = CartScope.of(context).orders;

    return Scaffold(
      appBar: AppBar(automaticallyImplyLeading: false, title: const Text('Your orders')),
      body: orders.isEmpty
          ? const Center(
              child: Text('No orders yet', style: TextStyle(color: AppColors.inkMuted)),
            )
          : ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 110),
              itemCount: orders.length,
              separatorBuilder: (_, _) => const SizedBox(height: 12),
              itemBuilder: (context, i) {
                final o = orders[i];
                final delivered = o.eta.isBefore(DateTime.now());
                return Material(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(16),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => Navigator.of(context).pushNamed('/order/${o.id}'),
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Row(
                        children: [
                          Container(
                            width: 44,
                            height: 44,
                            decoration: BoxDecoration(
                              color: delivered ? AppColors.brandSoft : AppColors.amber,
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: Icon(
                              delivered ? Icons.check : Icons.local_shipping_outlined,
                              color: delivered ? AppColors.brand : AppColors.ink,
                            ),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  delivered ? 'Delivered' : 'Arriving ${deliveryLabel(o.eta)}',
                                  style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w800),
                                ),
                                const SizedBox(height: 2),
                                Text(
                                  '#${o.id} · ${o.itemCount} items · ${o.shipments.length} sellers',
                                  style: const TextStyle(fontSize: 12, color: AppColors.inkMuted),
                                ),
                              ],
                            ),
                          ),
                          Text(rupees(o.total), style: const TextStyle(fontWeight: FontWeight.w800)),
                          const Icon(Icons.chevron_right, color: AppColors.inkMuted),
                        ],
                      ),
                    ),
                  ),
                );
              },
            ),
    );
  }
}
