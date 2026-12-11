import { Plus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  createAdminVideo,
  deleteAdminVideo,
  listAdminVideos,
} from '../../api/adminClient';
import type { VideoItem } from '../../api/client';

export function AdminVideosTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [title, setTitle] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [category, setCategory] = useState('wedding-films');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [featured, setFeatured] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setVideos(await listAdminVideos());
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createAdminVideo({
        title: title.trim(),
        titleHi: titleHi.trim() || title.trim(),
        category,
        videoUrl: videoUrl.trim(),
        thumbnailUrl: thumbnailUrl.trim() || undefined,
        featured,
        sortOrder: videos.length + 1,
      });
      setTitle('');
      setTitleHi('');
      setVideoUrl('');
      setThumbnailUrl('');
      await load();
      onDataChanged();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteAdminVideo(id);
    await load();
    onDataChanged();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-semibold text-ink">Wedding Videos</h2>
        <p className="text-base text-ink-muted mt-1">
          Add YouTube or Vimeo film links for fast click-to-load playback.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-cream border border-beige rounded-xl p-5 space-y-4"
      >
        <h3 className="font-serif text-2xl font-semibold text-ink">Add Video Link</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            type="text"
            placeholder="Video Title (English)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
          />
          <input
            type="text"
            placeholder="Video Title (Hindi)"
            value={titleHi}
            onChange={(e) => setTitleHi(e.target.value)}
            className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
          />
          <input
            required
            type="url"
            placeholder="YouTube or Vimeo URL"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
          />
          <input
            type="url"
            placeholder="Optional Poster Thumbnail URL"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            >
              <option value="wedding-films">Wedding Films</option>
              <option value="pre-wedding">Pre-Wedding</option>
              <option value="traditional-candid">Traditional &amp; Candid</option>
            </select>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#A88246]"
              />
              <span className="text-sm font-medium text-ink">Featured</span>
            </label>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="min-h-[48px] px-5 rounded-md bg-gold text-white font-medium hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {saving ? 'Adding...' : 'Add Video'}
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {videos.map((v) => (
          <div
            key={v.id}
            className="p-4 rounded-lg bg-cream border border-beige flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <p className="font-semibold text-ink">{v.title}</p>
              <p className="text-sm text-ink-muted break-all">{v.videoUrl}</p>
            </div>
            <button
              type="button"
              onClick={() => void handleDelete(v.id)}
              className="self-start sm:self-center min-h-[40px] px-3 rounded-md border border-sand text-red-700 hover:bg-red-50 inline-flex items-center gap-1.5 text-sm cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
