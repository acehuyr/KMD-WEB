import 'package:flutter/material.dart';

/// Design tokens for KMD Express.
///
/// Warm off-white canvas, deep forest green as the brand colour and an amber
/// accent reserved for speed (delivery ETA) cues — the one thing a
/// quick-commerce shopper scans for first.
class AppColors {
  static const canvas = Color(0xFFF6F4EF);
  static const surface = Colors.white;
  static const ink = Color(0xFF1C1F1D);
  static const inkMuted = Color(0xFF6B706C);
  static const line = Color(0xFFE7E3DA);

  static const brand = Color(0xFF1B4D3E);
  static const brandSoft = Color(0xFFE3EEE9);

  static const amber = Color(0xFFF5B301);
  static const amberSoft = Color(0xFFFFF3D1);

  static const success = Color(0xFF17803D);
  static const danger = Color(0xFFC0392B);
}

ThemeData buildTheme() {
  final base = ThemeData(
    useMaterial3: true,
    fontFamily: 'Inter',
    scaffoldBackgroundColor: AppColors.canvas,
    colorScheme: ColorScheme.fromSeed(
      seedColor: AppColors.brand,
      primary: AppColors.brand,
      secondary: AppColors.amber,
      surface: AppColors.surface,
    ),
  );

  return base.copyWith(
    textTheme: base.textTheme.apply(
      bodyColor: AppColors.ink,
      displayColor: AppColors.ink,
    ),
    appBarTheme: const AppBarTheme(
      backgroundColor: AppColors.canvas,
      foregroundColor: AppColors.ink,
      elevation: 0,
      scrolledUnderElevation: 0,
      centerTitle: false,
      titleTextStyle: TextStyle(
        fontFamily: 'Inter',
        fontSize: 18,
        fontWeight: FontWeight.w700,
        color: AppColors.ink,
      ),
    ),
    dividerTheme: const DividerThemeData(color: AppColors.line, space: 1),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        backgroundColor: AppColors.brand,
        foregroundColor: Colors.white,
        minimumSize: const Size.fromHeight(52),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        textStyle: const TextStyle(
          fontFamily: 'Inter',
          fontSize: 16,
          fontWeight: FontWeight.w700,
        ),
      ),
    ),
    navigationBarTheme: NavigationBarThemeData(
      backgroundColor: AppColors.surface,
      indicatorColor: AppColors.brandSoft,
      height: 66,
      labelTextStyle: WidgetStateProperty.resolveWith(
        (states) => TextStyle(
          fontFamily: 'Inter',
          fontSize: 12,
          fontWeight: states.contains(WidgetState.selected)
              ? FontWeight.w700
              : FontWeight.w500,
          color: states.contains(WidgetState.selected)
              ? AppColors.brand
              : AppColors.inkMuted,
        ),
      ),
    ),
  );
}
