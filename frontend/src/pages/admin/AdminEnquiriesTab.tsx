import {
  Download,
  FileText,
  Mail,
  MessageCircle,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  createAdminQuotation,
  downloadQuotationPdf,
  getAdminEnquiryDetail,
  listAdminEnquiries,
  sendQuotationEmail,
  updateAdminEnquiryStatus,
  type EnquiryDetail,
  type EnquiryStatus,
  type EnquirySummary,
  type QuotationItem,
  type QuotationRecord,
} from '../../api/adminClient';
import { buildWhatsAppUrl } from '../../config/siteConfig';

const STATUS_OPTIONS: EnquiryStatus[] = [
  'NEW',
  'CONTACTED',
  'QUOTATION_SENT',
  'BOOKED',
  'LOST',
];

const STATUS_BADGES: Record<EnquiryStatus, string> = {
  NEW: 'bg-blue-100 text-blue-900',
  CONTACTED: 'bg-amber-100 text-amber-900',
  QUOTATION_SENT: 'bg-purple-100 text-purple-900',
  BOOKED: 'bg-emerald-100 text-emerald-900',
  LOST: 'bg-stone-200 text-stone-700',
};

interface AdminEnquiriesTabProps {
  initialEnquiryId?: number | null;
  onDataChanged: () => void;
}

export function AdminEnquiriesTab({
  initialEnquiryId = null,
  onDataChanged,
}: AdminEnquiriesTabProps) {
  const [enquiries, setEnquiries] = useState<EnquirySummary[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedDetail, setSelectedDetail] = useState<EnquiryDetail | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Quotation builder state
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteTitle, setQuoteTitle] = useState('');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteValidUntil, setQuoteValidUntil] = useState('');
  const [quoteItems, setQuoteItems] = useState<QuotationItem[]>([
    { description: 'Photography & Candid Team', quantity: 1, amount: 55000 },
  ]);
  const [savingQuote, setSavingQuote] = useState(false);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const list = await listAdminEnquiries(statusFilter, searchQuery);
      setEnquiries(list);
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : 'Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    void loadEnquiries();
  }, [loadEnquiries]);

  const openDetail = useCallback(async (id: number) => {
    setErrorMessage(null);
    setActionMessage(null);
    try {
      const detail = await getAdminEnquiryDetail(id);
      setSelectedDetail(detail);
      setQuoteTitle(`${detail.enquiry.selectedPackage} Wedding Quotation`);
      setShowQuoteForm(false);
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : 'Failed to open enquiry');
    }
  }, []);

  useEffect(() => {
    if (initialEnquiryId) {
      void openDetail(initialEnquiryId);
    }
  }, [initialEnquiryId, openDetail]);

  const handleStatusChange = async (id: number, nextStatus: EnquiryStatus) => {
    setErrorMessage(null);
    setActionMessage(null);
    try {
      await updateAdminEnquiryStatus(id, nextStatus);
      await loadEnquiries();
      await openDetail(id);
      onDataChanged();
      setActionMessage(`Status updated to ${nextStatus}`);
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : 'Failed to update status');
    }
  };

  const handleCreateQuotation = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedDetail) return;
    setSavingQuote(true);
    setErrorMessage(null);
    try {
      await createAdminQuotation(selectedDetail.enquiry.id, {
        title: quoteTitle.trim(),
        items: quoteItems.filter((item) => item.description.trim().length > 0),
        notes: quoteNotes.trim() || undefined,
        validUntil: quoteValidUntil || undefined,
      });
      await openDetail(selectedDetail.enquiry.id);
      setShowQuoteForm(false);
      setActionMessage('Quotation saved. You can now download PDF, email, or share on WhatsApp.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save quotation');
    } finally {
      setSavingQuote(false);
    }
  };

  const handleSendEmail = async (quotation: QuotationRecord) => {
    setErrorMessage(null);
    setActionMessage(null);
    try {
      await sendQuotationEmail(quotation.id);
      if (selectedDetail) {
        await openDetail(selectedDetail.enquiry.id);
      }
      await loadEnquiries();
      onDataChanged();
      setActionMessage(`Quotation ${quotation.quotationCode} sent by email & status marked Quotation Sent.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to send email');
    }
  };

  const quotationTotal = quoteItems.reduce(
    (sum, item) => sum + (Number(item.amount) || 0) * Math.max(1, Number(item.quantity) || 1),
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-semibold text-ink">Enquiries &amp; Quotations</h2>
        <p className="text-base text-ink-muted mt-1">
          Search, update enquiry status, and prepare custom PDF quotations.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, code (ENQ-...), or venue..."
            className="w-full min-h-[48px] pl-10 pr-4 rounded-md border border-sand bg-ivory text-ink text-base"
          />
        </div>
        <select
          aria-label="Filter enquiries by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-[48px] px-4 rounded-md border border-sand bg-ivory text-ink text-base"
        >
          <option value="ALL">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      {errorMessage && (
        <p className="p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm">
          {errorMessage}
        </p>
      )}
      {actionMessage && (
        <p className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
          {actionMessage}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* List */}
        <div className="lg:col-span-5 space-y-3">
          {loading ? (
            <p className="text-ink-muted">Loading enquiries...</p>
          ) : enquiries.length === 0 ? (
            <div className="p-6 bg-cream border border-beige rounded-lg text-ink-muted">
              No enquiries match your filter.
            </div>
          ) : (
            enquiries.map((enq) => {
              const active = selectedDetail?.enquiry.id === enq.id;
              return (
                <button
                  key={enq.id}
                  type="button"
                  onClick={() => void openDetail(enq.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-cream border-2 border-gold'
                      : 'bg-ivory border-beige hover:border-gold'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-gold-hover">
                      {enq.enquiryCode}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${STATUS_BADGES[enq.status]}`}
                    >
                      {enq.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-ink text-base">{enq.fullName}</p>
                  <p className="text-sm text-ink-muted">
                    {enq.phone} • {enq.selectedPackage}
                  </p>
                  {enq.weddingDate && (
                    <p className="text-xs text-ink-subtle mt-1">
                      {enq.weddingDate}
                      {enq.weddingLocation ? ` • ${enq.weddingLocation}` : ''}
                    </p>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Detail View */}
        <div className="lg:col-span-7">
          {!selectedDetail ? (
            <div className="bg-cream border border-beige rounded-xl p-8 text-center text-ink-muted">
              Select an enquiry to view details, update status, or prepare a quotation.
            </div>
          ) : (
            <div className="bg-cream border border-beige rounded-xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-beige pb-4">
                <div>
                  <span className="font-mono text-sm font-semibold text-gold-hover">
                    {selectedDetail.enquiry.enquiryCode}
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-ink">
                    {selectedDetail.enquiry.fullName}
                  </h3>
                  <p className="text-base text-ink-muted mt-1">
                    {selectedDetail.enquiry.phone}
                    {selectedDetail.enquiry.email ? ` • ${selectedDetail.enquiry.email}` : ''}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-1">
                    Status Workflow
                  </label>
                  <select
                    aria-label="Enquiry status"
                    value={selectedDetail.enquiry.status}
                    onChange={(e) =>
                      void handleStatusChange(
                        selectedDetail.enquiry.id,
                        e.target.value as EnquiryStatus
                      )
                    }
                    className="min-h-[44px] px-3 rounded-md border border-sand bg-ivory text-ink text-sm font-medium"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Enquiry Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-md bg-ivory border border-beige">
                  <span className="text-ink-subtle block">Package</span>
                  <strong className="text-ink">{selectedDetail.enquiry.selectedPackage}</strong>
                </div>
                <div className="p-3 rounded-md bg-ivory border border-beige">
                  <span className="text-ink-subtle block">Wedding Date</span>
                  <strong className="text-ink">
                    {selectedDetail.enquiry.weddingDate || 'Not specified'}
                  </strong>
                </div>
                <div className="p-3 rounded-md bg-ivory border border-beige">
                  <span className="text-ink-subtle block">Venue / Location</span>
                  <strong className="text-ink">
                    {selectedDetail.enquiry.weddingLocation || 'Not specified'}
                  </strong>
                </div>
                <div className="p-3 rounded-md bg-ivory border border-beige">
                  <span className="text-ink-subtle block">Events</span>
                  <strong className="text-ink">
                    {selectedDetail.enquiry.numberOfEvents ?? '-'}
                  </strong>
                </div>
              </div>

              {selectedDetail.enquiry.servicesRequired.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-1.5">
                    Services Requested
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDetail.enquiry.servicesRequired.map((srv) => (
                      <span
                        key={srv}
                        className="text-xs px-2.5 py-1 rounded-full bg-gold-soft text-ink font-medium"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedDetail.enquiry.additionalRequirements && (
                <div className="p-3.5 rounded-md bg-ivory border border-beige text-sm">
                  <span className="text-ink-subtle block mb-1">Additional Notes</span>
                  <p className="text-ink">{selectedDetail.enquiry.additionalRequirements}</p>
                </div>
              )}

              {/* Quick WhatsApp + New Quotation */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setShowQuoteForm((prev) => !prev)}
                  className="min-h-[48px] px-4 rounded-md bg-gold text-white font-medium text-sm hover:bg-gold-hover inline-flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  {showQuoteForm ? 'Cancel Quotation' : 'Prepare Custom Quotation'}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `91${selectedDetail.enquiry.phone}`,
                    `Namaste ${selectedDetail.enquiry.fullName}, thank you for your enquiry (${selectedDetail.enquiry.enquiryCode}) for ${selectedDetail.enquiry.selectedPackage}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 rounded-md bg-whatsapp text-white font-medium text-sm hover:bg-whatsapp-hover inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Customer
                </a>
              </div>

              {/* Quotation Builder */}
              {showQuoteForm && (
                <form
                  onSubmit={handleCreateQuotation}
                  className="p-4 sm:p-5 rounded-lg bg-ivory border border-gold space-y-4"
                >
                  <h4 className="font-serif text-2xl font-semibold text-ink">
                    New Custom Quotation
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1">Title</label>
                      <input
                        type="text"
                        required
                        value={quoteTitle}
                        onChange={(e) => setQuoteTitle(e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory text-ink"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1">
                        Valid Until
                      </label>
                      <input
                        type="date"
                        value={quoteValidUntil}
                        onChange={(e) => setQuoteValidUntil(e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-md border border-sand bg-ivory text-ink"
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink">Line Items</span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuoteItems((prev) => [
                            ...prev,
                            { description: '', quantity: 1, amount: 0 },
                          ])
                        }
                        className="text-sm font-medium text-gold-hover inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Item
                      </button>
                    </div>
                    {quoteItems.map((item, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Service / deliverable description"
                          required
                          value={item.description}
                          onChange={(e) =>
                            setQuoteItems((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, description: e.target.value } : row
                              )
                            )
                          }
                          className="col-span-6 min-h-[42px] px-2.5 rounded-md border border-sand bg-ivory text-sm"
                        />
                        <input
                          type="number"
                          min={1}
                          aria-label="Quantity"
                          value={item.quantity}
                          onChange={(e) =>
                            setQuoteItems((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, quantity: Number(e.target.value) } : row
                              )
                            )
                          }
                          className="col-span-2 min-h-[42px] px-2 rounded-md border border-sand bg-ivory text-sm"
                        />
                        <input
                          type="number"
                          min={0}
                          aria-label="Amount in INR"
                          value={item.amount}
                          onChange={(e) =>
                            setQuoteItems((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, amount: Number(e.target.value) } : row
                              )
                            )
                          }
                          className="col-span-3 min-h-[42px] px-2 rounded-md border border-sand bg-ivory text-sm"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setQuoteItems((prev) =>
                              prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
                            )
                          }
                          aria-label="Remove item"
                          className="col-span-1 min-h-[42px] inline-flex items-center justify-center text-ink-subtle hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-beige">
                    <span className="font-medium text-ink">Total Amount:</span>
                    <span className="font-serif text-2xl font-semibold text-ink">
                      ₹{quotationTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1">Notes</label>
                    <textarea
                      rows={2}
                      value={quoteNotes}
                      onChange={(e) => setQuoteNotes(e.target.value)}
                      placeholder="Deliverables timeline, payment schedule, travel terms..."
                      className="w-full p-2.5 rounded-md border border-sand bg-ivory text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingQuote}
                    className="min-h-[48px] px-6 rounded-md bg-gold text-white font-medium hover:bg-gold-hover cursor-pointer"
                  >
                    {savingQuote ? 'Saving...' : 'Save Quotation'}
                  </button>
                </form>
              )}

              {/* Saved Quotations */}
              {selectedDetail.quotations.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-beige">
                  <h4 className="font-serif text-2xl font-semibold text-ink">
                    Saved Quotations
                  </h4>
                  {selectedDetail.quotations.map((q) => {
                    const waQuoteMsg = [
                      `Namaste ${selectedDetail.enquiry.fullName},`,
                      `Here is your wedding quotation (${q.quotationCode}) for Enquiry ${q.enquiryCode}:`,
                      `Title: ${q.title}`,
                      `Total: Rs. ${Number(q.totalAmount).toLocaleString('en-IN')}`,
                      q.validUntil ? `Valid Until: ${q.validUntil}` : '',
                    ]
                      .filter(Boolean)
                      .join('\n');

                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-lg bg-ivory border border-beige space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-semibold text-gold-hover">
                              {q.quotationCode}
                            </span>
                            <p className="font-semibold text-ink">{q.title}</p>
                          </div>
                          <p className="font-serif text-2xl font-semibold text-ink">
                            ₹{Number(q.totalAmount).toLocaleString('en-IN')}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => void downloadQuotationPdf(q.id, q.quotationCode)}
                            className="min-h-[42px] px-3.5 rounded-md border border-sand bg-cream text-ink text-sm font-medium hover:border-gold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-4 h-4" />
                            PDF
                          </button>

                          {selectedDetail.enquiry.email && (
                            <button
                              type="button"
                              onClick={() => void handleSendEmail(q)}
                              className="min-h-[42px] px-3.5 rounded-md bg-gold text-white text-sm font-medium hover:bg-gold-hover inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Mail className="w-4 h-4" />
                              {q.sentViaEmail ? 'Resend Email' : 'Send Email & Mark Sent'}
                            </button>
                          )}

                          <a
                            href={buildWhatsAppUrl(
                              `91${selectedDetail.enquiry.phone}`,
                              waQuoteMsg
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[42px] px-3.5 rounded-md bg-whatsapp text-white text-sm font-medium hover:bg-whatsapp-hover inline-flex items-center gap-1.5"
                          >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp Share
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
