import type { Testimonial } from '../types/testimonial';

function makePortraitPlaceholder(
  initials: string,
  title: string,
  subtitle: string,
  accentA: string,
  accentB: string
): string {
  const safeInit = initials.replace(/[<>&]/g, '');
  const safeTitle = title.replace(/[<>&]/g, '');
  const safeSub = subtitle.replace(/[<>&]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${accentA}"/>
        <stop offset="55%" stop-color="#231F29"/>
        <stop offset="100%" stop-color="${accentB}"/>
      </linearGradient>
      <radialGradient id="halo" cx="50%" cy="32%" r="55%">
        <stop offset="0%" stop-color="rgba(243,181,98,0.42)"/>
        <stop offset="65%" stop-color="rgba(184,137,62,0.08)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
      </radialGradient>
    </defs>
    <rect width="600" height="800" fill="url(#bg)"/>
    <rect width="600" height="800" fill="url(#halo)"/>
    <rect x="28" y="28" width="544" height="744" fill="none" stroke="rgba(184,137,62,0.35)" stroke-width="2"/>
    <circle cx="300" cy="310" r="118" fill="rgba(35,31,41,0.75)" stroke="#B8893E" stroke-width="3"/>
    <text x="300" y="334" text-anchor="middle" fill="#F2ECE2" font-family="Georgia, serif" font-size="84" font-weight="600">${safeInit}</text>
    <text x="300" y="530" text-anchor="middle" fill="#F2ECE2" font-family="Georgia, serif" font-size="38" font-weight="500">${safeTitle}</text>
    <text x="300" y="582" text-anchor="middle" fill="rgba(242,236,226,0.72)" font-family="Georgia, serif" font-style="italic" font-size="26">${safeSub}</text>
    <text x="300" y="710" text-anchor="middle" fill="rgba(243,181,98,0.8)" font-family="monospace" font-size="18" letter-spacing="4">EDITNSPOT</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: 'seed-1',
    client_name: 'Super Traffic',
    client_role: 'Agency Partner',
    brand: 'Super Traffic',
    quote:
      'Naveen enoda videos-ai pudhusa oru level ku kondu poittaaru. Editing quality super, viewers response romba nalla iruku!',
    video_type: 'youtube',
    video_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    thumbnail_url: makePortraitPlaceholder('ST', 'Super Traffic', 'Agency Partner', '#362D3B', '#18151D'),
    year: 2025,
    sort_order: 0,
    published: true,
    created_at: '2025-01-15T10:00:00.000Z',
  },
  {
    id: 'seed-2',
    client_name: 'Dr. Sabari',
    client_role: 'Gynaecologist',
    brand: 'Signature Clinic',
    quote:
      'Every patient-education reel hits the exact tone we wanted—clear, warm, and crisp pacing in the first three seconds.',
    video_type: 'youtube',
    video_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    thumbnail_url: makePortraitPlaceholder('DS', 'Dr. Sabari', 'Gynaecologist', '#2F2B3D', '#191620'),
    year: 2025,
    sort_order: 1,
    published: true,
    created_at: '2025-02-10T10:00:00.000Z',
  },
  {
    id: 'seed-3',
    client_name: 'Surya Hospital',
    client_role: 'Medical Marketing',
    brand: 'Surya & Pluro Hospitals',
    quote:
      'Delivering 16 reels a month on schedule without dropping colour or sound quality transformed our local reach.',
    video_type: 'youtube',
    video_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    thumbnail_url: makePortraitPlaceholder('SH', 'Surya Hospital', 'Medical Reels', '#29313B', '#16171F'),
    year: 2025,
    sort_order: 2,
    published: true,
    created_at: '2025-03-04T10:00:00.000Z',
  },
  {
    id: 'seed-4',
    client_name: 'Fasa Products',
    client_role: 'Founder',
    brand: 'Fasa Products (Sri Lanka)',
    quote:
      'Our 10 monthly product reels look sharper and hold attention far better than any agency edit we tried before.',
    video_type: 'youtube',
    video_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    thumbnail_url: makePortraitPlaceholder('FP', 'Fasa Products', 'Retail & Brands', '#2B3429', '#171A17'),
    year: 2024,
    sort_order: 3,
    published: true,
    created_at: '2024-11-18T10:00:00.000Z',
  },
  {
    id: 'seed-5',
    client_name: 'Chord Music Academy',
    client_role: 'Director',
    brand: 'Chord Music Academy',
    quote:
      'The documentary-style 4K edit captured the soul of our recital and drove record inquiries the week it launched.',
    video_type: 'youtube',
    video_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    thumbnail_url: makePortraitPlaceholder('CM', 'Chord Academy', '4K Documentary', '#392A28', '#19151B'),
    year: 2024,
    sort_order: 4,
    published: true,
    created_at: '2024-09-22T10:00:00.000Z',
  },
];
