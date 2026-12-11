import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Plus,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCallback, useEffect, useState, type DragEvent, type FormEvent } from 'react';
import {
  createAdminStory,
  deleteAdminStory,
  listAdminStories,
  updateAdminStory,
  uploadAdminImage,
} from '../../api/adminClient';
import type { StoryCategory, WeddingStory } from '../../types';

interface PhotoDraft {
  url: string;
  alt: string;
  caption: string;
  sortOrder: number;
}

interface StoryDraft {
  id?: string;
  slug: string;
  title: string;
  titleHi: string;
  coupleName: string;
  location: string;
  locationHi: string;
  category: StoryCategory;
  coverImageUrl: string;
  coverImageAlt: string;
  summary: string;
  summaryHi: string;
  storyText: string;
  storyTextHi: string;
  videoUrl: string;
  behindTheScenesText: string;
  behindTheScenesTextHi: string;
  behindTheScenesImageUrl: string;
  featured: boolean;
  publishedAt: string;
  photos: PhotoDraft[];
}

function emptyDraft(): StoryDraft {
  return {
    slug: '',
    title: '',
    titleHi: '',
    coupleName: '',
    location: 'Gwalior, Madhya Pradesh',
    locationHi: 'ग्वालियर, मध्य प्रदेश',
    category: 'wedding-photography',
    coverImageUrl: '',
    coverImageAlt: '',
    summary: '',
    summaryHi: '',
    storyText: '',
    storyTextHi: '',
    videoUrl: '',
    behindTheScenesText: '',
    behindTheScenesTextHi: '',
    behindTheScenesImageUrl: '',
    featured: false,
    publishedAt: new Date().toISOString().slice(0, 10),
    photos: [],
  };
}

export function AdminStoriesTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [stories, setStories] = useState<WeddingStory[]>([]);
  const [draft, setDraft] = useState<StoryDraft | null>(null);
  const [manualPhotoUrl, setManualPhotoUrl] = useState('');
  const [manualPhotoAlt, setManualPhotoAlt] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadStories = useCallback(async () => {
    setStories(await listAdminStories());
  }, []);

  useEffect(() => {
    void loadStories();
  }, [loadStories]);

  const startEdit = (s: WeddingStory) => {
    setError(null);
    setMessage(null);
    setDraft({
      id: s.id,
      slug: s.slug,
      title: s.title,
      titleHi: s.titleHi,
      coupleName: s.coupleName,
      location: s.location,
      locationHi: s.locationHi,
      category: s.category,
      coverImageUrl: s.coverImageUrl,
      coverImageAlt: s.coverImageAlt,
      summary: s.summary,
      summaryHi: s.summaryHi,
      storyText: s.storyText,
      storyTextHi: s.storyTextHi,
      videoUrl: s.videoUrl || '',
      behindTheScenesText: s.behindTheScenesText || '',
      behindTheScenesTextHi: s.behindTheScenesTextHi || '',
      behindTheScenesImageUrl: s.behindTheScenesImageUrl || '',
      featured: s.featured,
      publishedAt: s.publishedAt,
      photos: [...s.photos]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((p) => ({
          url: p.url,
          alt: p.alt,
          caption: p.caption || '',
          sortOrder: p.sortOrder,
        })),
    });
  };

  const handleFilesUpload = async (files: FileList | null) => {
    if (!files || files.length === 0 || !draft) return;
    setUploading(true);
    setError(null);
    try {
      const uploaded: PhotoDraft[] = [];
      for (const file of Array.from(files)) {
        const res = await uploadAdminImage(file);
        uploaded.push({
          url: res.url,
          alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
          caption: '',
          sortOrder: draft.photos.length + uploaded.length + 1,
        });
      }
      setDraft((prev) =>
        prev
          ? {
              ...prev,
              coverImageUrl: prev.coverImageUrl || uploaded[0].url,
              coverImageAlt: prev.coverImageAlt || uploaded[0].alt,
              photos: [...prev.photos, ...uploaded],
            }
          : prev
      );
      setMessage(`Uploaded ${uploaded.length} photo(s) to Cloudinary.`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Upload failed. You can also paste an image URL directly below.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    void handleFilesUpload(e.dataTransfer.files);
  };

  const movePhoto = (index: number, dir: -1 | 1) => {
    if (!draft) return;
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= draft.photos.length) return;
    const copy = [...draft.photos];
    const [item] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, item);
    setDraft({
      ...draft,
      photos: copy.map((p, i) => ({ ...p, sortOrder: i + 1 })),
    });
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const payload = {
        ...draft,
        photos: draft.photos.map((p, i) => ({
          url: p.url,
          alt: p.alt || draft.title,
          caption: p.caption || null,
          sortOrder: i + 1,
        })),
      };
      if (draft.id) {
        await updateAdminStory(draft.id, payload);
        setMessage('Wedding story updated.');
      } else {
        await createAdminStory(payload);
        setMessage('Wedding story created.');
      }
      setDraft(null);
      await loadStories();
      onDataChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save story');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this wedding story and its gallery?')) return;
    await deleteAdminStory(id);
    await loadStories();
    onDataChanged();
    setMessage('Wedding story deleted.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Portfolio &amp; Wedding Stories
          </h2>
          <p className="text-base text-ink-muted mt-1">
            Create, edit, feature, and manage gallery photos (with required alt text).
          </p>
        </div>
        {!draft && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setMessage(null);
              setDraft(emptyDraft());
            }}
            className="min-h-[48px] px-5 rounded-md bg-gold text-white font-medium hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            New Wedding Story
          </button>
        )}
      </div>

      {error && (
        <p className="p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm">
          {error}
        </p>
      )}
      {message && (
        <p className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
          {message}
        </p>
      )}

      {draft ? (
        <form
          onSubmit={handleSave}
          className="bg-cream border border-beige rounded-xl p-5 sm:p-7 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-beige pb-4">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              {draft.id ? 'Edit Wedding Story' : 'Create Wedding Story'}
            </h3>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="text-sm font-medium text-ink-muted hover:text-ink cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Title (EN)</label>
              <input
                required
                type="text"
                value={draft.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setDraft({
                    ...draft,
                    title,
                    slug:
                      draft.id || draft.slug
                        ? draft.slug
                        : title
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, '-')
                            .replace(/(^-|-$)/g, ''),
                  });
                }}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Title (HI)</label>
              <input
                required
                type="text"
                value={draft.titleHi}
                onChange={(e) => setDraft({ ...draft, titleHi: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">URL Slug</label>
              <input
                required
                type="text"
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Category</label>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as StoryCategory })
                }
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              >
                <option value="wedding-photography">Wedding Photography</option>
                <option value="wedding-films">Wedding Films</option>
                <option value="pre-wedding">Pre-Wedding</option>
                <option value="traditional-candid">Traditional &amp; Candid</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Couple Name</label>
              <input
                required
                type="text"
                value={draft.coupleName}
                onChange={(e) => setDraft({ ...draft, coupleName: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Location (EN)</label>
              <input
                required
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Location (HI)</label>
              <input
                required
                type="text"
                value={draft.locationHi}
                onChange={(e) => setDraft({ ...draft, locationHi: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Video URL (YouTube / Vimeo, optional)
              </label>
              <input
                type="url"
                value={draft.videoUrl}
                onChange={(e) => setDraft({ ...draft, videoUrl: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Cover Image URL
              </label>
              <input
                required
                type="url"
                value={draft.coverImageUrl}
                onChange={(e) => setDraft({ ...draft, coverImageUrl: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Cover Image Alt Text *
              </label>
              <input
                required
                type="text"
                value={draft.coverImageAlt}
                onChange={(e) => setDraft({ ...draft, coverImageAlt: e.target.value })}
                className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Summary (EN)</label>
              <textarea
                required
                rows={2}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                className="w-full p-2.5 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Summary (HI)</label>
              <textarea
                required
                rows={2}
                value={draft.summaryHi}
                onChange={(e) => setDraft({ ...draft, summaryHi: e.target.value })}
                className="w-full p-2.5 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Story Text (EN)</label>
              <textarea
                required
                rows={4}
                value={draft.storyText}
                onChange={(e) => setDraft({ ...draft, storyText: e.target.value })}
                className="w-full p-2.5 rounded-md border border-sand bg-ivory"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Story Text (HI)</label>
              <textarea
                required
                rows={4}
                value={draft.storyTextHi}
                onChange={(e) => setDraft({ ...draft, storyTextHi: e.target.value })}
                className="w-full p-2.5 rounded-md border border-sand bg-ivory"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
              className="w-4 h-4 accent-[#A88246]"
            />
            <span className="font-medium text-ink">Feature on Home Page</span>
          </label>

          {/* Multi-Image Drag & Drop + Gallery Manager */}
          <div className="pt-4 border-t border-beige space-y-4">
            <h4 className="font-serif text-2xl font-semibold text-ink">Gallery Photos</h4>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="border-2 border-dashed border-sand rounded-lg p-6 text-center bg-ivory hover:border-gold transition-colors"
            >
              <Upload className="w-7 h-7 text-gold mx-auto mb-2" />
              <p className="text-sm font-medium text-ink">
                {uploading
                  ? 'Uploading to Cloudinary...'
                  : 'Drag & drop photos here, or select multiple images'}
              </p>
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={(e) => void handleFilesUpload(e.target.files)}
                className="mt-3 text-sm"
              />
            </div>

            {/* Add by URL fallback */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={manualPhotoUrl}
                onChange={(e) => setManualPhotoUrl(e.target.value)}
                placeholder="Or paste photo URL (Cloudinary / HTTPS)"
                className="flex-1 min-h-[44px] px-3 rounded-md border border-sand bg-ivory text-sm"
              />
              <input
                type="text"
                value={manualPhotoAlt}
                onChange={(e) => setManualPhotoAlt(e.target.value)}
                placeholder="Alt text (required for accessibility)"
                className="flex-1 min-h-[44px] px-3 rounded-md border border-sand bg-ivory text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  if (!manualPhotoUrl.trim() || !manualPhotoAlt.trim()) return;
                  setDraft({
                    ...draft,
                    photos: [
                      ...draft.photos,
                      {
                        url: manualPhotoUrl.trim(),
                        alt: manualPhotoAlt.trim(),
                        caption: '',
                        sortOrder: draft.photos.length + 1,
                      },
                    ],
                  });
                  setManualPhotoUrl('');
                  setManualPhotoAlt('');
                }}
                className="min-h-[44px] px-4 rounded-md border border-sand bg-ivory font-medium text-sm hover:border-gold cursor-pointer"
              >
                Add Photo
              </button>
            </div>

            {/* Existing Gallery Photos with Reorder & Required Alt */}
            <div className="space-y-2.5">
              {draft.photos.map((photo, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-ivory border border-beige flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-16 h-16 object-cover rounded shrink-0 bg-beige"
                  />
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={photo.alt}
                      placeholder="Required alt text"
                      onChange={(e) => {
                        const next = [...draft.photos];
                        next[idx] = { ...next[idx], alt: e.target.value };
                        setDraft({ ...draft, photos: next });
                      }}
                      className="min-h-[40px] px-2.5 rounded border border-sand bg-ivory text-sm"
                    />
                    <input
                      type="text"
                      value={photo.caption}
                      placeholder="Optional caption"
                      onChange={(e) => {
                        const next = [...draft.photos];
                        next[idx] = { ...next[idx], caption: e.target.value };
                        setDraft({ ...draft, photos: next });
                      }}
                      className="min-h-[40px] px-2.5 rounded border border-sand bg-ivory text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, -1)}
                      aria-label="Move photo up"
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded border border-sand hover:border-gold cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, 1)}
                      aria-label="Move photo down"
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded border border-sand hover:border-gold cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          photos: draft.photos.filter((_, i) => i !== idx),
                        })
                      }
                      aria-label="Remove photo"
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded border border-sand text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Wedding Story'}
          </button>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {stories.map((story) => (
            <div
              key={story.id}
              className="bg-cream border border-beige rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="flex gap-4 p-4">
                <img
                  src={story.coverImageUrl}
                  alt={story.coverImageAlt}
                  className="w-24 h-24 object-cover rounded-lg shrink-0 bg-beige"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-gold font-semibold">
                      {story.category}
                    </span>
                    {story.featured && (
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gold-soft text-ink font-medium">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink mt-1 truncate">
                    {story.title}
                  </h3>
                  <p className="text-sm text-ink-muted">
                    {story.coupleName} • {story.photos.length} photos
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 border-t border-beige bg-ivory/60 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(story)}
                  className="min-h-[40px] px-3.5 rounded-md border border-sand bg-ivory text-sm font-medium hover:border-gold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(story.id)}
                  className="min-h-[40px] px-3.5 rounded-md border border-sand bg-ivory text-sm font-medium text-red-700 hover:bg-red-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
