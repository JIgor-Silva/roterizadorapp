export const dashboardColors = { 
  background: '#0b1120', 
  surface: '#111a2e', 
  surfaceAlt: '#16213a', 
  border: 'rgba(148, 163, 184, 0.14)', 
  textPrimary: '#f1f5f9', 
  textSecondary: '#94a3b8', 
  textMuted: '#64748b', 
  accent: '#6366f1', 
  accentSoft: 'rgba(99, 102, 241, 0.16)', 
  success: '#10b981', 
  successSoft: 'rgba(16, 185, 129, 0.16)', 
  warning: '#f59e0b', 
  warningSoft: 'rgba(245, 158, 11, 0.16)', 
  danger: '#ef4444', 
  dangerSoft: 'rgba(239, 68, 68, 0.16)', 
  info: '#38bdf8', 
  infoSoft: 'rgba(56, 189, 248, 0.16)' 
} as const;

export type DashboardStatusKey = 'pending' | 'in_route' | 'delivered' | 'canceled';

export const statusPalette: Record<DashboardStatusKey, { label: string; color: string; soft: string }> = {
  pending: { label: 'Pendente', color: dashboardColors.warning, soft: dashboardColors.warningSoft },
  in_route: { label: 'Em rota', color: dashboardColors.info, soft: dashboardColors.infoSoft },
  delivered: { label: 'Entregue', color: dashboardColors.success, soft: dashboardColors.successSoft },
  canceled: { label: 'Cancelado', color: dashboardColors.textMuted, soft: 'rgba(100, 116, 139, 0.18)' }
};

export const getStatusPalette = (status: string) => statusPalette[status as DashboardStatusKey] ?? statusPalette.pending;

export const radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
