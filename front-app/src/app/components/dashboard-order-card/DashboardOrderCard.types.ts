import type { Order } from '../../types';
export interface DashboardOrderCardProps {
  order: Order;
  canViewRoute: boolean;     // mostra o botão Ver Rota
  routeExpanded: boolean;    // mostra o mapa embutido
  onToggleRoute: (orderId: number) => void;
}
