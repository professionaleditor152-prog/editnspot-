import React, { useEffect, useRef, useState } from 'react';
import { renderTestimonialLabelCanvas } from '../lib/labelCanvas';
import { uploadToBucket } from '../lib/testimonialStore';
import {
  captureFrameFromVideo,
  cropImageFileTo3x4,
  getYouTubeThumbUrl,
} from '../lib/video';
import type { Testimonial, TestimonialInput, VideoType } from '../types/testimonial';

interface TestimonialFormProps {
  initial?: Testimonial | null;
  nextSortOrder: number;
  onCancel: () => void;
  onSubmit: (input: TestimonialInput, existingId?: string) => Promise<void>;
  onToast: (type: 'success' | 'error', text: string) => void;
}

export default function TestimonialForm({
  initial,
  nextSortOrder,
  onCancel,
  onSubmit,
  onToast,
}: TestimonialFormProps) {
  const [clientName, setClientName] = useState(initial?.client_name || '');
  const [clientRole, setClientRole] = useState(initial?.client_role || '');
  const [brand, setBrand] = useState(initial?.brand || '');
  const [quote, setQuote] = useState(initial?.quote || '');
  const [year, setYear] = useState<string>(
    initial?.year ? String(initial.year) : String(new Date().getFullYear())
  );
  const [videoType, setVideoType] = useState<VideoType>(initial?.video_type || 'youtube');
  const [videoUrl, setVideoUrl] = useState(initial?.video_url || '');
  const [thumbnailUrl, setThumbnailUrl] = useState(initial?.thumbnail_url || '');
  const [published, setPublished] = useState(initial ? initial.published : true);

  const [videoProgress, setVideoProgress] = useState<number | null>(null);
  const [thumbProgress, setThumbProgress] = useState<number | null>(null);
  const [captureSec, setCaptureSec] = useState<number>(1);
  const [cropSource, setCropSource] = useState<File | string | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropX, setCropX] = useState(0.5);
  const [cropY, setCropY] = useState(0.5);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const labelPreviewRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!labelPreviewRef.current) return;
    renderTestimonialLabelCanvas(
      {
        client_name: clientName || 'Client Name',
        client_role: clientRole || 'Role',
        brand: brand || clientRole || 'Company / Clinic',
        year: Number(year) || new Date().getFullYear(),
      },
      labelPreviewRef.current
    );
  }, [clientName, clientRole, brand, year]);

  const handleVideoUpload = async (file: File | undefined) => {
    if (!file) return;
    if (!/\.(mp4|webm|mov)$/i.test(file.name) && !/^video\/(mp4|webm|quicktime)$/i.test(file.type)) {
      setErrors((e) => ({ ...e, video_url: 'Upload an MP4, WebM, or MOV video file.' }));
      return;
    }
    if (file.size > 200 * 1024 * 1024) {
      setErrors((e) => ({ ...e, video_url: 'Video file must be under 200 MB.' }));
      return;
    }
    setErrors((e) => ({ ...e, video_url: '' }));
    setVideoProgress(5);
    try {
      const url = await uploadToBucket('videos', file, file.name, (pct) => setVideoProgress(pct));
      setVideoUrl(url);
      setVideoType('upload');
      onToast('success', 'Video uploaded.');
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Video upload failed.');
    } finally {
      setVideoProgress(null);
    }
  };

  const handleThumbSelect = async (file: File | undefined) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp)$/i.test(file.type)) {
      setErrors((e) => ({ ...e, thumbnail_url: 'Use PNG, JPG, or WebP.' }));
      return;
    }
    setErrors((e) => ({ ...e, thumbnail_url: '' }));
    setCropSource(file);
    setCropZoom(1);
    setCropX(0.5);
    setCropY(0.5);

    setThumbProgress(10);
    try {
      const cropped = await cropImageFileTo3x4(file, 0.5, 0.5, 1);
      const url = await uploadToBucket('thumbnails', cropped, `thumb-${file.name}.jpg`, (pct) =>
        setThumbProgress(pct)
      );
      setThumbnailUrl(url);
      onToast('success', 'Thumbnail cropped (3:4) & uploaded.');
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Thumbnail upload failed.');
    } finally {
      setThumbProgress(null);
    }
  };

  const handleApplyCrop = async () => {
    const src = cropSource || thumbnailUrl;
    if (!src) return;
    setThumbProgress(15);
    try {
      const cropped = await cropImageFileTo3x4(src, cropX, cropY, cropZoom);
      const url = await uploadToBucket('thumbnails', cropped, 'cropped-thumb.jpg', (pct) =>
        setThumbProgress(pct)
      );
      setThumbnailUrl(url);
      onToast('success', 'Applied 3:4 crop to thumbnail.');
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Could not crop thumbnail.');
    } finally {
      setThumbProgress(null);
    }
  };

  const handleAutoCapture = async () => {
    if (!videoUrl) {
      setErrors((e) => ({ ...e, thumbnail_url: 'Upload or enter a video URL first.' }));
      return;
    }
    setThumbProgress(15);
    try {
      const blob = await captureFrameFromVideo(videoUrl, captureSec);
      const url = await uploadToBucket('thumbnails', blob, `frame-${captureSec}s.jpg`, (pct) =>
        setThumbProgress(pct)
      );
      setThumbnailUrl(url);
      setCropSource(url);
      onToast('success', `Captured 3:4 frame at ${captureSec}s.`);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Auto-capture failed.');
    } finally {
      setThumbProgress(null);
    }
  };

  const handleFetchYouTubeThumb = () => {
    const ytThumb = getYouTubeThumbUrl(videoUrl);
    if (!ytThumb) {
      setErrors((e) => ({ ...e, video_url: 'Enter a valid YouTube URL first.' }));
      return;
    }
    setThumbnailUrl(ytThumb);
    setCropSource(ytThumb);
    setErrors((e) => ({ ...e, thumbnail_url: '' }));
    onToast('success', 'Fetched YouTube thumbnail.');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!clientName.trim()) nextErrors.client_name = 'Client name is required.';
    if (!videoUrl.trim()) nextErrors.video_url = 'Video source URL or upload is required.';
    if (!thumbnailUrl.trim()) nextErrors.thumbnail_url = 'A 3:4 thumbnail image is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      await onSubmit(
        {
          client_name: clientName.trim(),
          client_role: clientRole.trim() || null,
          brand: brand.trim() || null,
          quote: quote.trim() || null,
          video_type: videoType,
          video_url: videoUrl.trim(),
          thumbnail_url: thumbnailUrl.trim(),
          year: year.trim() ? Number(year) : null,
          sort_order: initial ? initial.sort_order : nextSortOrder,
          published,
        },
        initial?.id
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="grid gap-6 rounded-2xl border border-[#F2ECE2]/15 bg-[#2C2933] p-6 lg:grid-cols-[1fr_300px]"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-[#F2ECE2]">
            {initial ? 'Edit Testimonial' : 'Add Testimonial'}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-[#F2ECE2]/20 px-3 py-1.5 font-mono text-xs uppercase text-[#F2ECE2]/80 hover:bg-[#F2ECE2] hover:text-[#231F29]"
          >
            Cancel
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-mono text-xs uppercase text-[#F2ECE2]/70">
              Client Name *
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-lg border border-[#F2ECE2]/20 bg-[#231F29] px-3 py-2 text-sm text-[#F2ECE2]"
              placeholder="Dr. Sabari"
            />
            {errors.client_name && (
              <p className="mt-1 font-mono text-xs text-red-400">{errors.client_name}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block font-mono text-xs uppercase text-[#F2ECE2]/70">
              Client Role
            </label>
            <input
              type="text"
              value={clientRole}
              onChange={(e) => setClientRole(e.target.value)}
              className="w-full rounded-lg border border-[#F2ECE2]/20 bg-[#231F29] px-3 py-2 text-sm text-[#F2ECE2]"
              placeholder="Gynaecologist"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-xs uppercase text-[#F2ECE2]/70">
              Brand / Clinic
            </label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-lg border border-[#F2ECE2]/20 bg-[#231F29] px-3 py-2 text-sm text-[#F2ECE2]"
              placeholder="Signature Clinic"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-xs uppercase text-[#F2ECE2]/70">
              Year
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-lg border border-[#F2ECE2]/20 bg-[#231F29] px-3 py-2 text-sm text-[#F2ECE2]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block font-mono text-xs uppercase text-[#F2ECE2]/70">
            Quote
          </label>
          <textarea
            rows={2}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full rounded-lg border border-[#F2ECE2]/20 bg-[#231F29] px-3 py-2 text-sm text-[#F2ECE2]"
            placeholder="Short quote shown on the testimonial player..."
          />
        </div>

        <div className="rounded-xl border border-[#F2ECE2]/15 bg-[#231F29] p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase text-[#F2ECE2]/70">Video Source:</span>
            {(['upload', 'youtube', 'vimeo', 'url'] as VideoType[]).map((vt) => (
              <button
                key={vt}
                type="button"
                onClick={() => setVideoType(vt)}
                className={`rounded-full px-3 py-1 font-mono text-xs uppercase ${
                  videoType === vt
                    ? 'bg-[#F3B562] text-[#1F1D24] font-medium'
                    : 'bg-[#2C2933] text-[#F2ECE2]/70'
                }`}
              >
                {vt === 'upload'
                  ? 'Upload MP4'
                  : vt === 'youtube'
                    ? 'YouTube Link'
                    : vt === 'vimeo'
                      ? 'Vimeo Link'
                      : 'Direct URL'}
              </button>
            ))}
          </div>

          {videoType === 'upload' && (
            <div>
              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
                onChange={(e) => handleVideoUpload(e.target.files?.[0])}
                className="block w-full text-xs text-[#F2ECE2]/80 file:mr-3 file:rounded-lg file:border-0 file:bg-[#B8893E] file:px-3 file:py-1.5 file:font-mono file:text-xs file:text-[#1F1D24]"
              />
              {videoProgress !== null && (
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#2C2933]">
                  <div
                    className="h-full bg-[#F3B562] transition-all"
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder={
                videoType === 'youtube'
                  ? 'https://www.youtube.com/watch?v=...'
                  : videoType === 'vimeo'
                    ? 'https://vimeo.com/...'
                    : 'Video URL or uploaded file URL'
              }
              className="flex-1 rounded-lg border border-[#F2ECE2]/20 bg-[#2C2933] px-3 py-2 text-sm text-[#F2ECE2]"
            />
            {videoType === 'youtube' && (
              <button
                type="button"
                onClick={handleFetchYouTubeThumb}
                className="rounded-lg border border-[#B8893E] px-3 py-2 font-mono text-xs uppercase text-[#F3B562] hover:bg-[#B8893E] hover:text-[#1F1D24]"
              >
                Fetch YT Thumb
              </button>
            )}
          </div>
          {errors.video_url && (
            <p className="font-mono text-xs text-red-400">{errors.video_url}</p>
          )}
        </div>

        <div className="rounded-xl border border-[#F2ECE2]/15 bg-[#231F29] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase text-[#F2ECE2]/70">
              Thumbnail (3:4 Portrait) *
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                step={0.5}
                value={captureSec}
                onChange={(e) => setCaptureSec(Number(e.target.value))}
                className="w-16 rounded border border-[#F2ECE2]/20 bg-[#2C2933] px-2 py-1 font-mono text-xs text-[#F2ECE2]"
                aria-label="Capture time in seconds"
              />
              <button
                type="button"
                onClick={handleAutoCapture}
                className="rounded-lg border border-[#F2ECE2]/25 px-3 py-1.5 font-mono text-xs uppercase text-[#F2ECE2] hover:bg-[#F2ECE2] hover:text-[#1F1D24]"
              >
                Auto capture frame
              </button>
            </div>
          </div>

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => handleThumbSelect(e.target.files?.[0])}
            className="block w-full text-xs text-[#F2ECE2]/80 file:mr-3 file:rounded-lg file:border-0 file:bg-[#B8893E] file:px-3 file:py-1.5 file:font-mono file:text-xs file:text-[#1F1D24]"
          />

          <input
            type="text"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="Or paste thumbnail URL"
            className="w-full rounded-lg border border-[#F2ECE2]/20 bg-[#2C2933] px-3 py-2 text-sm text-[#F2ECE2]"
          />

          {thumbProgress !== null && (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2C2933]">
              <div
                className="h-full bg-[#F3B562] transition-all"
                style={{ width: `${thumbProgress}%` }}
              />
            </div>
          )}

          {(cropSource || thumbnailUrl) && (
            <div className="grid gap-3 border-t border-[#F2ECE2]/10 pt-3 sm:grid-cols-3">
              <label className="font-mono text-xs text-[#F2ECE2]/70">
                Pan X
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={cropX}
                  onChange={(e) => setCropX(Number(e.target.value))}
                  className="mt-1 block w-full accent-[#F3B562]"
                />
              </label>
              <label className="font-mono text-xs text-[#F2ECE2]/70">
                Pan Y
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={cropY}
                  onChange={(e) => setCropY(Number(e.target.value))}
                  className="mt-1 block w-full accent-[#F3B562]"
                />
              </label>
              <label className="font-mono text-xs text-[#F2ECE2]/70">
                Zoom ({cropZoom.toFixed(1)}x)
                <input
                  type="range"
                  min={1}
                  max={2.4}
                  step={0.1}
                  value={cropZoom}
                  onChange={(e) => setCropZoom(Number(e.target.value))}
                  className="mt-1 block w-full accent-[#F3B562]"
                />
              </label>
              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={handleApplyCrop}
                  className="rounded-lg bg-[#2C2933] px-3 py-1.5 font-mono text-xs uppercase text-[#F3B562] hover:bg-[#F3B562] hover:text-[#1F1D24]"
                >
                  Apply 3:4 Crop
                </button>
              </div>
            </div>
          )}

          {errors.thumbnail_url && (
            <p className="font-mono text-xs text-red-400">{errors.thumbnail_url}</p>
          )}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs uppercase text-[#F2ECE2]">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="h-4 w-4 accent-[#F3B562]"
          />
          <span>Published in Testimonial Hall</span>
        </label>

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#F3B562] px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[#1F1D24] hover:bg-[#F2ECE2] disabled:opacity-50"
          >
            {saving ? 'Saving…' : initial ? 'Save Testimonial' : 'Create Testimonial'}
          </button>
        </div>
      </div>

      {/* Live 3D Wall Frame + Label Preview */}
      <div className="rounded-xl border border-[#F2ECE2]/15 bg-[#26232C] p-4">
        <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#F2ECE2]/60">
          3D Wall Frame Preview
        </p>
        <div
          className="relative mx-auto w-52 p-2.5 shadow-2xl"
          style={{
            background: '#B8893E',
            boxShadow: '0 -18px 42px -10px rgba(255, 196, 120, 0.35), 0 18px 34px rgba(0,0,0,0.65)',
          }}
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1B1821]">
            {thumbnailUrl ? (
              <img
                src={thumbnailUrl}
                alt="3:4 frame preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#F2ECE2]/40">
                3:4 PORTRAIT
              </div>
            )}
            <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F2ECE2] text-[#1F1D24]">
              ▶
            </span>
          </div>
        </div>
        <canvas
          ref={labelPreviewRef}
          className="mx-auto mt-3 block w-48"
          aria-label="Live wall label preview"
        />
      </div>
    </form>
  );
}
