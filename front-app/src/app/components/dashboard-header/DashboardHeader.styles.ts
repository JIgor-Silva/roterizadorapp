import { StyleSheet } from 'react-native';
import { dashboardColors, radius, spacing } from '../../styles/dashboardTheme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexShrink: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: dashboardColors.accentSoft,
    borderWidth: 1,
    borderColor: dashboardColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: dashboardColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  texts: {
    flexShrink: 1,
    gap: 2,
  },
  date: {
    color: dashboardColors.textMuted,
    fontSize: 12,
  },
  greeting: {
    color: dashboardColors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  roleBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    backgroundColor: dashboardColors.accentSoft,
  },
  roleText: {
    color: dashboardColors.accent,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 1,
  },
  store: {
    color: dashboardColors.textSecondary,
    fontSize: 13,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: dashboardColors.border,
    backgroundColor: dashboardColors.surface,
  },
  logoutText: {
    color: dashboardColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
});
