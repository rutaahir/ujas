import React from 'react';
import kravourLogo from '../assets/images/logos/kravour-logo.png';
import heartyMartLogo from '../assets/images/logos/hearty-mart-logo.png';
import ramdevLogo from '../assets/images/logos/ramdev-logo.png';
import shareatLogo from '../assets/images/logos/shareat-logo.png';
import robleLogo from '../assets/images/logos/roble-logo.png';

interface CustomerLogoProps {
  id: string;
  logoUrl?: string;
  name?: string;
  className?: string;
}

/**
 * Original brand logos for UJAS / Araxxa Foods' key retail and B2B customers:
 * Kravour, Hearty Mart, Ramdev, SharEat, and Roble (or dynamic uploaded logoUrl).
 */
export const CustomerLogo: React.FC<CustomerLogoProps> = ({ id, logoUrl, name, className = '' }) => {
  if (logoUrl) {
    return (
      <div className={`w-full h-20 flex items-center justify-center p-1 ${className}`}>
        <img src={logoUrl} alt={name || id} className="max-h-full max-w-full object-contain" />
      </div>
    );
  }
  switch (id) {
    case 'kravour':
      return (
        <div className={`w-full h-20 flex items-center justify-center p-1 ${className}`}>
          <img
            src={kravourLogo}
            alt="Kravour logo"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );

    case 'hearty-mart':
      return (
        <div className={`w-full h-20 flex items-center justify-center p-1 ${className}`}>
          <img
            src={heartyMartLogo}
            alt="Hearty Mart — Faith | Hope | Development logo"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );

    case 'ramdev':
      return (
        <div className={`w-full h-20 flex items-center justify-center p-1 ${className}`}>
          <img
            src={ramdevLogo}
            alt="Ramdev Since 1965 logo"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );

    case 'shareat':
      return (
        <div className={`w-full h-20 flex items-center justify-center p-1 ${className}`}>
          <img
            src={shareatLogo}
            alt="SharEat — eat · love · enjoy! logo"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );

    case 'roble':
      return (
        <div className={`w-full h-20 flex items-center justify-center p-1 ${className}`}>
          <img
            src={robleLogo}
            alt="ROBLE — Love at first bite. logo"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );

    default:
      return null;
  }
};
