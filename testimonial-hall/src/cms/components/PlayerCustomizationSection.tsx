import { useEffect, useRef, useState } from 'react';
import { saveGlobalPlayerConfig, updateWistiaVideoMeta } from '../cmsStore';
import { DEFAULT_PLAYER_CONFIG } from '../defaults';
import type { AspectRatio, CmsSnapshot, EndBehavior, PlayerConfig } from '../types';
import VideoPlayer from '../VideoPlayer';

interface Props {
  snapshot: CmsSnapshot;
  actorEmail: string;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

const SWATCHES = ['#E8C547', '#F3B562', '#F2ECE2', '#60A5FA', '#34D399', '#F472B6'];

export default function PlayerCustomizationSection({ snapshot, actorEmail, showToast }: Props) {
  const [targetId, setTargetId] = useState<'global' | string>('global');
  const [cfg, setCfg] = useState<PlayerConfig>(() => ({
    ...DEFAULT_PLAYER_CONFIG,
    ...(snapshot.site_settings.global_player_config || {}),
  }));
  const [saving, setSaving] = useState(false);
  const lastTargetRef = useRef<string | null>(null);

  useEffect(() => {
    if (lastTargetRef.current === targetId) return;
    lastTargetRef.current = targetId;

    if (targetId === 'global') {
      setCfg({
        ...DEFAULT_PLAYER_CONFIG,
        ...(snapshot.site_settings.global_player_config || {}),
      });
    } else {
      const vid = snapshot.videos.find((v) => v.id === targetId);
      setCfg({
        ...DEFAULT_PLAYER_CONFIG,
        ...(snapshot.site_settings.global_player_config || {}),
        ...(vid?.player_config || {}),
      });
    }
  }, [targetId, snapshot]);

  const previewVideo =
    targetId === 'global'
      ? snapshot.videos[0] || null
      : snapshot.videos.find((v) => v.id === targetId) || snapshot.videos[0] || null;

  const handleSave = async () => {
    setSaving(true);
    try {
      const sanitized: PlayerConfig = {
        ...cfg,
        muted: Boolean(cfg.autoplay),
      };
      if (targetId === 'global') {
        await saveGlobalPlayerConfig(sanitized, actorEmail);
        showToast('success', 'Global player defaults saved.');
      } else {
        await updateWistiaVideoMeta(targetId, { player_config: sanitized }, actorEmail);
        showToast('success', 'Video player preset saved.');
      }
    } catch (err: any) {
      showToast('error', err?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="cms-grid-2">
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Player Controls &amp; Styling</h3>
          <button type="button" className="cms-btn cms-btn-primary" disabled={saving} onClick={handleSave}>
            {saving ? 'Saving…' : 'Save Player Config'}
          </button>
        </div>

        <div className="cms-field">
          <label className="cms-label" htmlFor="player-target-select">Customize Target</label>
          <select
            id="player-target-select"
            className="cms-select"
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
          >
            <option value="global">Global Site Default (All Players)</option>
            {snapshot.videos.map((v) => (
              <option key={v.id} value={v.id}>
                Video Override: {v.title}
              </option>
            ))}
          </select>
        </div>

        <div className="cms-grid-2">
          <div className="cms-field">
            <label className="cms-label" htmlFor="player-aspect-select">Aspect Ratio</label>
            <select
              id="player-aspect-select"
              className="cms-select"
              value={cfg.aspectRatio}
              onChange={(e) => setCfg({ ...cfg, aspectRatio: e.target.value as AspectRatio })}
            >
              <option value="16:9">16:9 (Widescreen)</option>
              <option value="9:16">9:16 (Vertical Reels)</option>
              <option value="3:4">3:4 (Portrait Hall)</option>
              <option value="1:1">1:1 (Square)</option>
            </select>
          </div>

          <div className="cms-field">
            <label className="cms-label" htmlFor="player-end-select">End Behaviour</label>
            <select
              id="player-end-select"
              className="cms-select"
              value={cfg.endBehavior}
              onChange={(e) => setCfg({ ...cfg, endBehavior: e.target.value as EndBehavior })}
            >
              <option value="stop">Stop on last frame</option>
              <option value="loop">Loop continuously</option>
              <option value="thumbnail">Reset to thumbnail</option>
            </select>
          </div>
        </div>

        <div className="cms-field">
          <label className="cms-label" htmlFor="player-color-input">Player Accent Color</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              id="player-color-input"
              type="color"
              value={cfg.playerColor}
              onChange={(e) => setCfg({ ...cfg, playerColor: e.target.value })}
              style={{ width: '44px', height: '34px', padding: 0, border: 'none', background: 'transparent' }}
            />
            <input
              className="cms-input"
              value={cfg.playerColor}
              onChange={(e) => setCfg({ ...cfg, playerColor: e.target.value })}
              style={{ maxWidth: '120px' }}
            />
            {SWATCHES.map((s) => (
              <button
                key={s}
                type="button"
                aria-label={`Color ${s}`}
                onClick={() => setCfg({ ...cfg, playerColor: s })}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '999px',
                  border: cfg.playerColor === s ? '2px solid #fff' : '1px solid rgba(255,255,255,0.2)',
                  background: s,
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        <div className="cms-grid-2">
          <div className="cms-field">
            <label className="cms-label">Rounded Corners ({cfg.borderRadius}px)</label>
            <input
              type="range"
              min={0}
              max={32}
              value={cfg.borderRadius}
              onChange={(e) => setCfg({ ...cfg, borderRadius: Number(e.target.value) })}
            />
          </div>
          <div className="cms-field">
            <label className="cms-label">Border Width ({cfg.borderWidth}px)</label>
            <input
              type="range"
              min={0}
              max={6}
              value={cfg.borderWidth}
              onChange={(e) => setCfg({ ...cfg, borderWidth: Number(e.target.value) })}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: '8px', marginTop: '8px' }}>
          {(
            [
              ['autoplay', 'Autoplay (Muted)'],
              ['loop', 'Loop Video'],
              ['controlsVisible', 'Show Controls'],
              ['bigPlayButton', 'Big Play Button'],
              ['playbar', 'Playbar Scrubber'],
              ['volumeControl', 'Volume Control'],
              ['fullscreenControl', 'Fullscreen Button'],
              ['playbackRateControl', 'Playback Speed'],
              ['captionsDefault', 'Captions Default'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="cms-row" style={{ padding: '8px 10px', cursor: 'pointer' }}>
              <span style={{ fontSize: '12px' }}>{label}</span>
              <input
                type="checkbox"
                checked={Boolean(cfg[key])}
                onChange={(e) => setCfg({ ...cfg, [key]: e.target.checked })}
              />
            </label>
          ))}
        </div>
      </div>

      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Live Player Preview</h3>
          <span className="cms-pill">{cfg.aspectRatio} · {cfg.playerColor}</span>
        </div>
        <div style={{ maxWidth: cfg.aspectRatio === '9:16' || cfg.aspectRatio === '3:4' ? '320px' : '100%', margin: '0 auto' }}>
          <VideoPlayer video={previewVideo} config={cfg} lazy={false} />
        </div>
        <div style={{ marginTop: '14px' }}>
          <div className="cms-label" style={{ marginBottom: '6px' }}>Saved Player JSON</div>
          <pre className="cms-code">{JSON.stringify(cfg, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
