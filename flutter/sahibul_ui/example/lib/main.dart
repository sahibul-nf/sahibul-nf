import 'package:flutter/material.dart';
import 'package:sahibul_ui/sahibul_ui.dart';

void main() => runApp(const SahibulUiGallery());

class SahibulUiGallery extends StatefulWidget {
  const SahibulUiGallery({super.key});

  @override
  State<SahibulUiGallery> createState() => _SahibulUiGalleryState();
}

class _SahibulUiGalleryState extends State<SahibulUiGallery> {
  Brightness _brightness = Brightness.light;
  BrandAccent _accent = BrandAccents.core;

  static const _accents = [
    BrandAccents.core,
    BrandAccents.nourdaily,
    BrandAccents.hiquran,
    BrandAccents.pukatflow,
    BrandAccents.bonkbytes,
  ];

  @override
  Widget build(BuildContext context) {
    final theme = BrandTheme.build(brightness: _brightness).withAccent(_accent);
    final scheme = theme.colorScheme;

    return MaterialApp(
      title: 'Sahibul UI',
      debugShowCheckedModeBanner: false,
      theme: theme,
      home: Scaffold(
        body: SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(BrandSpacing.s6),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 720),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Expanded(
                          child: BrandSectionHeader(
                            overline: 'Design system',
                            title: 'Sahibul UI',
                          ),
                        ),
                        IconButton(
                          tooltip: _brightness == Brightness.light
                              ? 'Switch to dark'
                              : 'Switch to light',
                          onPressed: () => setState(() {
                            _brightness = _brightness == Brightness.light
                                ? Brightness.dark
                                : Brightness.light;
                          }),
                          icon: Icon(
                            _brightness == Brightness.light
                                ? Icons.dark_mode_outlined
                                : Icons.light_mode_outlined,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: BrandSpacing.s4),
                    Wrap(
                      spacing: BrandSpacing.s2,
                      runSpacing: BrandSpacing.s2,
                      children: [
                        for (final accent in _accents)
                          ChoiceChip(
                            label: Text(accent.name),
                            selected: accent.name == _accent.name,
                            onSelected: (_) => setState(() => _accent = accent),
                          ),
                      ],
                    ),
                    const SizedBox(height: BrandSpacing.s8),
                    Wrap(
                      spacing: BrandSpacing.s2,
                      runSpacing: BrandSpacing.s2,
                      children: const [
                        BrandBadge(label: 'Live', tone: BrandBadgeTone.accent),
                        BrandBadge(
                          label: 'Open source',
                          tone: BrandBadgeTone.success,
                        ),
                        BrandBadge(label: 'Beta', tone: BrandBadgeTone.warning),
                        BrandBadge(label: 'Draft'),
                      ],
                    ),
                    const SizedBox(height: BrandSpacing.s6),
                    BrandCard(
                      accent: _accent.accent,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Trip capital, readable.',
                            style: BrandType.h3.copyWith(
                              color: scheme.onSurface,
                            ),
                          ),
                          const SizedBox(height: BrandSpacing.s2),
                          Text(
                            'Record solar, ice, rations and catch. See profit or loss and send the sharing note on WhatsApp.',
                            style: BrandType.bodySm.copyWith(
                              color: scheme.onSurfaceVariant,
                            ),
                          ),
                          const SizedBox(height: BrandSpacing.s5),
                          Wrap(
                            spacing: BrandSpacing.s3,
                            runSpacing: BrandSpacing.s3,
                            children: [
                              BrandButton(
                                label: 'Start a trip',
                                icon: Icons.add,
                                onPressed: () {},
                              ),
                              BrandButton(
                                label: 'View ledger',
                                variant: BrandButtonVariant.secondary,
                                onPressed: () {},
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: BrandSpacing.s5),
                    const BrandInput(
                      label: 'Vessel name',
                      hint: 'e.g. KM Bahari 12',
                      prefixIcon: Icons.sailing_outlined,
                    ),
                    const SizedBox(height: BrandSpacing.s5),
                    SizedBox(
                      width: double.infinity,
                      child: BrandCard(
                        tone: BrandCardTone.muted,
                        padding: const EdgeInsets.all(BrandSpacing.s4),
                        child: BrandEmptyState(
                          compact: true,
                          icon: Icons.receipt_long_outlined,
                          title: 'No entries yet',
                          message:
                              'Type a sentence like "solar 3.5jt untuk trip hari ini" and the assistant fills the cash book.',
                          action: BrandButton(
                            label: 'Add an entry',
                            onPressed: () {},
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: BrandSpacing.s5),
                    BrandButton(
                      label: 'Open profit sharing sheet',
                      variant: BrandButtonVariant.ghost,
                      onPressed: () => showBrandSheet<void>(
                        context: context,
                        title: 'Profit sharing',
                        builder: (_) => Text(
                          'The note is ready to send on WhatsApp.',
                          style: BrandType.bodySm.copyWith(
                            color: scheme.onSurfaceVariant,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
