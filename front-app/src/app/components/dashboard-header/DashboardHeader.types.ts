export interface DashboardHeaderProps {
  userName: string | null | undefined;   // pode ser e-mail
  role: 'admin' | 'delivery_person' | string | undefined;
  storeName?: string | null;
  onLogout: () => void;
}
