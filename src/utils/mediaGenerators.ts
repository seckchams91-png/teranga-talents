export const COLOR_PRIMARY = '#005B32';
export const COLOR_DARK_1 = '#004020';
export const COLOR_DARK_2 = '#002D1B';
export const COLOR_DEEP_DARK = '#001510';
export const COLOR_ACCENT = '#59C749';
export const COLOR_LIGHT = '#72D764';
export const COLOR_MANTIS = '#59C749';
export const COLOR_MILKY = '#FFFDF1';
export const COLOR_YELLOW = '#FECB00';
export const COLOR_WHITE = '#FFFDF1';
export const COLOR_RED = '#E31B23';
export const COLOR_SURFACE_1 = '#071A11';
export const COLOR_SURFACE_2 = '#092418';
export const BORDER_SUBTLE = 'rgba(255,253,241,0.12)';
export const BORDER_YELLOW_SUBTLE = 'rgba(254,203,0,0.35)';

export const createAvatarSvg = (initials: string, accentColor: string): string => {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect width="400" height="500" fill="#005228"/><rect width="400" height="500" fill="url(#g)"/><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${accentColor}" stop-opacity="0.16"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></linearGradient></defs><text x="200" y="280" font-family="Arial" font-size="88" font-weight="900" fill="rgba(255,253,241,0.09)" text-anchor="middle">${initials}</text></svg>`
  )}`;
};

export const createHeroBackgroundSvg = (): string => {
  return `data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221400%22%20height%3D%22900%22%20viewBox%3D%220%200%201400%20900%22%3E%3Crect%20width%3D%221400%22%20height%3D%22900%22%20fill%3D%22%23080c08%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22rg%22%20cx%3D%2260%25%22%20cy%3D%2240%25%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%2359C749%22%20stop-opacity%3D%220.18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23080c08%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221400%22%20height%3D%22900%22%20fill%3D%22url(%23rg)%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22450%22%20x2%3D%221400%22%20y2%3D%22450%22%20stroke%3D%22rgba(89%2C199%2C73%2C0.08)%22%20stroke-width%3D%221%22%2F%3E%3Cline%20x1%3D%22700%22%20y1%3D%220%22%20x2%3D%22700%22%20y2%3D%22900%22%20stroke%3D%22rgba(89%2C199%2C73%2C0.08)%22%20stroke-width%3D%221%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22900%22%20x2%3D%22700%22%20y2%3D%220%22%20stroke%3D%22rgba(89%2C199%2C73%2C0.05)%22%20stroke-width%3D%221%22%2F%3E%3Cline%20x1%3D%221400%22%20y1%3D%22900%22%20x2%3D%22700%22%20y2%3D%220%22%20stroke%3D%22rgba(255%2C253%2C241%2C0.05)%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%22680%22%20cy%3D%22420%22%20r%3D%22240%22%20fill%3D%22none%22%20stroke%3D%22rgba(89%2C199%2C73%2C0.08)%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%22680%22%20cy%3D%22420%22%20r%3D%22160%22%20fill%3D%22none%22%20stroke%3D%22rgba(89%2C199%2C73%2C0.05)%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E`;
};

export const createVideoThumbSvg = (accentColor: string, clubLabel: string, duration: string): string => {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380"><rect width="600" height="380" fill="#111"/><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${accentColor}" stop-opacity="0.2"/><stop offset="1" stop-color="#000" stop-opacity="0.7"/></linearGradient></defs><rect width="600" height="380" fill="url(#tg)"/><circle cx="300" cy="175" r="36" fill="rgba(255,253,241,0.14)"/><polygon points="292,158 292,192 324,175" fill="#FFFDF1"/><rect x="540" y="338" width="50" height="20" rx="4" fill="rgba(0,0,0,0.7)"/><text x="565" y="352" font-family="Arial" font-size="11" fill="#FFFDF1" text-anchor="middle">${duration}</text><text x="300" y="240" font-family="Arial" font-size="13" fill="rgba(255,253,241,0.4)" text-anchor="middle">${clubLabel}</text></svg>`
  )}`;
};

export const createOpportunityThumbSvg = (accentColor: string, title: string): string => {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><rect width="600" height="360" fill="#0e0e0e"/><defs><linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${accentColor}" stop-opacity="0.25"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect width="600" height="360" fill="url(#og)"/><text x="300" y="200" font-family="Arial" font-size="48" font-weight="900" fill="rgba(255,253,241,0.06)" text-anchor="middle">${title}</text></svg>`
  )}`;
};

export const createOrgLogoSvg = (name: string, bg: string = '#004020'): string => {
  const letters = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="${bg}"/><circle cx="60" cy="60" r="48" fill="none" stroke="#59C749" stroke-width="2" stroke-opacity="0.45"/><text x="60" y="68" font-family="Oswald, sans-serif" font-size="34" font-weight="800" fill="#59C749" text-anchor="middle" dominant-baseline="middle">${letters}</text></svg>`
  )}`;
};

export const createFacilitySvg = (title: string, subtitle: string): string => {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><rect width="600" height="360" fill="#071A11"/><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#004020" stop-opacity="0.4"/><stop offset="1" stop-color="#001510" stop-opacity="0.9"/></linearGradient></defs><rect width="600" height="360" fill="url(#fg)"/><rect x="40" y="40" width="520" height="280" fill="none" stroke="rgba(255,253,241,0.08)" stroke-width="1"/><circle cx="300" cy="180" r="45" fill="none" stroke="rgba(89,199,73,0.3)" stroke-width="2"/><text x="300" y="170" font-family="Oswald, sans-serif" font-size="22" font-weight="700" fill="#FFFDF1" text-anchor="middle">${title}</text><text x="300" y="200" font-family="Outfit, sans-serif" font-size="13" fill="rgba(255,253,241,0.5)" text-anchor="middle">${subtitle}</text></svg>`
  )}`;
};

