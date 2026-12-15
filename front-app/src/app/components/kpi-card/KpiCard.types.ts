import type { LucideIcon } from 'lucide-react-native';
export interface KpiCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  total: number;        // usado para a barra de proporção (value / total)
  color: string;        // cor principal (ícone e barra)
  softColor: string;    // fundo do quadrado do ícone
  active?: boolean;     // destaca a borda quando o filtro está ativo
  onPress?: () => void;
}
