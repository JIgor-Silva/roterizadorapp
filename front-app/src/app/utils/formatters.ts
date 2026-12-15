export const formatCurrency = (value: string | number | null | undefined): string => {
  const num = Number.isFinite(Number(value)) ? Number(value) : 0;
  return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export const formatDistance = (meters: number | null | undefined): string | null => {
  if (typeof meters !== 'number' || !Number.isFinite(meters) || meters <= 0) return null;
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  } else {
    return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
  }
};

export const getInitials = (nameOrEmail: string | null | undefined): string => {
  const toParts = (nameOrEmail: string): string[] => nameOrEmail.split('@')[0].split(/[._\-\s]+/).filter(Boolean);
  if (nameOrEmail === null || nameOrEmail === undefined || nameOrEmail.trim() === '') return '?';
  const parts = toParts(nameOrEmail);
  return parts.slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('');
};

export const getDisplayName = (nameOrEmail: string | null | undefined): string => {
  const toParts = (nameOrEmail: string): string[] => nameOrEmail.split('@')[0].split(/[._\-\s]+/).filter(Boolean);
  if (nameOrEmail === null || nameOrEmail === undefined || nameOrEmail.trim() === '') return 'Usuário';
  const parts = toParts(nameOrEmail);
  return parts.length > 0 ? parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') : 'Usuário';
};

export const formatToday = (): string => {
  const today = new Date();
  const text = today.toLocaleDateString('pt-BR', { 
    weekday: 'long', 
    day: '2-digit', 
    month: 'long' 
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
};
