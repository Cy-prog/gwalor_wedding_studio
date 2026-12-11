import { ArrowRight, Users, Image, Inbox } from 'lucide-react';
import type { DashboardSummary, EnquiryStatus } from '../../api/adminClient';

interface AdminOverviewTabProps {
  summary: DashboardSummary | null;
  onOpenEnquiry: (id: number) => void;
  onGoToTab: (tab: string) => void;
}

const STATUS_LABELS: Record<EnquiryStatus, { label: string; badgeClass: string }> = {
  NEW: { label: 'New', badgeClass: 'bg-blue-100 text-blue-900' },
  CONTACTED: { label: 'Contacted', badgeClass: 'bg-amber-100 text-amber-900' },
  QUOTATION_SENT: { label: 'Quotation Sent', badgeClass: 'bg-purple-100 text-purple-900' },
  BOOKED: { label: 'Booked', badgeClass: 'bg-emerald-100 text-emerald-900' },
  LOST: { label: 'Lost', badgeClass: 'bg-stone-200 text-stone-700' },
};

export function AdminOverviewTab({
  summary,
  onOpenEnquiry,
  onGoToTab,
}: AdminOverviewTabProps) {
  if (!summary) {
    return <p className="text-ink-muted">Loading dashboard summary...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl font-semibold text-ink">Studio Overview</h2>
        <p className="text-base text-ink-muted mt-1">
          Quick snapshot of enquiries, customers, and portfolio stories.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onGoToTab('enquiries')}
          className="text-left bg-cream border border-beige rounded-xl p-5 hover:border-gold transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-subtle">Total Enquiries</span>
            <Inbox className="w-5 h-5 text-gold" />
          </div>
          <p className="mt-2 font-serif text-4xl font-semibold text-ink">
            {summary.totalEnquiries}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onGoToTab('customers')}
          className="text-left bg-cream border border-beige rounded-xl p-5 hover:border-gold transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-subtle">Customers</span>
            <Users className="w-5 h-5 text-gold" />
          </div>
          <p className="mt-2 font-serif text-4xl font-semibold text-ink">
            {summary.totalCustomers}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onGoToTab('stories')}
          className="text-left bg-cream border border-beige rounded-xl p-5 hover:border-gold transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-subtle">Wedding Stories</span>
            <Image className="w-5 h-5 text-gold" />
          </div>
          <p className="mt-2 font-serif text-4xl font-semibold text-ink">
            {summary.totalStories}
          </p>
        </button>
      </div>

      {/* Counts by Enquiry Status */}
      <div>
        <h3 className="font-serif text-2xl font-semibold text-ink mb-3">
          Enquiries by Status
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {(Object.keys(STATUS_LABELS) as EnquiryStatus[]).map((status) => (
            <div
              key={status}
              className="bg-ivory border border-beige rounded-lg p-4 flex flex-col justify-between"
            >
              <span
                className={`self-start text-xs font-semibold px-2.5 py-0.5 rounded-full ${STATUS_LABELS[status].badgeClass}`}
              >
                {STATUS_LABELS[status].label}
              </span>
              <p className="mt-3 font-serif text-3xl font-semibold text-ink">
                {summary.statusCounts[status] ?? 0}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Enquiries */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-2xl font-semibold text-ink">Recent Enquiries</h3>
          <button
            type="button"
            onClick={() => onGoToTab('enquiries')}
            className="text-sm font-medium text-gold-hover hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {summary.recentEnquiries.length === 0 ? (
          <div className="bg-cream border border-beige rounded-lg p-6 text-ink-muted">
            No enquiries yet. Submitted enquiries will appear here immediately.
          </div>
        ) : (
          <div className="space-y-3">
            {summary.recentEnquiries.map((enq) => (
              <button
                key={enq.id}
                type="button"
                onClick={() => onOpenEnquiry(enq.id)}
                className="w-full text-left bg-cream border border-beige rounded-lg p-4 hover:border-gold transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-gold-hover">
                      {enq.enquiryCode}
                    </span>
                    <span className="font-semibold text-ink">{enq.fullName}</span>
                    <span className="text-sm text-ink-subtle">({enq.phone})</span>
                  </div>
                  <p className="text-sm text-ink-muted mt-1">
                    {enq.selectedPackage}
                    {enq.weddingDate ? ` • ${enq.weddingDate}` : ''}
                    {enq.weddingLocation ? ` • ${enq.weddingLocation}` : ''}
                  </p>
                </div>
                <span
                  className={`self-start sm:self-center text-xs font-semibold px-3 py-1 rounded-full ${
                    STATUS_LABELS[enq.status]?.badgeClass ?? 'bg-beige text-ink'
                  }`}
                >
                  {STATUS_LABELS[enq.status]?.label ?? enq.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
