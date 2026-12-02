import 'dart:math';

import 'package:flutter/material.dart';

import 'models.dart';

/// Mock catalogue. Seller, distance and ETA are randomised from a fixed seed
/// so the screens look varied but stay stable between hot reloads.
class Catalog {
  Catalog._(this.products);

  final List<Product> products;

  static final Catalog instance = Catalog._generate(DateTime.now());

  static const categories = <Category>[
    Category(id: 'ply', name: 'Plywood & Boards', icon: Icons.layers, tint: Color(0xFFF1E4D3)),
    Category(id: 'taps', name: 'Taps & Showers', icon: Icons.shower, tint: Color(0xFFDDEBF3)),
    Category(id: 'pipes', name: 'Pipes & Fittings', icon: Icons.plumbing, tint: Color(0xFFE2E8F0)),
    Category(id: 'paint', name: 'Paints & Primers', icon: Icons.format_paint, tint: Color(0xFFF7DEDB)),
    Category(id: 'power', name: 'Power Tools', icon: Icons.carpenter, tint: Color(0xFFFCE9C6)),
    Category(id: 'hand', name: 'Hand Tools', icon: Icons.handyman, tint: Color(0xFFE6E2F3)),
    Category(id: 'hw', name: 'Door & Cabinet Hardware', icon: Icons.door_front_door, tint: Color(0xFFE5EFE3)),
    Category(id: 'elec', name: 'Electricals', icon: Icons.electrical_services, tint: Color(0xFFFFF1C9)),
    Category(id: 'adh', name: 'Adhesives & Sealants', icon: Icons.opacity, tint: Color(0xFFDFF0EE)),
    Category(id: 'tiles', name: 'Tiles & Laminates', icon: Icons.grid_view, tint: Color(0xFFEDE5DA)),
    Category(id: 'light', name: 'Lighting', icon: Icons.lightbulb_outline, tint: Color(0xFFFFF6DA)),
    Category(id: 'kitchen', name: 'Kitchen Fittings', icon: Icons.kitchen_outlined, tint: Color(0xFFE4ECF2)),
  ];

  static Category category(String id) =>
      categories.firstWhere((c) => c.id == id);

  static const sellers = <Seller>[
    Seller(name: 'Shree Ganesh Hardware', rating: 4.6, ordersServed: 12400),
    Seller(name: 'Mumbai Ply Centre', rating: 4.5, ordersServed: 8900),
    Seller(name: 'Patel Sanitary Mart', rating: 4.4, ordersServed: 6100),
    Seller(name: 'Om Sai Paints & Hardware', rating: 4.7, ordersServed: 15200),
    Seller(name: 'Royal Timber Depot', rating: 4.3, ordersServed: 4300),
    Seller(name: 'Laxmi Pipes & Fittings', rating: 4.5, ordersServed: 7700),
    Seller(name: 'City Tools Supply Co.', rating: 4.6, ordersServed: 9800),
    Seller(name: 'Jai Ambe Traders', rating: 4.2, ordersServed: 3500),
    Seller(name: 'New India Electricals', rating: 4.4, ordersServed: 5600),
  ];

  List<Product> inCategory(String categoryId) =>
      products.where((p) => p.category.id == categoryId).toList();

  /// Fastest listings first — powers the home "Arriving today" rail.
  List<Product> get fastest =>
      [...products]..sort((a, b) => a.deliveryAt.compareTo(b.deliveryAt));

  Product byId(String id) => products.firstWhere((p) => p.id == id);

  static Catalog _generate(DateTime now) {
    final rng = Random(42);
    var n = 0;
    return Catalog._([
      for (final seed in _seeds)
        () {
          final distance = 2 + rng.nextDouble() * 48; // 2–50 km
          return Product(
            id: 'p${n++}',
            name: seed.name,
            brand: seed.brand,
            category: category(seed.categoryId),
            variants: seed.variants,
            specs: seed.specs,
            seller: sellers[rng.nextInt(sellers.length)],
            distanceKm: double.parse(distance.toStringAsFixed(1)),
            deliveryAt: _estimateDelivery(now, distance, rng),
          );
        }(),
    ]);
  }

  /// Mostly same-day: ~1.5 h base + travel time + packing slack.
  /// Riders run 8 AM–10 PM, so late orders roll to the next morning, and
  /// roughly one listing in ten is a bulk/back-order item that takes longer.
  static DateTime _estimateDelivery(DateTime now, double km, Random rng) {
    var minutes = 90 + (km * 9).round() + rng.nextInt(240);
    if (rng.nextDouble() < 0.1) minutes += 24 * 60 + rng.nextInt(12 * 60);

    var eta = now.add(Duration(minutes: minutes));
    eta = DateTime(eta.year, eta.month, eta.day, eta.hour, (eta.minute ~/ 15) * 15);

    if (eta.hour >= 22 || eta.hour < 8) {
      final morning = eta.hour >= 22 ? eta.add(const Duration(days: 1)) : eta;
      eta = DateTime(morning.year, morning.month, morning.day, 9)
          .add(Duration(minutes: 15 * rng.nextInt(12)));
    }
    return eta;
  }
}

class _Seed {
  const _Seed(this.categoryId, this.name, this.brand, this.variants, this.specs);

  final String categoryId;
  final String name;
  final String brand;
  final List<Variant> variants;
  final Map<String, String> specs;
}

const _seeds = <_Seed>[
  // Plywood & boards
  _Seed('ply', 'BWP Marine Plywood 8×4 ft', 'TimberCore', [
    Variant('18 mm', 3890, 4650), Variant('12 mm', 2790, 3300), Variant('6 mm', 1620, 1950),
  ], {'Grade': 'IS:710 BWP', 'Core': 'Gurjan hardwood', 'Size': '2440 × 1220 mm', 'Warranty': '21 years'}),
  _Seed('ply', 'MR Grade Commercial Ply 8×4 ft', 'TimberCore', [
    Variant('19 mm', 2350, 2800), Variant('12 mm', 1720, 2050),
  ], {'Grade': 'IS:303 MR', 'Core': 'Poplar', 'Size': '2440 × 1220 mm', 'Use': 'Interior furniture'}),
  _Seed('ply', 'Pre-laminated MDF Board', 'WoodLine', [
    Variant('18 mm · Frosty White', 2180, 2600), Variant('18 mm · Walnut', 2290, 2700),
  ], {'Finish': 'Matte pre-lam both sides', 'Size': '2440 × 1220 mm', 'Density': '720 kg/m³'}),
  _Seed('ply', 'Flush Door Shutter', 'TimberCore', [
    Variant('32 mm · 7×3 ft', 3450, 4100),
  ], {'Type': 'Solid core, BWP', 'Thickness': '32 mm', 'Finish': 'Ready to laminate'}),

  // Taps & showers
  _Seed('taps', 'Pillar Cock with Aerator', 'AquaLine', [
    Variant('Chrome', 1240, 1690), Variant('Matte Black', 1490, 1990),
  ], {'Material': 'Brass, quarter-turn', 'Finish': 'Chrome plated', 'Warranty': '5 years'}),
  _Seed('taps', 'Wall Mixer with Bend', 'AquaLine', [
    Variant('Chrome', 3290, 4250),
  ], {'Inlet': '15 mm', 'Operation': 'Single lever', 'Warranty': '7 years'}),
  _Seed('taps', 'Overhead Rain Shower 8"', 'AquaLine', [
    Variant('Round · 8 in', 1890, 2600), Variant('Square · 10 in', 2490, 3400),
  ], {'Material': 'SS 304', 'Nozzles': 'Anti-lime silicone', 'Arm': 'Sold separately'}),
  _Seed('taps', 'Angle Valve (2-pack)', 'FlowPro', [
    Variant('15 mm', 640, 880),
  ], {'Material': 'Brass', 'Thread': '½ in BSP', 'Pack': '2 pieces'}),

  // Pipes & fittings
  _Seed('pipes', 'CPVC Pipe SDR-11, 3 m', 'FlowPro', [
    Variant('½ in', 345, 420), Variant('¾ in', 520, 640), Variant('1 in', 790, 960),
  ], {'Standard': 'IS 15778', 'Rating': 'Hot & cold, up to 93°C', 'Length': '3 m'}),
  _Seed('pipes', 'uPVC Elbow 90° (10-pack)', 'FlowPro', [
    Variant('1 in', 260, 340),
  ], {'Pack': '10 pieces', 'Joint': 'Solvent cement'}),
  _Seed('pipes', 'Flexible Connection Hose 18"', 'FlowPro', [
    Variant('SS braided', 290, 399),
  ], {'Length': '450 mm', 'Thread': '½ in', 'Material': 'SS 304 braid'}),

  // Paints
  _Seed('paint', 'Premium Interior Emulsion', 'ColorNest', [
    Variant('4 L · Ivory', 1980, 2350), Variant('10 L · Ivory', 4690, 5500), Variant('20 L · Ivory', 8950, 10400),
  ], {'Finish': 'Smooth matte', 'Coverage': '120–140 sq ft/L (2 coats)', 'VOC': 'Low'}),
  _Seed('paint', 'Wall Primer, Water-based', 'ColorNest', [
    Variant('4 L', 940, 1150), Variant('10 L', 2150, 2600),
  ], {'Type': 'Acrylic primer', 'Drying': '30 min touch dry', 'Coats': '1'}),
  _Seed('paint', 'Wood Polish PU Gloss', 'ColorNest', [
    Variant('1 L', 1120, 1390),
  ], {'Finish': 'High gloss', 'Use': 'Interior wood', 'Coats': '2–3'}),
  _Seed('paint', 'Painter\'s Roller Kit 9"', 'ToolMax', [
    Variant('Kit', 420, 560),
  ], {'Includes': 'Roller, tray, extension rod', 'Nap': '12 mm'}),

  // Power tools
  _Seed('power', 'Cordless Drill Driver 12V', 'ToolMax', [
    Variant('2 batteries', 5490, 7200), Variant('1 battery', 4290, 5600),
  ], {'Chuck': '10 mm keyless', 'Torque': '30 Nm', 'Warranty': '1 year'}),
  _Seed('power', 'Angle Grinder 4"', 'ToolMax', [
    Variant('850 W', 2390, 3200),
  ], {'Disc': '100 mm', 'Speed': '11,000 rpm', 'Warranty': '6 months'}),
  _Seed('power', 'Jigsaw 600 W', 'ToolMax', [
    Variant('Variable speed', 3690, 4800),
  ], {'Stroke': '18 mm', 'Bevel': '0–45°', 'Blades': '3 included'}),

  // Hand tools
  _Seed('hand', 'Measuring Tape 5 m', 'ToolMax', [
    Variant('5 m', 210, 299), Variant('8 m', 320, 449),
  ], {'Blade': '19 mm nylon coated', 'Lock': 'Auto'}),
  _Seed('hand', 'Screwdriver Set (32 pc)', 'ToolMax', [
    Variant('32 pc', 640, 899),
  ], {'Bits': 'PH, PZ, flat, torx', 'Case': 'Hard shell'}),
  _Seed('hand', 'Spirit Level 24"', 'ToolMax', [
    Variant('600 mm', 480, 650),
  ], {'Vials': '3', 'Body': 'Aluminium'}),

  // Door & cabinet hardware
  _Seed('hw', 'Soft-close Hinge (Pair)', 'HingeCraft', [
    Variant('Full overlay', 340, 480), Variant('Half overlay', 340, 480),
  ], {'Opening': '110°', 'Material': 'Nickel-plated steel', 'Pack': '2 pieces'}),
  _Seed('hw', 'Telescopic Drawer Channel', 'HingeCraft', [
    Variant('18 in', 410, 560), Variant('22 in', 470, 640),
  ], {'Load': '35 kg', 'Type': 'Ball bearing, soft close'}),
  _Seed('hw', 'Cabinet Handle 160 mm', 'HingeCraft', [
    Variant('Matte Black', 180, 260), Variant('Brushed Gold', 220, 320),
  ], {'Material': 'Zinc alloy', 'Hole c/c': '128 mm'}),

  // Electricals
  _Seed('elec', 'FR PVC Wire 90 m', 'VoltSafe', [
    Variant('1.5 sq mm', 1490, 1890), Variant('2.5 sq mm', 2390, 2990),
  ], {'Insulation': 'FR-LSH', 'Conductor': 'Copper', 'Length': '90 m'}),
  _Seed('elec', 'Modular Switch 6A (10-pack)', 'VoltSafe', [
    Variant('White', 520, 690),
  ], {'Rating': '6A 240V', 'Pack': '10 pieces'}),
  _Seed('light', 'LED Panel Light 15W', 'LumaGlow', [
    Variant('Warm 3000K', 390, 549), Variant('Cool 6500K', 390, 549),
  ], {'Type': 'Recessed, round', 'Cut-out': '160 mm', 'Warranty': '2 years'}),

  _Seed('light', 'Rattan Pendant Light', 'LumaGlow', [
    Variant('14 in · E27', 1890, 2490),
  ], {'Material': 'Hand-woven cane', 'Holder': 'E27', 'Cord': '1 m, adjustable'}),
  _Seed('light', 'LED Profile Strip, 5 m', 'LumaGlow', [
    Variant('Warm 3000K', 1290, 1690), Variant('Neutral 4000K', 1290, 1690),
  ], {'Profile': 'Aluminium, frosted diffuser', 'Power': '12 W/m', 'Use': 'Wardrobes, coves'}),

  // Kitchen fittings
  _Seed('kitchen', 'SS Kitchen Sink 24×18 in', 'AquaLine', [
    Variant('Matte finish', 3490, 4600), Variant('Gloss finish', 3190, 4200),
  ], {'Material': 'SS 304, 1 mm', 'Bowl depth': '8 in', 'Includes': 'Waste coupling'}),
  _Seed('kitchen', 'Wire Cutlery Basket', 'HingeCraft', [
    Variant('600 mm cabinet', 2190, 2950),
  ], {'Material': 'SS 202, chrome', 'Channels': 'Soft-close included'}),

  // Adhesives
  _Seed('adh', 'Synthetic Resin Wood Adhesive', 'BondFix', [
    Variant('1 kg', 360, 430), Variant('5 kg', 1640, 1950),
  ], {'Use': 'Ply, laminate, veneer', 'Set time': '20–30 min'}),
  _Seed('adh', 'Silicone Sealant 280 ml', 'BondFix', [
    Variant('Clear', 260, 340), Variant('White', 260, 340),
  ], {'Type': 'Neutral cure', 'Use': 'Glass, wet areas'}),

  // Tiles & laminates
  _Seed('tiles', 'Decorative Laminate 1 mm', 'StoneLay', [
    Variant('Suede · Teak', 1290, 1590), Variant('Gloss · White', 1190, 1490),
  ], {'Size': '8 × 4 ft', 'Thickness': '1 mm', 'Finish': 'Suede'}),
  _Seed('tiles', 'Vitrified Floor Tile 2×2 ft', 'StoneLay', [
    Variant('Box of 4 · Beige', 1150, 1480),
  ], {'Coverage': '16 sq ft per box', 'Finish': 'Glossy GVT'}),
];
