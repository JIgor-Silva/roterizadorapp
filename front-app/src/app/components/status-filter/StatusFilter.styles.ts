import { StyleSheet } from 'react-native';
import { dashboardColors, radius, spacing } from '../../styles/dashboardTheme';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: dashboardColors.border,
    backgroundColor: dashboardColors.surface,
  },
  chipActive: {
    backgroundColor: dashboardColors.accentSoft,
    borderColor: dashboardColors.accent,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    color: dashboardColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  labelActive: {
    color: dashboardColors.textPrimary,
  },
  count: {
    color: dashboardColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: dashboardColors.surfaceAlt,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
});
