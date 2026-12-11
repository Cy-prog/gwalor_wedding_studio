import { Plus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  createAdminTestimonial,
  deleteAdminTestimonial,
  listAdminServices,
  listAdminTestimonials,
  updateAdminService,
} from '../../api/adminClient';
import type { ServiceItem, Testimonial } from '../../types';

export function AdminServicesTestimonialsTab({
  onDataChanged,
}: {
  onDataChanged: () => void;
}) {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  // New testimonial form
  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState('Gwalior');
  const [eventType, setEventType] = useState('Wedding Photography');
  const [quote, setQuote] = useState('');
  const [quoteHi, setQuoteHi] = useState('');

  const load = useCallback(async () => {
    const [srv, test] = await Promise.all([
      listAdminServices(),
      listAdminTestimonials(),
    ]);
    setServices(srv);
    setTestimonials(test);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const toggleService = async (srv: ServiceItem) => {
    await updateAdminService(srv.id, {
      name: srv.name,
      nameHi: srv.nameHi,
      description: srv.description,
      descriptionHi: srv.descriptionHi,
      shortDescription: srv.shortDescription,
      shortDescriptionHi: srv.shortDescriptionHi,
      imageUrl: srv.imageUrl,
      samplePhotos: srv.samplePhotos,
      sampleVideoUrl: srv.sampleVideoUrl,
      iconName: srv.iconName,
      enabled: !srv.enabled,
      sortOrder: srv.sortOrder,
    });
    await load();
    onDataChanged();
    setMessage(`${srv.name} ${!srv.enabled ? 'enabled' : 'disabled'}.`);
  };

  const saveServiceDetails = async (srv: ServiceItem) => {
    await updateAdminService(srv.id, {
      name: srv.name,
      nameHi: srv.nameHi,
      description: srv.description,
      descriptionHi: srv.descriptionHi,
      shortDescription: srv.shortDescription,
      shortDescriptionHi: srv.shortDescriptionHi,
      imageUrl: srv.imageUrl,
      samplePhotos: srv.samplePhotos,
      sampleVideoUrl: srv.sampleVideoUrl,
      iconName: srv.iconName,
      enabled: srv.enabled,
      sortOrder: srv.sortOrder,
    });
    await load();
    onDataChanged();
    setMessage(`Saved details for ${srv.name}.`);
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    await createAdminTestimonial({
      clientName: clientName.trim(),
      location: location.trim(),
      eventType: eventType.trim(),
      quote: quote.trim(),
      quoteHi: quoteHi.trim() || quote.trim(),
      enabled: true,
      sortOrder: testimonials.length + 1,
    });
    setClientName('');
    setQuote('');
    setQuoteHi('');
    await load();
    onDataChanged();
    setMessage('Testimonial added.');
  };

  const handleDeleteTestimonial = async (id: string) => {
    await deleteAdminTestimonial(id);
    await load();
    onDataChanged();
  };

  return (
    <div className="space-y-10">
      {message && (
        <p className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
          {message}
        </p>
      )}

      {/* Services Toggle */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Services Visibility
          </h2>
          <p className="text-base text-ink-muted mt-1">
            Toggle services on/off. Disabled services are hidden from the public Home page and Enquiry form.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="p-4 rounded-lg bg-cream border border-beige space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink">{srv.name}</p>
                  <p className="text-xs text-ink-subtle">{srv.nameHi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void toggleService(srv)}
                  className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                    srv.enabled
                      ? 'bg-emerald-700 text-white'
                      : 'bg-stone-300 text-stone-800'
                  }`}
                >
                  {srv.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
              <input
                type="text"
                placeholder="Short 1-line tile description"
                value={srv.shortDescription || ''}
                onChange={(e) =>
                  setServices((prev) =>
                    prev.map((item) =>
                      item.id === srv.id ? { ...item, shortDescription: e.target.value } : item
                    )
                  )
                }
                className="w-full min-h-[40px] px-3 rounded-md border border-sand bg-ivory text-sm"
              />
              <input
                type="url"
                placeholder="Tile Image URL"
                value={srv.imageUrl || ''}
                onChange={(e) =>
                  setServices((prev) =>
                    prev.map((item) =>
                      item.id === srv.id ? { ...item, imageUrl: e.target.value } : item
                    )
                  )
                }
                className="w-full min-h-[40px] px-3 rounded-md border border-sand bg-ivory text-sm"
              />
              <button
                type="button"
                onClick={() => void saveServiceDetails(srv)}
                className="min-h-[38px] px-4 rounded-md border border-sand bg-ivory text-xs font-semibold text-ink hover:border-gold cursor-pointer"
              >
                Save Service Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-4 pt-6 border-t border-beige">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink">Testimonials</h2>
          <p className="text-base text-ink-muted mt-1">
            Manage client reviews shown on the Home page.
          </p>
        </div>

        <form
          onSubmit={handleAddTestimonial}
          className="bg-cream border border-beige rounded-xl p-5 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              required
              type="text"
              placeholder="Client / Family Name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
            <input
              required
              type="text"
              placeholder="Location (e.g. Lashkar, Gwalior)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
            <input
              required
              type="text"
              placeholder="Package / Event Type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory"
            />
          </div>
          <textarea
            required
            rows={2}
            placeholder="Client review quote (English)"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full p-2.5 rounded-md border border-sand bg-ivory"
          />
          <textarea
            rows={2}
            placeholder="Client review quote (Hindi, optional)"
            value={quoteHi}
            onChange={(e) => setQuoteHi(e.target.value)}
            className="w-full p-2.5 rounded-md border border-sand bg-ivory"
          />
          <button
            type="submit"
            className="min-h-[44px] px-5 rounded-md bg-gold text-white font-medium hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        </form>

        <div className="space-y-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-cream border border-beige flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-semibold text-ink">
                  {item.clientName}{' '}
                  <span className="text-sm font-normal text-ink-subtle">
                    • {item.eventType} ({item.location})
                  </span>
                </p>
                <p className="text-sm text-ink-muted mt-1">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteTestimonial(item.id)}
                className="self-start sm:self-center min-h-[40px] px-3 rounded-md border border-sand text-red-700 hover:bg-red-50 inline-flex items-center gap-1.5 text-sm cursor-pointer"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
