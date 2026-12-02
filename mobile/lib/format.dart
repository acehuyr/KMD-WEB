/// ₹ with Indian digit grouping: 102000 → ₹1,02,000.
String rupees(int amount) {
  final s = amount.abs().toString();
  String grouped;
  if (s.length <= 3) {
    grouped = s;
  } else {
    final last3 = s.substring(s.length - 3);
    var rest = s.substring(0, s.length - 3);
    final parts = <String>[];
    while (rest.length > 2) {
      parts.insert(0, rest.substring(rest.length - 2));
      rest = rest.substring(0, rest.length - 2);
    }
    if (rest.isNotEmpty) parts.insert(0, rest);
    grouped = '${parts.join(',')},$last3';
  }
  return '${amount < 0 ? '-' : ''}₹$grouped';
}

const _weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const _months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

String clock(DateTime t) {
  final h = t.hour % 12 == 0 ? 12 : t.hour % 12;
  final m = t.minute.toString().padLeft(2, '0');
  return '$h:$m ${t.hour < 12 ? 'AM' : 'PM'}';
}

/// "Today, 6:30 PM" · "Tomorrow, 9:15 AM" · "Fri 4 Dec, 11:00 AM"
String deliveryLabel(DateTime eta, {DateTime? now}) {
  final today = _day(now ?? DateTime.now());
  final diff = _day(eta).difference(today).inDays;
  final day = switch (diff) {
    0 => 'Today',
    1 => 'Tomorrow',
    _ => '${_weekdays[eta.weekday - 1]} ${eta.day} ${_months[eta.month - 1]}',
  };
  return '$day, ${clock(eta)}';
}

/// Compact ETA for badges: "3 hrs", "45 min", or the day name if later.
String etaShort(DateTime eta, {DateTime? now}) {
  final n = now ?? DateTime.now();
  final mins = eta.difference(n).inMinutes;
  if (mins < 60) return '${mins.clamp(10, 59)} min';
  if (mins < 12 * 60) {
    final hrs = (mins / 60).round();
    return '$hrs hr${hrs == 1 ? '' : 's'}';
  }
  return _day(eta).difference(_day(n)).inDays == 0
      ? 'Today'
      : _day(eta).difference(_day(n)).inDays == 1
          ? 'Tomorrow'
          : _weekdays[eta.weekday - 1];
}

bool isSameDay(DateTime eta, {DateTime? now}) =>
    _day(eta) == _day(now ?? DateTime.now());

DateTime _day(DateTime t) => DateTime(t.year, t.month, t.day);
