import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AlertTriangle, CheckCircle2, Inbox, Package, RefreshCw, Truck } from 'lucide-react-native';
import { Order } from '../types/index';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import WeatherDisplay from '../components/WeatherDisplay/WeatherDisplay';
import { DashboardHeader } from '../components/dashboard-header/DashboardHeader';
import { KpiCard } from '../components/kpi-card/KpiCard';
import { StatusFilter } from '../components/status-filter/StatusFilter';
import type { StatusFilterOption, StatusFilterValue } from '../components/status-filter/StatusFilter.types';
import { DashboardOrderCard } from '../components/dashboard-order-card/DashboardOrderCard';
import { dashboardColors, radius, spacing, statusPalette } from '../styles/dashboardTheme';

const DashboardScreen = () => {
  const { logout, user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<StatusFilterValue>('all');
  const [expandedRouteId, setExpandedRouteId] = useState<number | null>(null);

  const fetchOrders = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const endpoint = user.role === 'delivery_person' ? `/orders/delivery_person/${user.id}` : '/orders';
      const response = await api.get<Order[]>(endpoint);
      setOrders(response.data);
    } catch (e) {
      console.error('Erro ao carregar pedidos:', e);
      setError('Não foi possível carregar os pedidos.');
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const counts = useMemo(() => ({
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    in_route: orders.filter((o) => o.status === 'in_route').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    canceled: orders.filter((o) => o.status === 'canceled').length,
    late: orders.filter((o) => o.is_late).length,
  }), [orders]);

  const urgentClient = useMemo(() => orders.find((o) => o.status === 'in_route' && o.coordinates?.latitude && o.coordinates?.longitude), [orders]);

  const priority = (o: Order) => (o.is_late ? 0 : ({ in_route: 1, pending: 2, delivered: 3, canceled: 4 } as Record<string, number>)[o.status] ?? 5);

  const visibleOrders = useMemo(() => {
    const base = selected === 'all' ? orders : selected === 'late' ? orders.filter((o) => o.is_late) : orders.filter((o) => o.status === selected);
    return [...base].sort((a, b) => priority(a) - priority(b) || b.id - a.id);
  }, [orders, selected]);

  const filterOptions: StatusFilterOption[] = [
    { value: 'all', label: 'Todos', count: counts.total, color: dashboardColors.accent },
    { value: 'in_route', label: statusPalette.in_route.label, count: counts.in_route, color: statusPalette.in_route.color },
    { value: 'pending', label: statusPalette.pending.label, count: counts.pending, color: statusPalette.pending.color },
    { value: 'late', label: 'Atrasados', count: counts.late, color: dashboardColors.danger },
    { value: 'delivered', label: statusPalette.delivered.label, count: counts.delivered, color: statusPalette.delivered.color },
    { value: 'canceled', label: statusPalette.canceled.label, count: counts.canceled, color: statusPalette.canceled.color },
  ];

  const handleToggleRoute = (orderId: number) => setExpandedRouteId((current) => (current === orderId ? null : orderId));

  const sectionTitle = selected === 'all' ? 'Todos os pedidos' : filterOptions.find((f) => f.value === selected)?.label ?? 'Pedidos';

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <DashboardHeader userName={user?.name ?? user?.email} role={user?.role} storeName={user?.store_name} onLogout={logout} />

          <View style={styles.kpiGrid}>
            <KpiCard icon={Package} label="Total de pedidos" value={counts.total} total={counts.total} color={dashboardColors.accent} softColor={dashboardColors.accentSoft} active={selected === 'all'} onPress={() => setSelected('all')} />
            <KpiCard icon={Truck} label="Em rota" value={counts.in_route} total={counts.total} color={dashboardColors.info} softColor={dashboardColors.infoSoft} active={selected === 'in_route'} onPress={() => setSelected('in_route')} />
            <KpiCard icon={CheckCircle2} label="Entregues" value={counts.delivered} total={counts.total} color={dashboardColors.success} softColor={dashboardColors.successSoft} active={selected === 'delivered'} onPress={() => setSelected('delivered')} />
            <KpiCard icon={AlertTriangle} label="Atrasados" value={counts.late} total={counts.total} color={dashboardColors.danger} softColor={dashboardColors.dangerSoft} active={selected === 'late'} onPress={() => setSelected('late')} />
          </View>

          <View style={styles.weather}>
            <WeatherDisplay clientLocation={urgentClient?.coordinates} clientOrderId={urgentClient?.id} clientName={urgentClient?.client.name} />
          </View>

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>{sectionTitle}</Text>
              <Text style={styles.mutedText}>{visibleOrders.length} {visibleOrders.length === 1 ? 'pedido' : 'pedidos'}</Text>
            </View>
            <Pressable onPress={fetchOrders} accessibilityRole="button" accessibilityLabel="Atualizar pedidos" style={({ pressed }) => [styles.refreshButton, pressed && { opacity: 0.8 }]}>
              <RefreshCw size={16} color={dashboardColors.textSecondary} />
            </Pressable>
          </View>

          <StatusFilter options={filterOptions} selected={selected} onSelect={setSelected} />

          <View style={styles.list}>
            {isLoading && orders.length === 0 ? (
              <View style={[styles.stateBox, styles.center]}>
                <ActivityIndicator size="large" color={dashboardColors.accent} />
                <Text style={styles.mutedText}>Carregando pedidos...</Text>
              </View>
            ) : error ? (
              <View style={styles.stateBox}>
                <AlertTriangle size={28} color={dashboardColors.danger} />
                <Text style={styles.stateTitle}>{error}</Text>
                <Pressable onPress={fetchOrders} style={styles.retryButton}>
                  <Text style={styles.retryText}>Tentar novamente</Text>
                </Pressable>
              </View>
            ) : visibleOrders.length === 0 ? (
              <View style={styles.stateBox}>
                <Inbox size={28} color={dashboardColors.textMuted} />
                <Text style={styles.stateTitle}>Nenhum pedido por aqui</Text>
                <Text style={styles.mutedText}>Troque o filtro para ver outros pedidos.</Text>
              </View>
            ) : (
              visibleOrders.map((order) => (
                <DashboardOrderCard
                  key={order.id}
                  order={order}
                  canViewRoute={order.status === 'in_route'}
                  routeExpanded={expandedRouteId === order.id}
                  onToggleRoute={handleToggleRoute}
                />
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: dashboardColors.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  scrollContent: {
    paddingBottom: 48,
  },
  content: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  weather: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: dashboardColors.surface,
    borderWidth: 1,
    borderColor: dashboardColors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  sectionTitle: {
    color: dashboardColors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  mutedText: {
    color: dashboardColors.textMuted,
    fontSize: 13,
  },
  refreshButton: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: dashboardColors.border,
    backgroundColor: dashboardColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    marginTop: spacing.xs,
  },
  stateBox: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: dashboardColors.border,
    backgroundColor: dashboardColors.surface,
  },
  stateTitle: {
    color: dashboardColors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: dashboardColors.accent,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
