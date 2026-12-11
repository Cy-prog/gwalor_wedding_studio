import { Save } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { listAdminPackages, updateAdminPackage } from '../../api/adminClient';
import type { WeddingPackage } from '../../types';

export function AdminPackagesTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [packages, setPackages] = useState<WeddingPackage[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setPackages(await listAdminPackages());
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const updateLocal = (id: string, patch: Partial<WeddingPackage>) => {
    setPackages((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const handleSave = async (pkg: WeddingPackage) => {
    setSavingId(pkg.id);
    setMessage(null);
    try {
      await updateAdminPackage(pkg.id, {
        name: pkg.name,
        nameHi: pkg.nameHi,
        tagline: pkg.tagline,
        taglineHi: pkg.taglineHi,
        description: pkg.description,
        descriptionHi: pkg.descriptionHi,
        inclusions: pkg.inclusions,
        inclusionsHi: pkg.inclusionsHi,
        highlighted: pkg.highlighted,
        pricingLabel: pkg.pricingLabel,
        pricingLabelHi: pkg.pricingLabelHi,
        sortOrder: pkg.sortOrder,
      });
      await load();
      onDataChanged();
      setMessage(`Updated ${pkg.name} package.`);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-semibold text-ink">Packages</h2>
        <p className="text-base text-ink-muted mt-1">
          Edit package taglines, inclusions, highlighted badge, and enquiry-only labels.
        </p>
      </div>

      {message && (
        <p className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
          {message}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-cream border border-beige rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-beige pb-3">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {pkg.tier} Tier
              </h3>
              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium">
                <input
                  type="checkbox"
                  checked={pkg.highlighted}
                  onChange={(e) =>
                    updateLocal(pkg.id, { highlighted: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#A88246]"
                />
                Highlighted (Popular)
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-ink-subtle mb-1">
                  Name (EN)
                </label>
                <input
                  type="text"
                  value={pkg.name}
                  onChange={(e) => updateLocal(pkg.id, { name: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-md border border-sand bg-ivory text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-subtle mb-1">
                  Tagline (EN)
                </label>
                <input
                  type="text"
                  value={pkg.tagline}
                  onChange={(e) => updateLocal(pkg.id, { tagline: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-md border border-sand bg-ivory text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-subtle mb-1">
                Description (EN)
              </label>
              <textarea
                rows={2}
                value={pkg.description}
                onChange={(e) => updateLocal(pkg.id, { description: e.target.value })}
                className="w-full p-2.5 rounded-md border border-sand bg-ivory text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-subtle mb-1">
                Inclusions (EN — one per line)
              </label>
              <textarea
                rows={4}
                value={pkg.inclusions.join('\n')}
                onChange={(e) =>
                  updateLocal(pkg.id, {
                    inclusions: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full p-2.5 rounded-md border border-sand bg-ivory text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-subtle mb-1">
                Pricing Label (enquiry-only)
              </label>
              <input
                type="text"
                value={pkg.pricingLabel}
                onChange={(e) => updateLocal(pkg.id, { pricingLabel: e.target.value })}
                className="w-full min-h-[42px] px-3 rounded-md border border-sand bg-ivory text-sm"
              />
            </div>

            <button
              type="button"
              disabled={savingId === pkg.id}
              onClick={() => void handleSave(pkg)}
              className="min-h-[44px] px-5 rounded-md bg-gold text-white text-sm font-medium hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {savingId === pkg.id ? 'Saving...' : `Save ${pkg.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
