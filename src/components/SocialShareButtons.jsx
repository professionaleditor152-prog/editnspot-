import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import './SocialShareButtons.css';

export default function SocialShareButtons({
  url = '',
  message = 'Check out EDITNSPOT — Video Editing Portfolio',
  platforms = ['twitter', 'linkedin', 'facebook', 'whatsapp', 'email', 'copylink'],
  iconStyle = 'gold',
  size = 44,
  gap = 10,
  showTooltips = true,
  label = 'Share portfolio',
}) {
  const [copied, setCopied] = useState(false);
  const [activePlatform, setActivePlatform] = useState(null);
  const copyTimeoutRef = useRef(null);
  const tooltipIdBase = useId();

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const resolvedUrl = useMemo(() => {
    if (url) return url;
    if (typeof window !== 'undefined') return window.location.href;
    return 'https://www.naveenvideoeditor.com';
  }, [url]);

  const uniquePlatforms = useMemo(() => Array.from(new Set(platforms)), [platforms]);

  const platformConfig = useMemo(
    () => ({
      twitter: {
        name: 'X / Twitter',
        color: '#000000',
        icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
        action: () => {
          window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(resolvedUrl)}`,
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
      linkedin: {
        name: 'LinkedIn',
        color: '#0077B5',
        icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
        action: () => {
          window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(resolvedUrl)}`,
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
      facebook: {
        name: 'Facebook',
        color: '#1877F2',
        icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
        action: () => {
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(resolvedUrl)}`,
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
      whatsapp: {
        name: 'WhatsApp',
        color: '#25D366',
        icon: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488',
        action: () => {
          window.open(
            `https://wa.me/?text=${encodeURIComponent(`${message} ${resolvedUrl}`)}`,
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
      email: {
        name: 'Email',
        color: '#EA4335',
        icon: 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.91L12 10.09l9.455-6.269h.909c.904 0 1.636.732 1.636 1.636z',
        action: () => {
          window.location.href = `mailto:?subject=${encodeURIComponent(message)}&body=${encodeURIComponent(resolvedUrl)}`;
        },
      },
      copylink: {
        name: 'Copy Link',
        color: '#6B7280',
        icon: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
        action: async () => {
          try {
            if (navigator?.clipboard?.writeText) {
              await navigator.clipboard.writeText(resolvedUrl);
            }
            setCopied(true);
            if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
            copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(true);
          }
        },
      },
    }),
    [resolvedUrl, message]
  );

  const getBtnStyle = (platform) => {
    const cfg = platformConfig[platform];
    if (iconStyle === 'brand') {
      return {
        width: size,
        height: size,
        backgroundColor: cfg.color,
        color: '#ffffff',
        border: '1px solid rgba(255,255,255,0.18)',
      };
    }
    return {
      width: size,
      height: size,
      backgroundColor: 'rgba(255, 255, 255, 0.04)',
      color: '#f5f1e6',
      border: '1px solid rgba(201, 162, 39, 0.3)',
    };
  };

  return (
    <div className="ve-share-wrap">
      {label && <p className="ve-share-label">{label}</p>}
      <div className="ve-share-row" style={{ gap }}>
        {uniquePlatforms.map((platform) => {
          const cfg = platformConfig[platform];
          if (!cfg) return null;
          const isActive = activePlatform === platform;
          const isCopied = platform === 'copylink' && copied;
          const tooltipId = `${tooltipIdBase}-${platform}`;

          return (
            <div key={platform} className="ve-share-item" style={{ width: size, height: size }}>
              <button
                type="button"
                className="ve-share-btn"
                style={getBtnStyle(platform)}
                onClick={cfg.action}
                onMouseEnter={() => setActivePlatform(platform)}
                onMouseLeave={() => setActivePlatform(null)}
                onFocus={() => setActivePlatform(platform)}
                onBlur={() => setActivePlatform(null)}
                aria-label={platform === 'copylink' ? 'Copy portfolio link' : `Share on ${cfg.name}`}
                aria-describedby={showTooltips && (isActive || isCopied) ? tooltipId : undefined}
              >
                <svg
                  width={Math.round(size * 0.44)}
                  height={Math.round(size * 0.44)}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={cfg.icon} />
                </svg>
              </button>

              {showTooltips && (isActive || isCopied) && (
                <div id={tooltipId} role="tooltip" className="ve-share-tooltip">
                  {isCopied ? 'Copied!' : cfg.name}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
