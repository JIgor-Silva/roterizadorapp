import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { AlertTriangle, Clock, MapPin, Navigation, ChevronUp, Route, Store, Truck } from 'lucide-react-native';

import type { DashboardOrderCardProps } from './DashboardOrderCard.types';
import { styles } from './DashboardOrderCard.styles';
import { formatCurrency, formatDistance, getDisplayName } from '../../utils/formatters';
import { dashboardColors, getStatusPalette } from '../../styles/dashboardTheme';
import RouteMapPreview from '../RouteMapPreview/RouteMapPreview';

export const DashboardOrderCard = ({ order, canViewRoute, routeExpanded, onToggleRoute }: DashboardOrderCardProps) => {
  const palette = getStatusPalette(order.status);
  const distance = formatDistance(order.distance);
  const courier = order.delivery_person?.email ? getDisplayName(order.delivery_person.email) : 'Sem entregador';
  const storeName: string = order.store?.name ?? 'Loja';

  return (
    <View style={styles.card}>
      <View style={[styles.accentBar, { backgroundColor: order.is_late ? dashboardColors.danger : palette.color }]} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.orderId}>PEDIDO #{order.id}</Text>
          <View style={styles.badges}>
            {order.is_late ? (
              <View style={[styles.pill, { backgroundColor: dashboardColors.dangerSoft }]}>
                <AlertTriangle size={12} color={dashboardColors.danger} />
                <Text style={[styles.pillText, { color: dashboardColors.danger }]}>Atrasado</Text>
              </View>
            ) : null}
            <View style={[styles.pill, { backgroundColor: palette.soft }]}>
              <Text style={[styles.pillText, { color: palette.color }]}>{palette.label}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.clientName} numberOfLines={1}>{order.client.name}</Text>
        <View style={styles.addressRow}>
          <MapPin size={14} color={dashboardColors.textMuted} />
          <Text style={styles.address} numberOfLines={2}>{order.client.address}</Text>
        </View>

        <View style={styles.metaGrid}>
          <View style={styles.metaItem}>
            <Store size={14} color={dashboardColors.textMuted} />
            <Text style={styles.metaText} numberOfLines={1}>{storeName}</Text>
          </View>
          <View style={styles.metaItem}>
            <Truck size={14} color={dashboardColors.textMuted} />
            <Text style={styles.metaText}>{courier}</Text>
          </View>
          {order.estimated_delivery && order.estimated_delivery !== 'N/A' ? (
            <View style={styles.metaItem}>
              <Clock size={14} color={dashboardColors.textMuted} />
              <Text style={styles.metaText}>Previsão {order.estimated_delivery}</Text>
            </View>
          ) : null}
          {distance ? (
            <View style={styles.metaItem}>
              <Route size={14} color={dashboardColors.textMuted} />
              <Text style={styles.metaText}>{distance}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.footer}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatCurrency(order.total)}</Text>
          </View>
          {canViewRoute ? (
            <Pressable
              onPress={() => onToggleRoute(order.id)}
              accessibilityRole="button"
              accessibilityLabel={routeExpanded ? 'Ocultar rota' : 'Ver rota'}
              style={({ pressed }) => [
                styles.routeButton,
                routeExpanded && styles.routeButtonActive,
                pressed && { opacity: 0.85 },
              ]}
            >
              {routeExpanded ? <ChevronUp size={16} color="#ffffff" /> : <Navigation size={16} color="#ffffff" />}
              <Text style={styles.routeButtonText}>{routeExpanded ? 'Ocultar rota' : 'Ver rota'}</Text>
            </Pressable>
          ) : null}
        </View>

        {routeExpanded ? <RouteMapPreview orderId={order.id} /> : null}
      </View>
    </View>
  );
};

export default DashboardOrderCard;
