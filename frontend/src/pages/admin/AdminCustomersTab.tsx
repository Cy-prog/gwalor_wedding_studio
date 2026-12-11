import { Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  getAdminCustomerDetail,
  listAdminCustomers,
  type CustomerDetail,
  type CustomerSummary,
} from '../../api/adminClient';

interface AdminCustomersTabProps {
  onOpenEnquiry: (enquiryId: number) => void;
}

export function AdminCustomersTab({ onOpenEnquiry }: AdminCustomersTabProps) {
  const [customers, setCustomers] = useState<CustomerSummary[]>([]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CustomerDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    try {
      setCustomers(await listAdminCustomers(query));
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    void loadCustomers();
  }, [loadCustomers]);

  const openCustomer = async (id: number) => {
    const detail = await getAdminCustomerDetail(id);
    setSelected(detail);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-semibold text-ink">Customers</h2>
        <p className="text-base text-ink-muted mt-1">
          Customer records automatically linked to their wedding enquiries.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, phone, email, or city..."
          className="w-full min-h-[48px] pl-10 pr-4 rounded-md border border-sand bg-ivory text-ink"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3">
          {loading ? (
            <p className="text-ink-muted">Loading customers...</p>
          ) : customers.length === 0 ? (
            <div className="p-6 bg-cream border border-beige rounded-lg text-ink-muted">
              No customers yet.
            </div>
          ) : (
            customers.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => void openCustomer(c.id)}
                className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  selected?.customer.id === c.id
                    ? 'bg-cream border-2 border-gold'
                    : 'bg-ivory border-beige hover:border-gold'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-ink">{c.fullName}</p>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-gold-soft text-ink font-medium">
                    {c.enquiryCount} {c.enquiryCount === 1 ? 'enquiry' : 'enquiries'}
                  </span>
                </div>
                <p className="text-sm text-ink-muted mt-1">{c.phone}</p>
                {c.city && <p className="text-xs text-ink-subtle mt-0.5">{c.city}</p>}
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-7">
          {!selected ? (
            <div className="p-8 bg-cream border border-beige rounded-xl text-center text-ink-muted">
              Select a customer to view their linked enquiries.
            </div>
          ) : (
            <div className="p-6 bg-cream border border-beige rounded-xl space-y-5">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-ink">
                  {selected.customer.fullName}
                </h3>
                <p className="text-base text-ink-muted mt-1">
                  {selected.customer.phone}
                  {selected.customer.email ? ` • ${selected.customer.email}` : ''}
                </p>
                {selected.customer.city && (
                  <p className="text-sm text-ink-subtle mt-1">{selected.customer.city}</p>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-beige">
                <h4 className="font-serif text-2xl font-semibold text-ink">
                  Linked Enquiries
                </h4>
                {selected.enquiries.map((enq) => (
                  <button
                    key={enq.id}
                    type="button"
                    onClick={() => onOpenEnquiry(enq.id)}
                    className="w-full text-left p-4 rounded-lg bg-ivory border border-beige hover:border-gold flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-gold-hover">
                        {enq.enquiryCode}
                      </span>
                      <p className="font-medium text-ink">
                        {enq.selectedPackage}
                        {enq.weddingDate ? ` • ${enq.weddingDate}` : ''}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cream border border-sand">
                      {enq.status.replace('_', ' ')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
