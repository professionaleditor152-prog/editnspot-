import type { FlyerRect, Testimonial } from '../types/testimonial';

interface ListViewProps {
  testimonials: Testimonial[];
  onSelect: (testimonial: Testimonial, flyerRect: FlyerRect | null) => void;
}

export default function ListView({ testimonials, onSelect }: ListViewProps) {
  return (
    <div className="ne-list-overlay" role="region" aria-label="All client testimonials">
      <div className="ne-list-header">
        <div>
          <p className="ne-kicker" style={{ marginBottom: 6 }}>
            WHAT OUR CLIENTS SAY
          </p>
          <h2 className="ne-list-title">All Testimonials</h2>
        </div>
        <span className="ne-player-meta">{testimonials.length} STORIES</span>
      </div>

      <div className="ne-list-grid">
        {testimonials.map((item) => (
          <button
            key={item.id}
            type="button"
            className="ne-card-btn"
            onClick={(e) => {
              const imgEl = e.currentTarget.querySelector('img');
              const rect = imgEl ? imgEl.getBoundingClientRect() : null;
              onSelect(
                item,
                rect
                  ? {
                      left: rect.left,
                      top: rect.top,
                      width: rect.width,
                      height: rect.height,
                    }
                  : null
              );
            }}
            aria-label={`Watch testimonial from ${item.client_name}`}
          >
            <div className="ne-card-mat">
              <img src={item.thumbnail_url} alt={item.client_name} loading="lazy" />
              <span className="ne-card-play" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7,4 20,12 7,20" />
                </svg>
              </span>
            </div>
            <h3 className="ne-card-name">{item.client_name}</h3>
            <p className="ne-card-brand">{item.brand || item.client_role || 'Brand Partner'}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
