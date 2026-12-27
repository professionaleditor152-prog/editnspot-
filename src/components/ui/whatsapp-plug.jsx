import React from 'react';
import { PlugButton } from './plug-button';

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm5.7 14c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.4-5.1-4.6-.2-.2-1.2-1.6-1.2-3.1s.7-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.5.8 1.9.8 2.1.1.2.1.4 0 .6-.1.2-.2.3-.3.5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.2.5.1.7-.1.2-.2.8-.9 1-1.3.2-.3.4-.3.7-.2.3.1 1.8.8 2.1 1 .3.2.5.2.6.4.1.2.1.9-.1 1.5Z" />
    </svg>
  );
}

export function WhatsAppPlug({
  whatsapp = '919363931694',
  whatsappText = 'Hi Naveen, I saw your portfolio and want a quote.',
  label = 'Chat on WhatsApp',
  className = '',
}) {
  const digits = String(whatsapp || '919363931694').replace(/[^\d]/g, '');
  const message = encodeURIComponent(
    whatsappText || 'Hi Naveen, I saw your portfolio and want a quote.'
  );
  const href = `https://wa.me/${digits}?text=${message}`;

  return (
    <PlugButton
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      icon={<WhatsAppIcon size={16} />}
      className={className}
      style={{ colorScheme: 'dark' }}
    >
      {label}
    </PlugButton>
  );
}

export default WhatsAppPlug;
