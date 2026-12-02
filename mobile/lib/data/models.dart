import 'package:flutter/material.dart';

class Category {
  const Category({
    required this.id,
    required this.name,
    required this.icon,
    required this.tint,
  });

  final String id;
  final String name;
  final IconData icon;
  final Color tint;
}

class Seller {
  const Seller({
    required this.name,
    required this.rating,
    required this.ordersServed,
  });

  final String name;
  final double rating;
  final int ordersServed;
}

class Variant {
  const Variant(this.label, this.price, this.mrp);

  final String label;
  final int price;
  final int mrp;
}

class Product {
  const Product({
    required this.id,
    required this.name,
    required this.brand,
    required this.category,
    required this.variants,
    required this.specs,
    required this.seller,
    required this.distanceKm,
    required this.deliveryAt,
  });

  final String id;
  final String name;
  final String brand;
  final Category category;
  final List<Variant> variants;
  final Map<String, String> specs;

  /// Seller fulfilling this listing.
  final Seller seller;

  /// Seller's dispatch point, measured from Mumbai city centre.
  final double distanceKm;

  /// Estimated time the order lands at the customer's door if placed now.
  final DateTime deliveryAt;

  Variant get defaultVariant => variants.first;
  int get price => defaultVariant.price;
  int get mrp => defaultVariant.mrp;
  int get discountPct => ((1 - price / mrp) * 100).round();
}
