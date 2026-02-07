'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { getInvoiceById, updateInvoice, getSettings } from '@/lib/storage';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { Invoice, PaymentStatus, UserSettings } from '@/types';
import {
  ArrowLeft,
  Download,
  Send,
  Printer,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  FileText,
} from 'lucide-react';

export default function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const inv = getInvoiceById(id);
    if (inv) {
      setInvoice(inv);
      setSettings(getSettings());
    } else {
      router.push('/invoices');
    }
  }, [id, router]);

  const handleStatusChange = (newStatus: PaymentStatus) => {
    if (invoice) {
      const updated = { ...invoice, status: newStatus, updatedAt: new Date().toISOString() };
      updateInvoice(updated);
      setInvoice(updated);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    // Dynamic import to avoid SSR issues
    const { pdf } = await import('@react-pdf/renderer');
    const { InvoicePDF } = await import('@/components/InvoicePDF');
    
    if (invoice && settings) {
      const blob = await pdf(<InvoicePDF invoice={invoice} settings={settings} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${invoice.invoiceNumber}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  if (!mounted || !invoice) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  const statusIcons = {
    draft: FileText,
    pending: Clock,
    paid: CheckCircle,
    overdue: AlertTriangle,
    cancelled: XCircle,
  };

  const StatusIcon = statusIcons[invoice.status];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Link
            href="/invoices"
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{invoice.invoiceNumber}</h1>
            <p className="text-gray-500">Created {formatDate(invoice.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="secondary" onClick={handleDownloadPDF}>
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          {invoice.status === 'draft' && (
            <Button onClick={() => handleStatusChange('pending')}>
              <Send className="w-4 h-4 mr-2" />
              Send Invoice
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invoice Preview */}
        <div className="lg:col-span-2">
          <Card className="p-8 print:shadow-none print:border-none">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{settings?.businessName || 'Your Business'}</h2>
                <p className="text-gray-500">{settings?.businessEmail}</p>
                {settings?.businessPhone && <p className="text-gray-500">{settings.businessPhone}</p>}
                {settings?.businessAddress && <p className="text-gray-500">{settings.businessAddress}</p>}
              </div>
              <div className="text-right">
                <h3 className="text-xl font-bold text-indigo-600">{invoice.invoiceNumber}</h3>
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium mt-2 ${getStatusColor(invoice.status)}`}>
                  <StatusIcon className="w-4 h-4" />
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </div>
              </div>
            </div>

            {/* Bill To & Dates */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-2">Bill To</h4>
                <p className="font-semibold text-gray-900">{invoice.client?.name}</p>
                <p className="text-gray-600">{invoice.client?.email}</p>
                {invoice.client?.phone && <p className="text-gray-600">{invoice.client.phone}</p>}
                {invoice.client?.company && <p className="text-gray-600">{invoice.client.company}</p>}
                {invoice.client?.address && <p className="text-gray-600">{invoice.client.address}</p>}
              </div>
              <div className="text-right">
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-500">Issue Date</h4>
                  <p className="font-medium text-gray-900">{formatDate(invoice.issueDate)}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Due Date</h4>
                  <p className="font-medium text-gray-900">{formatDate(invoice.dueDate)}</p>
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="mb-8">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Description</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-500">Qty</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-500">Rate</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-500">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.lineItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="py-3 text-gray-900">{item.description}</td>
                      <td className="py-3 text-right text-gray-600">{item.quantity}</td>
                      <td className="py-3 text-right text-gray-600">{formatCurrency(item.rate)}</td>
                      <td className="py-3 text-right font-medium text-gray-900">{formatCurrency(item.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(invoice.subtotal)}</span>
                </div>
                {invoice.taxRate > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Tax ({invoice.taxRate}%)</span>
                    <span>{formatCurrency(invoice.taxAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t-2 border-gray-200">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-indigo-600">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoice.notes && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-500 mb-2">Notes</h4>
                <p className="text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
              </div>
            )}

            {/* Footer */}
            <div className="mt-8 pt-8 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                Thank you for your business!
              </p>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 print:hidden">
          {/* Status */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Payment Status</h3>
            <div className="space-y-2">
              {(['draft', 'pending', 'paid', 'overdue', 'cancelled'] as PaymentStatus[]).map((status) => {
                const Icon = statusIcons[status];
                const isActive = invoice.status === status;
                return (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(status)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      isActive
                        ? 'bg-indigo-50 border-2 border-indigo-500'
                        : 'bg-gray-50 border-2 border-transparent hover:border-gray-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                    <span className={`font-medium ${isActive ? 'text-indigo-600' : 'text-gray-600'}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Info */}
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Invoice Info</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Created</dt>
                <dd className="font-medium text-gray-900">{formatDate(invoice.createdAt)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Last Updated</dt>
                <dd className="font-medium text-gray-900">{formatDate(invoice.updatedAt)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Items</dt>
                <dd className="font-medium text-gray-900">{invoice.lineItems.length}</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}
