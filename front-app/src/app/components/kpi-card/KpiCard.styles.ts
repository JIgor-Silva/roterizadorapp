import { StyleSheet } from 'react-native';
import { dashboardColors, radius, spacing } from '../../styles/dashboardTheme';

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 140,
    backgroundColor: dashboardColors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: dashboardColors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  cardActive: {
    borderColor: dashboardColors.accent,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percent: {
    color: dashboardColors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  value: {
    color: dashboardColors.textPrimary,
    fontSize: 28,
    fontWeight: '700',
  },
  label: {
    color: dashboardColors.textSecondary,
    fontSize: 13,
  },
  track: {
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: dashboardColors.surfaceAlt,
    overflow: 'hidden',
  },
  fill: {
    height: 4,
    borderRadius: radius.pill,
  },
});
