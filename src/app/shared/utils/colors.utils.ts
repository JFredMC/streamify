// src/app/utils/color-utils.ts

export const getTransparentColor = (color: string | undefined, opacity: number): string => {
  if (!color) return 'transparent';

  // Formato hexadecimal largo (#RRGGBB)
  if (color[0] === '#' && color.length === 7) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  // Formato corto (#RGB)
  if (color[0] === '#' && color.length === 4) {
    const r = parseInt(color[1] + color[1], 16);
    const g = parseInt(color[2] + color[2], 16);
    const b = parseInt(color[3] + color[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  return color;
};

export const getUserColor = (name?: string): string => {
  if (!name) return '#cccccc';

  const storedColor = localStorage.getItem(`userColor_${name}`);
  if (storedColor) return storedColor;

  const newColor = generateColorFromName(name);
  localStorage.setItem(`userColor_${name}`, newColor);
  return newColor;
};

// Función interna para generar el color a partir del nombre (no exportada)
const generateColorFromName = (name: string): string => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 40%)`;
};

export const generateInitials = (name?: string): string => {
  if (!name) return '';

  const parts = name.split(' ');
  let initials = parts[0][0];

  if (parts.length > 1) {
    initials += parts[1][0];
  } else if (parts[0].length > 1) {
    initials += parts[0][1];
  }

  return initials.toUpperCase();
};

export const getContrastColor = (hexColor: string): string => {
  // Si el color no está definido, retornar un color por defecto (por ejemplo, negro)
  if (!hexColor) {
    return '#000000';
  }

  // Eliminar el # si está presente
  const hex = hexColor.replace('#', '');

  // Convertir a valores RGB
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // Calcular el brillo (usando la fórmula de percepción de luminosidad)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  // Si el brillo es mayor a 125, usar color oscuro, de lo contrario claro
  return brightness > 125 ? '#000000' : '#ffffff';
};
