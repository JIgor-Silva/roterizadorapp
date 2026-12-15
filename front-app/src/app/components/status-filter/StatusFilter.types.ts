export type StatusFilterValue = 'all' | 'pending' | 'in_route' | 'delivered' | 'canceled' | 'late';
export interface StatusFilterOption {
  value: StatusFilterValue;
  label: string;
  count: number;
  color: string;
}
export interface StatusFilterProps {
  options: StatusFilterOption[];
  selected: StatusFilterValue;
  onSelect: (value: StatusFilterValue) => void;
}
