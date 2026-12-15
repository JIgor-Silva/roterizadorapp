import { StyleSheet } from 'react-native';
import { dashboardColors, getStatusPalette, radius, spacing } from '../../styles/dashboardTheme';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: dashboardColors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: dashboardColors.border,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  accentBar: {
    width: 4,
  },
  body: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  orderId: {
    color: dashboardColors.textMuted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.xs,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  clientName: {
    color: dashboardColors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  address: {
    flex: 1,
    color: dashboardColors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: dashboardColors.border,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minWidth: 120,
  },
  metaText: {
    color: dashboardColors.textSecondary,
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  totalLabel: {
    color: dashboardColors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  totalValue: {
    color: dashboardColors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  routeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: dashboardColors.accent,
  },
  routeButtonActive: {
    backgroundColor: dashboardColors.surfaceAlt,
    borderWidth: 1,
    borderColor: dashboardColors.accent,
  },
  routeButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
});
