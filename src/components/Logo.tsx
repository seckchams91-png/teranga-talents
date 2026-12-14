import React from 'react';
import brandLogo from '../../assets/brand/teranga-talent-logo.png';
interface LogoProps { onClick?: () => void; className?: string; }
export const Logo: React.FC<LogoProps> = ({onClick, className = ''}) => (
 <button onClick={onClick} className={`official-logo-button ${className}`} aria-label="Accueil Teranga Talents">
  <img src={brandLogo} alt="Teranga Talent — Le futur c’est aujourd’hui" width="1204" height="690" style={{width:110,height:63,objectFit:'contain',borderRadius:6}} />
 </button>
);
