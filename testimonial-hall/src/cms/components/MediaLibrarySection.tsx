import React, { useMemo, useRef, useState } from 'react';
import {
  checkVideoUsage,
  createWistiaProject,
  deleteImageAsset,
  deleteVideoFromCms,
  importExistingWistiaVideo,
  pollVideoStatus,
  searchWistiaRemoteMedia,
  updateWistiaVideoMeta,
  uploadVideoToWistia,
  uploadWebPImage,
  validateVideoFile,
} from '../cmsStore';
import { extractVideoFrame } from '../imageUtils';
import type { CmsSnapshot, VideoRecord, VideoReference } from '../types';
import VideoPlayer from '../VideoPlayer';
import { buildWistiaEmbedSnippet } from '../wistiaLoader';

interface UploadTask {
  localId: string;
  file?: File;
  importUrl?: string;
  name: string;
  projectId: string;
  progress: number;
  state: 'uploading' | 'queued' | 'processing' | 'ready' | 'failed' | 'cancelled';
  error?: string;
  videoId?: string;
  controller?: AbortController;
}

interface Props {
  snapshot: CmsSnapshot;
  actorEmail: string;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

export default function MediaLibrarySection({ snapshot, actorEmail, showToast }: Props) {
  const [subTab, setSubTab] = useState<'videos' | 'images'>('videos');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [filterProject, setFilterProject] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkTagInput, setBulkTagInput] = useState('');

  const [uploadProjectId, setUploadProjectId] = useState(snapshot.projects[0]?.id || '');
  const [newFolderName, setNewFolderName] = useState('');
  const [urlImportValue, setUrlImportValue] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [tasks, setTasks] = useState<UploadTask[]>([]);

  const [showImportModal, setShowImportModal] = useState(false);
  const [remoteQuery, setRemoteQuery] = useState('');
  const [remoteResults, setRemoteResults] = useState<any[]>([]);
  const [remoteLoading, setRemoteLoading] = useState(false);

  const [editingVideo, setEditingVideo] = useState<VideoRecord | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editTags, setEditTags] = useState('');
  const [frameSeek, setFrameSeek] = useState(1);

  const [confirmDeleteState, setConfirmDeleteState] = useState<{
    video: VideoRecord;
    references: VideoReference[];
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return snapshot.videos.filter((v) => {
      if (filterProject !== 'all' && v.project_id !== filterProject) return false;
      if (filterStatus !== 'all' && v.status !== filterStatus) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.wistia_hashed_id.toLowerCase().includes(q) ||
        v.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [snapshot.videos, search, filterProject, filterStatus]);

  const startSingleUpload = async (taskSpec: Omit<UploadTask, 'progress' | 'state'>) => {
    const controller = new AbortController();
    setTasks((prev) => [
      { ...taskSpec, progress: 0, state: 'uploading', controller },
      ...prev.filter((t) => t.localId !== taskSpec.localId),
    ]);

    try {
      const video = await uploadVideoToWistia(
        {
          file: taskSpec.file,
          importUrl: taskSpec.importUrl,
          name: taskSpec.name,
          projectId: taskSpec.projectId,
        },
        (pct) => {
          setTasks((prev) => prev.map((t) => (t.localId === taskSpec.localId ? { ...t, progress: pct } : t)));
        },
        controller.signal,
        actorEmail
      );

      setTasks((prev) =>
        prev.map((t) =>
          t.localId === taskSpec.localId
            ? { ...t, progress: 100, state: video.status, videoId: video.id }
            : t
        )
      );

      if (video.status !== 'ready') {
        for (let attempt = 0; attempt < 6; attempt++) {
          const updated = await pollVideoStatus(video.id, (next) => {
            setTasks((prev) =>
              prev.map((t) => (t.localId === taskSpec.localId ? { ...t, state: next.status } : t))
            );
          });
          if (!updated || updated.status === 'ready' || updated.status === 'failed') break;
        }
      }
      showToast('success', `"${video.title}" ready in Media Library.`);
    } catch (err: any) {
      const aborted = err?.name === 'AbortError';
      setTasks((prev) =>
        prev.map((t) =>
          t.localId === taskSpec.localId
            ? {
                ...t,
                state: aborted ? 'cancelled' : 'failed',
                error: aborted ? 'Cancelled' : err?.message || 'Upload failed',
              }
            : t
        )
      );
      if (!aborted) {
        showToast('error', err?.message || 'Upload failed.');
      }
    }
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || !files.length) return;
    Array.from(files).forEach((file) => {
      const err = validateVideoFile(file);
      const localId = `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      if (err) {
        setTasks((prev) => [
          {
            localId,
            file,
            name: file.name,
            projectId: uploadProjectId,
            progress: 0,
            state: 'failed',
            error: err,
          },
          ...prev,
        ]);
        showToast('error', `${file.name}: ${err}`);
        return;
      }
      void startSingleUpload({
        localId,
        file,
        name: file.name.replace(/\.[^.]+$/, ''),
        projectId: uploadProjectId,
      });
    });
  };

  const handleUrlUpload = () => {
    if (!/^https?:\/\//i.test(urlImportValue.trim())) {
      showToast('error', 'Enter a valid http(s) video URL.');
      return;
    }
    const localId = `up-${Date.now()}`;
    void startSingleUpload({
      localId,
      importUrl: urlImportValue.trim(),
      name: 'URL Video Import',
      projectId: uploadProjectId,
    });
    setUrlImportValue('');
  };

  const handleOpenImportModal = async () => {
    setShowImportModal(true);
    setRemoteLoading(true);
    try {
      const res = await searchWistiaRemoteMedia(remoteQuery, 1, '');
      setRemoteResults(res.items || []);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to query Wistia.');
    } finally {
      setRemoteLoading(false);
    }
  };

  const handleRemoteSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setRemoteLoading(true);
    try {
      const res = await searchWistiaRemoteMedia(remoteQuery, 1, '');
      setRemoteResults(res.items || []);
    } catch (err: any) {
      showToast('error', err?.message || 'Search failed.');
    } finally {
      setRemoteLoading(false);
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    try {
      const proj = await createWistiaProject(newFolderName.trim(), actorEmail);
      setUploadProjectId(proj.id);
      setNewFolderName('');
      showToast('success', `Wistia folder "${proj.name}" created.`);
    } catch (err: any) {
      showToast('error', err?.message || 'Could not create folder.');
    }
  };

  const openVideoEditor = (v: VideoRecord) => {
    setEditingVideo(v);
    setEditTitle(v.title);
    setEditDesc(v.description || '');
    setEditTags((v.tags || []).join(', '));
  };

  const saveVideoEdits = async () => {
    if (!editingVideo) return;
    try {
      const tags = editTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const updated = await updateWistiaVideoMeta(
        editingVideo.id,
        { title: editTitle, description: editDesc, tags },
        actorEmail
      );
      setEditingVideo(updated);
      showToast('success', 'Video metadata updated.');
    } catch (err: any) {
      showToast('error', err?.message || 'Update failed.');
    }
  };

  const requestDeleteVideo = async (v: VideoRecord) => {
    const refs = await checkVideoUsage(v.id);
    setConfirmDeleteState({ video: v, references: refs });
  };

  const executeDeleteVideo = async () => {
    if (!confirmDeleteState) return;
    try {
      await deleteVideoFromCms(confirmDeleteState.video.id, true, actorEmail);
      setConfirmDeleteState(null);
      if (editingVideo?.id === confirmDeleteState.video.id) setEditingVideo(null);
      setSelectedIds((prev) => prev.filter((id) => id !== confirmDeleteState.video.id));
      showToast('success', 'Video removed from Wistia & CMS.');
    } catch (err: any) {
      showToast('error', err?.message || 'Delete failed.');
    }
  };

  const applyBulkTag = async () => {
    const tag = bulkTagInput.trim();
    if (!tag || !selectedIds.length) return;
    for (const id of selectedIds) {
      const vid = snapshot.videos.find((v) => v.id === id);
      if (!vid) continue;
      const merged = Array.from(new Set([...(vid.tags || []), tag]));
      await updateWistiaVideoMeta(id, { tags: merged }, actorEmail);
    }
    setBulkTagInput('');
    showToast('success', `Tagged ${selectedIds.length} videos with "${tag}".`);
  };

  const applyBulkDelete = async () => {
    if (!selectedIds.length) return;
    if (!window.confirm(`Delete ${selectedIds.length} selected videos from Wistia & CMS?`)) return;
    for (const id of selectedIds) {
      await deleteVideoFromCms(id, true, actorEmail);
    }
    setSelectedIds([]);
    showToast('success', 'Bulk delete completed.');
  };

  const handleCaptureThumbFrame = async () => {
    if (!editingVideo) return;
    const src = editingVideo.local_url || editingVideo.external_url;
    if (!src) {
      showToast('error', 'Frame capture requires an uploaded MP4/direct video source.');
      return;
    }
    try {
      const frame = await extractVideoFrame(src, frameSeek);
      const file = new File([frame.blob], `${editingVideo.wistia_hashed_id}-frame.webp`, { type: 'image/webp' });
      const asset = await uploadWebPImage(file, { bucket: 'thumbnails', tags: ['thumbnail'] }, actorEmail);
      const updated = await updateWistiaVideoMeta(editingVideo.id, { custom_thumbnail_url: asset.url }, actorEmail);
      setEditingVideo(updated);
      showToast('success', 'Captured frame & saved custom thumbnail.');
    } catch (err: any) {
      showToast('error', err?.message || 'Could not capture video frame.');
    }
  };

  const handleUploadCustomThumb = async (file: File | undefined) => {
    if (!file || !editingVideo) return;
    try {
      const asset = await uploadWebPImage(file, { bucket: 'thumbnails', tags: ['thumbnail'] }, actorEmail);
      const updated = await updateWistiaVideoMeta(editingVideo.id, { custom_thumbnail_url: asset.url }, actorEmail);
      setEditingVideo(updated);
      showToast('success', 'Custom WebP thumbnail uploaded.');
    } catch (err: any) {
      showToast('error', err?.message || 'Thumbnail upload failed.');
    }
  };

  const handleUploadImageAsset = async (files: FileList | null) => {
    if (!files?.length) return;
    for (const f of Array.from(files)) {
      try {
        await uploadWebPImage(f, { bucket: 'images', maxWidth: 1600, maxHeight: 1600 }, actorEmail);
        showToast('success', `Resized & uploaded ${f.name} as WebP.`);
      } catch (err: any) {
        showToast('error', err?.message || 'Image upload failed.');
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="cms-card-head" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`cms-btn ${subTab === 'videos' ? 'cms-btn-primary' : ''}`}
            onClick={() => setSubTab('videos')}
          >
            Video Library ({snapshot.videos.length})
          </button>
          <button
            type="button"
            className={`cms-btn ${subTab === 'images' ? 'cms-btn-primary' : ''}`}
            onClick={() => setSubTab('images')}
          >
            Image Library WebP ({snapshot.image_assets.length})
          </button>
        </div>

        {subTab === 'videos' && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="cms-btn" onClick={handleOpenImportModal}>
              Import from Wistia
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={() => fileInputRef.current?.click()}
            >
              + Upload Video
            </button>
          </div>
        )}
      </div>

      {subTab === 'videos' ? (
        <>
          {/* Upload Dropzone & Project Folder Control */}
          <div className="cms-card">
            <div className="cms-grid-2" style={{ marginBottom: '12px' }}>
              <div className="cms-field" style={{ marginBottom: 0 }}>
                <label className="cms-label" htmlFor="upload-project-select">Target Wistia Project / Folder</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <select
                    id="upload-project-select"
                    className="cms-select"
                    value={uploadProjectId}
                    onChange={(e) => setUploadProjectId(e.target.value)}
                  >
                    <option value="">Default Folder</option>
                    {snapshot.projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <input
                    className="cms-input"
                    placeholder="New folder..."
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    style={{ maxWidth: '150px' }}
                  />
                  <button type="button" className="cms-btn" onClick={handleCreateFolder}>
                    + Folder
                  </button>
                </div>
              </div>

              <div className="cms-field" style={{ marginBottom: 0 }}>
                <label className="cms-label" htmlFor="upload-url-input">Or Upload from Direct Video URL</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    id="upload-url-input"
                    className="cms-input"
                    placeholder="https://example.com/clip.mp4"
                    value={urlImportValue}
                    onChange={(e) => setUrlImportValue(e.target.value)}
                  />
                  <button type="button" className="cms-btn" onClick={handleUrlUpload}>
                    Fetch to Wistia
                  </button>
                </div>
              </div>
            </div>

            <div
              className={`cms-dropzone ${dragOver ? 'is-dragover' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFilesSelected(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => {
                  handleFilesSelected(e.target.files);
                  e.target.value = '';
                }}
              />
              <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                Drop MP4 / WebM / MOV files here or click to multi-upload to Wistia
              </div>
              <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>
                Max 200 MB per file · Uploaded securely via Edge Function (token stays server-side)
              </div>
            </div>

            {tasks.length > 0 && (
              <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {tasks.map((t) => (
                  <div key={t.localId} className="cms-row">
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', gap: '8px' }}>
                        <strong style={{ fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {t.name}
                        </strong>
                        <span className={`cms-pill is-${t.state}`}>
                          {t.state === 'uploading' ? `Uploading ${t.progress}%` : t.state}
                        </span>
                      </div>
                      <div className="cms-progress-track">
                        <div className="cms-progress-bar" style={{ width: `${t.progress}%` }} />
                      </div>
                      {t.error && (
                        <div style={{ fontSize: '11px', color: '#fca5a5', marginTop: '4px' }}>{t.error}</div>
                      )}
                    </div>
                    {t.state === 'uploading' && t.controller && (
                      <button
                        type="button"
                        className="cms-btn cms-btn-sm cms-btn-danger"
                        onClick={() => t.controller?.abort()}
                      >
                        Cancel
                      </button>
                    )}
                    {(t.state === 'failed' || t.state === 'cancelled') && t.file && (
                      <button
                        type="button"
                        className="cms-btn cms-btn-sm"
                        onClick={() =>
                          void startSingleUpload({
                            localId: t.localId,
                            file: t.file,
                            name: t.name,
                            projectId: t.projectId,
                          })
                        }
                      >
                        Retry
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Search, Filters & Bulk Actions */}
          <div className="cms-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', flex: 1 }}>
                <input
                  className="cms-input"
                  style={{ maxWidth: '240px' }}
                  placeholder="Search title, hashed ID, tag..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <select
                  className="cms-select"
                  style={{ maxWidth: '180px' }}
                  value={filterProject}
                  onChange={(e) => setFilterProject(e.target.value)}
                >
                  <option value="all">All Projects</option>
                  {snapshot.projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <select
                  className="cms-select"
                  style={{ maxWidth: '150px' }}
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="ready">Ready</option>
                  <option value="processing">Processing</option>
                  <option value="queued">Queued</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className={`cms-btn cms-btn-sm ${viewMode === 'grid' ? 'cms-btn-primary' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </button>
                <button
                  type="button"
                  className={`cms-btn cms-btn-sm ${viewMode === 'list' ? 'cms-btn-primary' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  List
                </button>
              </div>
            </div>

            {selectedIds.length > 0 && (
              <div className="cms-row" style={{ marginTop: '12px', background: 'rgba(243,181,98,0.1)' }}>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>{selectedIds.length} selected</span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <input
                    className="cms-input"
                    style={{ maxWidth: '140px', padding: '5px 8px' }}
                    placeholder="Add bulk tag..."
                    value={bulkTagInput}
                    onChange={(e) => setBulkTagInput(e.target.value)}
                  />
                  <button type="button" className="cms-btn cms-btn-sm" onClick={applyBulkTag}>
                    Apply Tag
                  </button>
                  <button type="button" className="cms-btn cms-btn-sm cms-btn-danger" onClick={applyBulkDelete}>
                    Bulk Delete
                  </button>
                </div>
              </div>
            )}

            <div
              className={viewMode === 'grid' ? 'cms-grid-3' : ''}
              style={{
                marginTop: '16px',
                ...(viewMode === 'list' ? { display: 'flex', flexDirection: 'column', gap: '8px' } : {}),
              }}
            >
              {filteredVideos.map((v) => {
                const checked = selectedIds.includes(v.id);
                const thumb = v.custom_thumbnail_url || v.thumbnail_url;
                return (
                  <div
                    key={v.id}
                    className="cms-card"
                    style={{
                      padding: '12px',
                      display: viewMode === 'list' ? 'flex' : 'flex',
                      flexDirection: viewMode === 'list' ? 'row' : 'column',
                      alignItems: viewMode === 'list' ? 'center' : 'stretch',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: viewMode === 'list' ? '110px' : '100%',
                        aspectRatio: '16 / 9',
                        borderRadius: '9px',
                        overflow: 'hidden',
                        background: '#0e0c12',
                        flexShrink: 0,
                      }}
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={v.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      )}
                      <input
                        type="checkbox"
                        checked={checked}
                        aria-label={`Select ${v.title}`}
                        onChange={(e) =>
                          setSelectedIds((prev) =>
                            e.target.checked ? [...prev, v.id] : prev.filter((id) => id !== v.id)
                          )
                        }
                        style={{ position: 'absolute', top: '8px', left: '8px', width: '16px', height: '16px' }}
                      />
                      <span
                        className={`cms-pill is-${v.status}`}
                        style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(18,15,23,0.88)' }}
                      >
                        {v.status}
                      </span>
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {v.title}
                      </div>
                      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: 'var(--cms-muted)', marginTop: '2px' }}>
                        ID: {v.wistia_hashed_id} · {Math.round(v.duration || 0)}s
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button type="button" className="cms-btn cms-btn-sm cms-btn-primary" onClick={() => openVideoEditor(v)}>
                        Edit / Preview
                      </button>
                      <button
                        type="button"
                        className="cms-btn cms-btn-sm"
                        onClick={() => {
                          navigator.clipboard?.writeText(v.wistia_hashed_id);
                          showToast('success', 'Copied Wistia Hashed ID.');
                        }}
                      >
                        Copy ID
                      </button>
                      <button
                        type="button"
                        className="cms-btn cms-btn-sm cms-btn-danger"
                        onClick={() => void requestDeleteVideo(v)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        /* Image Library (Supabase Storage WebP) */
        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Image Library (Auto WebP Resize)</h3>
            <label className="cms-btn cms-btn-primary">
              + Upload Images
              <input
                ref={imageInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => {
                  void handleUploadImageAsset(e.target.files);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
          <div className="cms-grid-4">
            {snapshot.image_assets.map((img) => (
              <div key={img.id} className="cms-card" style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <img
                  src={img.url}
                  alt={img.name}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div style={{ fontSize: '12px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {img.name}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--cms-muted)' }}>
                  {img.width}×{img.height} · {Math.round(img.size_bytes / 1024)} KB
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm"
                    onClick={() => {
                      navigator.clipboard?.writeText(img.url);
                      showToast('success', 'Image URL copied.');
                    }}
                  >
                    Copy URL
                  </button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm cms-btn-danger"
                    onClick={async () => {
                      if (window.confirm(`Delete "${img.name}"?`)) {
                        await deleteImageAsset(img.id, actorEmail);
                        showToast('success', 'Image removed.');
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Import from Wistia Modal */}
      {showImportModal && (
        <div className="cms-modal-backdrop" onClick={() => setShowImportModal(false)}>
          <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cms-card-head">
              <h3 className="cms-card-title">Import Existing Video from Wistia</h3>
              <button type="button" className="cms-btn cms-btn-sm" onClick={() => setShowImportModal(false)}>
                Close
              </button>
            </div>
            <form onSubmit={handleRemoteSearch} style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
              <input
                className="cms-input"
                placeholder="Search Wistia library by title or hashed ID..."
                value={remoteQuery}
                onChange={(e) => setRemoteQuery(e.target.value)}
              />
              <button type="submit" className="cms-btn cms-btn-primary">
                Search
              </button>
            </form>
            {remoteLoading ? (
              <p style={{ color: 'var(--cms-muted)' }}>Searching Wistia media…</p>
            ) : remoteResults.length === 0 ? (
              <p style={{ color: 'var(--cms-muted)' }}>No matching Wistia videos found.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {remoteResults.map((item) => (
                  <div key={item.wistia_hashed_id} className="cms-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      {item.thumbnail_url && (
                        <img
                          src={item.thumbnail_url}
                          alt={item.title}
                          style={{ width: '80px', height: '46px', objectFit: 'cover', borderRadius: '6px' }}
                        />
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600 }}>{item.title}</div>
                        <div style={{ fontSize: '11px', color: 'var(--cms-muted)' }}>
                          {item.wistia_hashed_id} · {item.project_name || 'Wistia'} · {Math.round(item.duration || 0)}s
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-primary"
                      onClick={async () => {
                        await importExistingWistiaVideo(item, actorEmail);
                        showToast('success', `Imported "${item.title}" into Media Library.`);
                        setShowImportModal(false);
                      }}
                    >
                      Import
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Video Detail / Preview Modal */}
      {editingVideo && (
        <div className="cms-modal-backdrop" onClick={() => setEditingVideo(null)}>
          <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cms-card-head">
              <h3 className="cms-card-title">Edit Video · {editingVideo.wistia_hashed_id}</h3>
              <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingVideo(null)}>
                Close
              </button>
            </div>
            <div className="cms-grid-2">
              <div>
                <VideoPlayer video={editingVideo} />
                <div style={{ marginTop: '10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm"
                    onClick={() => {
                      navigator.clipboard?.writeText(buildWistiaEmbedSnippet(editingVideo.wistia_hashed_id, editingVideo.player_config));
                      showToast('success', 'Embed code copied.');
                    }}
                  >
                    Copy Embed Code
                  </button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm"
                    onClick={() => {
                      navigator.clipboard?.writeText(editingVideo.wistia_hashed_id);
                      showToast('success', 'Hashed ID copied.');
                    }}
                  >
                    Copy Hashed ID
                  </button>
                </div>
              </div>

              <div>
                <div className="cms-field">
                  <label className="cms-label">Title</label>
                  <input className="cms-input" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Description</label>
                  <textarea className="cms-textarea" rows={3} value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Tags (comma separated)</label>
                  <input className="cms-input" value={editTags} onChange={(e) => setEditTags(e.target.value)} />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Custom Thumbnail (WebP upload or frame capture)</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <label className="cms-btn cms-btn-sm">
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => void handleUploadCustomThumb(e.target.files?.[0])}
                      />
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={0.5}
                      value={frameSeek}
                      onChange={(e) => setFrameSeek(Number(e.target.value) || 0)}
                      className="cms-input"
                      style={{ width: '76px', padding: '5px 8px' }}
                    />
                    <button type="button" className="cms-btn cms-btn-sm" onClick={handleCaptureThumbFrame}>
                      Pick Frame ({frameSeek}s)
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14px' }}>
                  <button type="button" className="cms-btn cms-btn-danger" onClick={() => void requestDeleteVideo(editingVideo)}>
                    Delete Video
                  </button>
                  <button type="button" className="cms-btn cms-btn-primary" onClick={saveVideoEdits}>
                    Save Video
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation + Reference Warning Dialog */}
      {confirmDeleteState && (
        <div className="cms-modal-backdrop" onClick={() => setConfirmDeleteState(null)}>
          <div className="cms-modal" style={{ maxWidth: '480px' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ color: '#fca5a5', marginBottom: '10px' }}>
              Confirm Video Deletion
            </h3>
            <p style={{ margin: '0 0 12px', lineHeight: 1.5 }}>
              Delete <strong>{confirmDeleteState.video.title}</strong> ({confirmDeleteState.video.wistia_hashed_id}) from Wistia &amp; Supabase?
            </p>
            {confirmDeleteState.references.length > 0 && (
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'rgba(248, 113, 113, 0.14)',
                  border: '1px solid rgba(248, 113, 113, 0.4)',
                  marginBottom: '14px',
                }}
              >
                <div style={{ fontWeight: 600, color: '#fecaca', marginBottom: '6px' }}>
                  Warning: Referenced in {confirmDeleteState.references.length} place(s):
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#fee2e2' }}>
                  {confirmDeleteState.references.map((r) => (
                    <li key={`${r.type}-${r.id}`}>{r.label}</li>
                  ))}
                </ul>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setConfirmDeleteState(null)}>
                Cancel
              </button>
              <button type="button" className="cms-btn cms-btn-danger" onClick={executeDeleteVideo}>
                Confirm Remove Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
