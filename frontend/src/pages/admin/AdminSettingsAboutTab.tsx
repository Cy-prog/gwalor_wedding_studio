import { Save } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  getAdminAbout,
  getAdminSettings,
  updateAdminAbout,
  updateAdminSettings,
} from '../../api/adminClient';
import type { AboutContent, SiteConfig } from '../../types';

export function AdminSettingsAboutTab({
  onDataChanged,
}: {
  onDataChanged: () => void;
}) {
  const [settings, setSettings] = useState<SiteConfig | null>(null);
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    void Promise.all([getAdminSettings(), getAdminAbout()]).then(([s, a]) => {
      setSettings(s);
      setAbout(a);
    });
  }, []);

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      await updateAdminSettings({
        agencyName: settings.agencyName,
        agencyNameHi: settings.agencyNameHi,
        tagline: settings.tagline,
        taglineHi: settings.taglineHi,
        city: settings.city,
        cityHi: settings.cityHi,
        phone: settings.phone,
        whatsappNumber: settings.whatsappNumber,
        email: settings.email,
        address: settings.address,
        addressHi: settings.addressHi,
        googleMapsUrl: settings.googleMapsUrl,
        googleMapsEmbedUrl: settings.googleMapsEmbedUrl,
        heroMediaType: settings.heroMediaType,
        heroImageUrl: settings.heroImageUrl,
        heroVideoUrl: settings.heroVideoUrl,
        heroPosterUrl: settings.heroPosterUrl,
        instagram: settings.socialLinks.instagram,
        youtube: settings.socialLinks.youtube,
        facebook: settings.socialLinks.facebook,
      });
      onDataChanged();
      setMessage('Site settings updated across the public website.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAbout = async (e: FormEvent) => {
    e.preventDefault();
    if (!about) return;
    setSaving(true);
    setMessage(null);
    try {
      await updateAdminAbout(about);
      onDataChanged();
      setMessage('About page content updated.');
    } finally {
      setSaving(false);
    }
  };

  if (!settings || !about) {
    return <p className="text-ink-muted">Loading settings...</p>;
  }

  return (
    <div className="space-y-10">
      {message && (
        <p className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
          {message}
        </p>
      )}

      {/* Site Settings */}
      <form
        onSubmit={handleSaveSettings}
        className="bg-cream border border-beige rounded-xl p-5 sm:p-7 space-y-4"
      >
        <h2 className="font-serif text-3xl font-semibold text-ink">
          Agency Branding &amp; Contact Settings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Agency Name (EN)
            </label>
            <input
              required
              type="text"
              value={settings.agencyName}
              onChange={(e) =>
                setSettings({ ...settings, agencyName: e.target.value })
              }
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Agency Name (HI)
            </label>
            <input
              required
              type="text"
              value={settings.agencyNameHi}
              onChange={(e) =>
                setSettings({ ...settings, agencyNameHi: e.target.value })
              }
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">Phone</label>
            <input
              required
              type="text"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              WhatsApp Number (digits with country code, e.g. 9198XXXXXXXX)
            </label>
            <input
              required
              type="text"
              value={settings.whatsappNumber}
              onChange={(e) =>
                setSettings({ ...settings, whatsappNumber: e.target.value })
              }
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">Email</label>
            <input
              required
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Hero Image URL
            </label>
            <input
              required
              type="url"
              value={settings.heroImageUrl}
              onChange={(e) =>
                setSettings({ ...settings, heroImageUrl: e.target.value })
              }
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1">
            Studio Address (EN)
          </label>
          <textarea
            rows={2}
            required
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className="w-full p-2.5 rounded-md border border-sand bg-ivory"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" /> Save Site Settings
        </button>
      </form>

      {/* About Content */}
      <form
        onSubmit={handleSaveAbout}
        className="bg-cream border border-beige rounded-xl p-5 sm:p-7 space-y-5"
      >
        <h2 className="font-serif text-3xl font-semibold text-ink">
          About Page Content
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Hero Headline (EN)
            </label>
            <input
              required
              type="text"
              value={about.headline}
              onChange={(e) => setAbout({ ...about, headline: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Hero Tagline (EN)
            </label>
            <input
              type="text"
              value={about.tagline || ''}
              onChange={(e) => setAbout({ ...about, tagline: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Why We Do This — Title (EN)
            </label>
            <input
              type="text"
              value={about.whyTitle || ''}
              onChange={(e) => setAbout({ ...about, whyTitle: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1">
              Hero Image URL
            </label>
            <input
              type="url"
              value={about.heroImageUrl || ''}
              onChange={(e) => setAbout({ ...about, heroImageUrl: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink mb-1">
            Why We Love What We Do (EN)
          </label>
          <textarea
            rows={3}
            value={about.whyBody || ''}
            onChange={(e) => setAbout({ ...about, whyBody: e.target.value })}
            className="w-full p-2.5 rounded-md border border-sand bg-ivory"
          />
        </div>

        {/* Story Slices */}
        {(about.storySlices ?? []).length > 0 && (
          <div className="space-y-3 pt-2 border-t border-beige">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              Our Story in Slices
            </h3>
            {(about.storySlices ?? []).map((slice, idx) => (
              <div
                key={slice.id}
                className="p-4 rounded-lg bg-ivory border border-beige space-y-2.5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Slice Title (EN)"
                    value={slice.title}
                    onChange={(e) => {
                      const next = [...(about.storySlices ?? [])];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setAbout({ ...about, storySlices: next });
                    }}
                    className="min-h-[40px] px-3 rounded border border-sand bg-ivory text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Slice Photo URL"
                    value={slice.imageUrl}
                    onChange={(e) => {
                      const next = [...(about.storySlices ?? [])];
                      next[idx] = { ...next[idx], imageUrl: e.target.value };
                      setAbout({ ...about, storySlices: next });
                    }}
                    className="min-h-[40px] px-3 rounded border border-sand bg-ivory text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={slice.text}
                  onChange={(e) => {
                    const next = [...(about.storySlices ?? [])];
                    next[idx] = { ...next[idx], text: e.target.value };
                    setAbout({ ...about, storySlices: next });
                  }}
                  className="w-full p-2.5 rounded border border-sand bg-ivory text-sm"
                />
              </div>
            ))}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-ink mb-1">
            Closing Statement (EN)
          </label>
          <input
            type="text"
            value={about.closingLine || ''}
            onChange={(e) => setAbout({ ...about, closingLine: e.target.value })}
            className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" /> Save About Content
        </button>
      </form>
    </div>
  );
}
