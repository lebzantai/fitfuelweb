import clsx, { type ClassValue } from 'clsx';

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const generateWhatsAppLink = (message: string, phone: string) => {
  const sanitized = phone.replace(/[^\d+]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${sanitized}?text=${encoded}`;
};

export const formatFormMessage = (data: Record<string, string>) => {
  const lines = Object.entries(data).map(([key, value]) => `${key}: ${value || 'N/A'}`);
  return `FitFuel application details%0A${lines.join('%0A')}`;
};
