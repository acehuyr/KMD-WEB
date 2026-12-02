import 'dart:math';
import 'dart:ui' as ui;

import 'package:flutter/material.dart';

import '../format.dart';
import '../state/cart.dart';
import '../theme.dart';

/// Tracking stages a shipment moves through, with the share of the
/// placed→delivered window at which each one starts.
const _stages = [
  ('Order confirmed', 'Seller has accepted your order', Icons.receipt_long_outlined, 0.0),
  ('Packed & loaded', 'Materials checked and loaded', Icons.inventory_2_outlined, 0.2),
  ('Out for delivery', 'On the way to your site', Icons.local_shipping_outlined, 0.45),
  ('Delivered', 'Unloaded at site', Icons.check_circle_outline, 1.0),
];

double _progress(Order o, Shipment s) {
  final total = s.eta.difference(o.placedAt).inSeconds;
  if (total <= 0) return 1;
  return (DateTime.now().difference(o.placedAt).inSeconds / total).clamp(0.0, 1.0);
}

int _stage(double progress) => _stages.lastIndexWhere((s) => progress >= s.$4);

class OrderScreen extends StatelessWidget {
  const OrderScreen({super.key, required this.order});

  final Order order;

  @override
  Widget build(BuildContext context) {
    final lead = order.shipments.first;
    final leadProgress = _progress(order, lead);
    final remaining = lead.eta.difference(DateTime.now());

    return Scaffold(
      appBar: AppBar(
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Order #${order.id}'),
            Text(
              '${order.itemCount} items · ${rupees(order.total)} · Paid via UPI',
              style: const TextStyle(fontSize: 12, color: AppColors.inkMuted, fontWeight: FontWeight.w500),
            ),
          ],
        ),
        actions: [TextButton(onPressed: () {}, child: const Text('Help'))],
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(18),
            child: SizedBox(
              height: 200,
              child: CustomPaint(
                painter: _RoutePainter(progress: leadProgress),
                child: Align(
                  alignment: Alignment.topLeft,
                  child: Padding(
                    padding: const EdgeInsets.all(10),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                      decoration: BoxDecoration(
                        color: AppColors.surface,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        '${lead.distanceKm} km route',
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w800),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(color: AppColors.brand, borderRadius: BorderRadius.circular(18)),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        _stages[_stage(leadProgress)].$1.toUpperCase(),
                        style: const TextStyle(
                          color: AppColors.amber,
                          fontSize: 11.5,
                          fontWeight: FontWeight.w800,
                          letterSpacing: 1,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        remaining.isNegative
                            ? 'Delivered'
                            : 'Arriving in ${_duration(remaining)}',
                        style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w800),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        'Expected ${deliveryLabel(lead.eta)}',
                        style: TextStyle(color: Colors.white.withValues(alpha: 0.8), fontSize: 13),
                      ),
                    ],
                  ),
                ),
                Container(
                  width: 56,
                  height: 56,
                  decoration: const BoxDecoration(color: AppColors.amber, shape: BoxShape.circle),
                  child: const Icon(Icons.local_shipping, color: AppColors.ink, size: 28),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          for (var i = 0; i < order.shipments.length; i++) ...[
            _ShipmentTracker(
              index: i + 1,
              total: order.shipments.length,
              shipment: order.shipments[i],
              progress: _progress(order, order.shipments[i]),
            ),
            const SizedBox(height: 12),
          ],
        ],
      ),
    );
  }

  static String _duration(Duration d) {
    final h = d.inHours;
    final m = d.inMinutes % 60;
    if (h == 0) return '$m min';
    return m == 0 ? '$h hr' : '$h hr $m min';
  }
}

class _ShipmentTracker extends StatelessWidget {
  const _ShipmentTracker({
    required this.index,
    required this.total,
    required this.shipment,
    required this.progress,
  });

  final int index;
  final int total;
  final Shipment shipment;
  final double progress;

  @override
  Widget build(BuildContext context) {
    final stage = _stage(progress);
    final items = shipment.lines.map((l) => '${l.qty}× ${l.product.name}').join(', ');

    return Container(
      padding: const EdgeInsets.all(14),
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
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'SHIPMENT $index OF $total',
                      style: const TextStyle(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w800,
                        color: AppColors.inkMuted,
                        letterSpacing: 0.8,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(shipment.seller.name, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800)),
                    Text(
                      '${shipment.distanceKm} km from Mumbai · ETA ${deliveryLabel(shipment.eta)}',
                      style: const TextStyle(fontSize: 12, color: AppColors.inkMuted),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            items,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 12, color: AppColors.inkMuted, height: 1.35),
          ),
          const SizedBox(height: 14),
          for (var i = 0; i < _stages.length; i++)
            _TimelineRow(
              title: _stages[i].$1,
              subtitle: _stages[i].$2,
              icon: _stages[i].$3,
              done: i < stage,
              current: i == stage,
              last: i == _stages.length - 1,
            ),
          if (stage == 2) ...[
            const SizedBox(height: 4),
            const Divider(),
            const SizedBox(height: 12),
            Row(
              children: [
                const CircleAvatar(
                  radius: 20,
                  backgroundColor: AppColors.amberSoft,
                  child: Icon(Icons.person, color: AppColors.ink),
                ),
                const SizedBox(width: 10),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Delivery partner', style: TextStyle(fontSize: 11.5, color: AppColors.inkMuted)),
                      Text('Santosh · Tempo MH 02 AB 4821', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w800)),
                    ],
                  ),
                ),
                IconButton.filledTonal(onPressed: () {}, icon: const Icon(Icons.call_outlined)),
              ],
            ),
          ],
        ],
      ),
    );
  }
}

class _TimelineRow extends StatelessWidget {
  const _TimelineRow({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.done,
    required this.current,
    required this.last,
  });

  final String title;
  final String subtitle;
  final IconData icon;
  final bool done;
  final bool current;
  final bool last;

  @override
  Widget build(BuildContext context) {
    final active = done || current;
    return IntrinsicHeight(
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SizedBox(
            width: 32,
            child: Column(
              children: [
                Container(
                  width: 28,
                  height: 28,
                  decoration: BoxDecoration(
                    color: current ? AppColors.amber : (done ? AppColors.brand : AppColors.canvas),
                    shape: BoxShape.circle,
                    border: active ? null : Border.all(color: AppColors.line),
                  ),
                  child: Icon(
                    done ? Icons.check : icon,
                    size: 15,
                    color: done ? Colors.white : (current ? AppColors.ink : AppColors.inkMuted),
                  ),
                ),
                if (!last)
                  Expanded(
                    child: Container(
                      width: 2,
                      margin: const EdgeInsets.symmetric(vertical: 2),
                      color: done ? AppColors.brand : AppColors.line,
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Padding(
              padding: EdgeInsets.only(top: 4, bottom: last ? 0 : 14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: TextStyle(
                      fontSize: 13.5,
                      fontWeight: active ? FontWeight.w800 : FontWeight.w600,
                      color: active ? AppColors.ink : AppColors.inkMuted,
                    ),
                  ),
                  Text(subtitle, style: const TextStyle(fontSize: 12, color: AppColors.inkMuted)),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Stylised map: street grid, dashed route from seller to site,
/// and the vehicle positioned along it by progress.
class _RoutePainter extends CustomPainter {
  _RoutePainter({required this.progress});

  final double progress;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.drawRect(Offset.zero & size, Paint()..color = const Color(0xFFEDEAE1));

    final street = Paint()
      ..color = Colors.white
      ..strokeWidth = 6;
    final rng = Random(7);
    for (var x = 20.0; x < size.width; x += 46 + rng.nextInt(30)) {
      canvas.drawLine(Offset(x, 0), Offset(x + 30, size.height), street);
    }
    for (var y = 18.0; y < size.height; y += 38 + rng.nextInt(20)) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y - 12), street);
    }
    // A strip of sea on the west edge — it is Mumbai, after all.
    canvas.drawPath(
      Path()
        ..moveTo(0, 0)
        ..lineTo(34, 0)
        ..quadraticBezierTo(18, size.height * 0.5, 40, size.height)
        ..lineTo(0, size.height)
        ..close(),
      Paint()..color = const Color(0xFFCFE3EA),
    );

    final start = Offset(size.width * 0.2, size.height * 0.75);
    final end = Offset(size.width * 0.84, size.height * 0.3);
    final route = Path()
      ..moveTo(start.dx, start.dy)
      ..cubicTo(size.width * 0.42, size.height * 0.95, size.width * 0.55, size.height * 0.1, end.dx, end.dy);

    final metric = route.computeMetrics().first;
    final travelled = metric.length * progress;

    canvas.drawPath(
      metric.extractPath(0, travelled),
      Paint()
        ..color = AppColors.brand
        ..strokeWidth = 5
        ..strokeCap = StrokeCap.round
        ..style = PaintingStyle.stroke,
    );
    final dash = Paint()
      ..color = AppColors.brand.withValues(alpha: 0.45)
      ..strokeWidth = 4
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;
    for (var d = travelled; d < metric.length; d += 14) {
      canvas.drawPath(metric.extractPath(d, min(d + 7, metric.length)), dash);
    }

    _pin(canvas, start, AppColors.ink, Icons.storefront);
    _pin(canvas, end, AppColors.brand, Icons.home_work);

    final pos = metric.getTangentForOffset(travelled)?.position ?? start;
    canvas.drawCircle(pos, 17, Paint()..color = AppColors.amber);
    canvas.drawCircle(
      pos,
      17,
      Paint()
        ..color = Colors.white
        ..style = PaintingStyle.stroke
        ..strokeWidth = 3,
    );
    _icon(canvas, pos, Icons.local_shipping, AppColors.ink, 18);
  }

  void _pin(Canvas canvas, Offset at, Color color, IconData icon) {
    canvas.drawCircle(at, 15, Paint()..color = color);
    _icon(canvas, at, icon, Colors.white, 16);
  }

  void _icon(Canvas canvas, Offset at, IconData icon, Color color, double size) {
    final pb = ui.ParagraphBuilder(ui.ParagraphStyle(fontFamily: icon.fontFamily, fontSize: size))
      ..pushStyle(ui.TextStyle(color: color, fontFamily: icon.fontFamily, fontSize: size))
      ..addText(String.fromCharCode(icon.codePoint));
    final p = pb.build()..layout(ui.ParagraphConstraints(width: size * 2));
    canvas.drawParagraph(p, at - Offset(p.maxIntrinsicWidth / 2, p.height / 2));
  }

  @override
  bool shouldRepaint(_RoutePainter old) => old.progress != progress;
}
