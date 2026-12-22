import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sahibul_ui/sahibul_ui.dart';

Widget host({Widget? child, Brightness brightness = Brightness.light, BrandAccent? accent}) {
  var theme = BrandTheme.build(brightness: brightness);
  if (accent != null) theme = theme.withAccent(accent);
  return MaterialApp(
    theme: theme,
    home: Scaffold(body: Center(child: child ?? const SizedBox.shrink())),
  );
}

void main() {
  group('tokens and theme', () {
    test('light and dark schemes carry the core palette', () {
      expect(BrandSemantic.lightScheme.primary, BrandColors.cyan600);
      expect(BrandSemantic.lightScheme.surface, BrandColors.white);
      expect(BrandSemantic.darkScheme.brightness, Brightness.dark);
      expect(BrandSemantic.darkScheme.primary, BrandColors.cyan400);

      final light = BrandTheme.build();
      expect(light.scaffoldBackgroundColor, BrandColors.white);
      expect(light.textTheme.bodyMedium?.fontSize, 16);
      expect(light.textTheme.headlineSmall?.fontSize, 28);

      final dark = BrandTheme.build(brightness: Brightness.dark);
      expect(dark.colorScheme.brightness, Brightness.dark);
      expect(dark.scaffoldBackgroundColor, BrandSemantic.darkScheme.surface);
    });

    test('withAccent keeps the family and swaps the primary', () {
      final theme = BrandTheme.build().withAccent(BrandAccents.nourdaily);
      expect(theme.colorScheme.primary, BrandAccents.nourdaily.strong);
      expect(theme.colorScheme.primaryContainer, BrandAccents.nourdaily.surface);
      expect(theme.colorScheme.secondary, BrandAccents.nourdaily.accent);
      expect(
        theme.filledButtonTheme.style?.backgroundColor?.resolve({}),
        BrandAccents.nourdaily.strong,
      );

      final dark = BrandTheme.build(brightness: Brightness.dark).withAccent(BrandAccents.pukatflow);
      expect(dark.colorScheme.primary, BrandAccents.pukatflow.accent);
      expect(dark.colorScheme.onPrimary, BrandColors.white);
    });

    test('product accents match the website', () {
      expect(BrandAccents.nourdaily.accent, const Color(0xFF1FA85C));
      expect(BrandAccents.pukatflow.accent, const Color(0xFFF05B53));
      expect(BrandAccents.hiquran.accent, const Color(0xFF1F8A6B));
      expect(BrandAccents.bonkbytes.accent, const Color(0xFF4A6FA5));
    });
  });

  group('BrandButton', () {
    testWidgets('fires onPressed when tapped', (tester) async {
      var taps = 0;
      await tester.pumpWidget(host(child: BrandButton(label: 'Start a trip', onPressed: () => taps++)));
      await tester.tap(find.text('Start a trip'));
      expect(taps, 1);
    });

    testWidgets('is inert while loading and shows a spinner', (tester) async {
      var taps = 0;
      await tester.pumpWidget(host(child: BrandButton(label: 'Save', onPressed: () => taps++, isLoading: true)));
      expect(find.byType(CircularProgressIndicator), findsOneWidget);
      await tester.tap(find.text('Save'));
      expect(taps, 0);
    });

    testWidgets('secondary variant draws a border and remains tappable', (tester) async {
      var taps = 0;
      await tester.pumpWidget(
        host(child: BrandButton(label: 'Later', variant: BrandButtonVariant.secondary, onPressed: () => taps++)),
      );
      await tester.tap(find.text('Later'));
      expect(taps, 1);
      final material = tester.widget<Material>(
        find.descendant(of: find.byType(BrandButton), matching: find.byType(Material)).first,
      );
      expect((material.shape as RoundedRectangleBorder).side.color, BrandSemantic.lightScheme.outline);
    });
  });

  group('BrandBadge', () {
    testWidgets('renders its label in every tone', (tester) async {
      await tester.pumpWidget(
        host(
          child: const Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              BrandBadge(label: 'Live', tone: BrandBadgeTone.accent),
              BrandBadge(label: 'Open source', tone: BrandBadgeTone.success),
              BrandBadge(label: 'Beta', tone: BrandBadgeTone.warning),
              BrandBadge(label: 'Draft', tone: BrandBadgeTone.neutral, dot: false),
            ],
          ),
        ),
      );
      for (final label in ['Live', 'Open source', 'Beta', 'Draft']) {
        expect(find.text(label), findsOneWidget);
      }
    });
  });

  group('BrandCard', () {
    testWidgets('is tappable when onTap is set', (tester) async {
      var taps = 0;
      await tester.pumpWidget(host(child: BrandCard(onTap: () => taps++, child: const Text('Trip 12'))));
      await tester.tap(find.text('Trip 12'));
      expect(taps, 1);
    });

    testWidgets('ink tone flips the text colour', (tester) async {
      await tester.pumpWidget(host(child: const BrandCard(tone: BrandCardTone.ink, child: Text('Dark card'))));
      final text = tester.widget<Text>(find.text('Dark card'));
      final style = DefaultTextStyle.of(tester.element(find.text('Dark card'))).style;
      expect(text.data, 'Dark card');
      expect(style.color, BrandColors.foam);
    });
  });

  group('BrandInput', () {
    testWidgets('accepts text and surfaces errors', (tester) async {
      final controller = TextEditingController();
      await tester.pumpWidget(
        host(
          child: BrandInput(
            controller: controller,
            label: 'Trip name',
            hint: 'e.g. Trip 12',
            errorText: 'Name is required',
          ),
        ),
      );
      expect(find.text('Trip name'), findsOneWidget);
      expect(find.text('Name is required'), findsOneWidget);
      await tester.enterText(find.byType(TextField), 'Trip 12');
      expect(controller.text, 'Trip 12');
    });
  });

  group('BrandEmptyState and BrandSectionHeader', () {
    testWidgets('empty state shows title, message and action', (tester) async {
      var taps = 0;
      await tester.pumpWidget(
        host(
          child: BrandEmptyState(
            icon: Icons.sailing_outlined,
            title: 'No trips yet',
            message: 'Start a trip to record solar, ice and catch.',
            action: BrandButton(label: 'Start a trip', onPressed: () => taps++),
          ),
        ),
      );
      expect(find.text('No trips yet'), findsOneWidget);
      expect(find.text('Start a trip'), findsOneWidget);
      await tester.tap(find.text('Start a trip'));
      expect(taps, 1);
    });

    testWidgets('section header shows overline and title', (tester) async {
      await tester.pumpWidget(host(child: const BrandSectionHeader(overline: 'What it does', title: 'This week')));
      expect(find.text('WHAT IT DOES'), findsOneWidget);
      expect(find.text('This week'), findsOneWidget);
    });
  });

  group('showBrandSheet', () {
    testWidgets('opens with a title and its content', (tester) async {
      await tester.pumpWidget(
        host(
          child: Builder(
            builder: (context) => BrandButton(
              label: 'Open sheet',
              onPressed: () => showBrandSheet<void>(
                context: context,
                title: 'Profit sharing',
                builder: (_) => const Text('Ready to send on WhatsApp'),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('Open sheet'));
      await tester.pumpAndSettle();
      expect(find.text('Profit sharing'), findsOneWidget);
      expect(find.text('Ready to send on WhatsApp'), findsOneWidget);
    });
  });
}
