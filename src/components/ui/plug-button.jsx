import React from 'react';
import './plug-button.css';

export function PlugButton({
  children,
  href,
  target,
  rel,
  onClick,
  icon,
  className = '',
  style = {},
  ...rest
}) {
  const content = (
    <>
      {icon && (
        <span className="plug-btn__badge" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`plug-btn ${className}`.trim()}
        style={{ colorScheme: 'dark', ...style }}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`plug-btn ${className}`.trim()}
      style={{ colorScheme: 'dark', ...style }}
      {...rest}
    >
      {content}
    </button>
  );
}

export default PlugButton;
