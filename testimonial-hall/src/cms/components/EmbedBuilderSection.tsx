import { useMemo, useState } from 'react';
import type { AspectRatio, CmsSnapshot } from '../types';
import VideoPlayer from '../VideoPlayer';
import { buildWistiaEmbedSnippet } from '../wistiaLoader';

interface Props {
  snapshot: CmsSnapshot;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

export default function EmbedBuilderSection({ snapshot, showToast }: Props) {
  const [selectedVideoId, setSelectedVideoId] = useState(snapshot.videos[0]?.id || '');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [autoplay, setAutoplay] = useState(false);
  const [playerColor, setPlayerColor] = useState(snapshot.site_settings.global_player_config.playerColor || '#E8C547');
  const [tab, setTab] = useState<'html' | 'react' | 'popover' | 'share'>('html');

  const video = useMemo(
    () => snapshot.videos.find((v) => v.id === selectedVideoId) || snapshot.videos[0] || null,
    [snapshot.videos, selectedVideoId]
  );

  const hashedId = video?.wistia_hashed_id || 'MEDIA_HASHED_ID';

  const snippet = useMemo(() => {
    if (tab === 'html') {
      return buildWistiaEmbedSnippet(hashedId, { aspectRatio, playerColor, autoplay });
    }
    if (tab === 'react') {
      return `import VideoPlayer from '@cms/VideoPlayer';\n\n<VideoPlayer\n  videoId="${video?.id || hashedId}"\n  config={{ aspectRatio: '${aspectRatio}', playerColor: '${playerColor}', autoplay: ${autoplay}, muted: true }}\n/>`;
    }
    if (tab === 'popover') {
      return `<script src="https://fast.wistia.com/player.js" async></script>\n<wistia-player media-id="${hashedId}" popover="true" aspect="${aspectRatio === '9:16' ? '0.5625' : '1.7777'}" player-color="${playerColor}"></wistia-player>`;
    }
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.naveenvideoeditor.com';
    return `${origin}/#watch=${encodeURIComponent(hashedId)}`;
  }, [tab, hashedId, video?.id, aspectRatio, playerColor, autoplay]);

  return (
    <div className="cms-grid-2">
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Embed Code Builder</h3>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            onClick={() => {
              navigator.clipboard?.writeText(snippet);
              showToast('success', 'Snippet copied to clipboard.');
            }}
          >
            Copy Snippet
          </button>
        </div>

        <div className="cms-field">
          <label className="cms-label">Select Video</label>
          <select className="cms-select" value={video?.id || ''} onChange={(e) => setSelectedVideoId(e.target.value)}>
            {snapshot.videos.map((v) => (
              <option key={v.id} value={v.id}>
                {v.title} ({v.wistia_hashed_id})
              </option>
            ))}
          </select>
        </div>

        <div className="cms-grid-2">
          <div className="cms-field">
            <label className="cms-label">Aspect Ratio</label>
            <select className="cms-select" value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}>
              <option value="16:9">16:9</option>
              <option value="9:16">9:16</option>
              <option value="3:4">3:4</option>
              <option value="1:1">1:1</option>
            </select>
          </div>
          <div className="cms-field">
            <label className="cms-label">Accent Color</label>
            <input className="cms-input" value={playerColor} onChange={(e) => setPlayerColor(e.target.value)} />
          </div>
        </div>

        <label className="cms-row" style={{ marginBottom: '14px', cursor: 'pointer' }}>
          <span style={{ fontSize: '12px' }}>Muted Autoplay</span>
          <input type="checkbox" checked={autoplay} onChange={(e) => setAutoplay(e.target.checked)} />
        </label>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {(
            [
              ['html', 'HTML Embed'],
              ['react', 'React <VideoPlayer />'],
              ['popover', 'Popover / Lightbox'],
              ['share', 'Share Link'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`cms-btn cms-btn-sm ${tab === id ? 'cms-btn-primary' : ''}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <pre className="cms-code">{snippet}</pre>
      </div>

      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Unified &lt;VideoPlayer /&gt; Preview</h3>
        </div>
        <div style={{ maxWidth: aspectRatio === '9:16' || aspectRatio === '3:4' ? '320px' : '100%', margin: '0 auto' }}>
          <VideoPlayer video={video} config={{ aspectRatio, playerColor, autoplay, muted: true }} lazy={false} />
        </div>
      </div>
    </div>
  );
}
