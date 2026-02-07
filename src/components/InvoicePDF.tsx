'use client';

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from '@react-pdf/renderer';
import { Invoice, UserSettings } from '@/types';

// Register fonts
Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiA.woff2', fontWeight: 600 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiA.woff2', fontWeight: 700 },
  ],
});

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Inter',
    fontSize: 10,
    padding: 40,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 700,
    color: '#111827',
  },
  businessInfo: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 4,
  },
  invoiceNumber: {
    fontSize: 16,
    fontWeight: 700,
    color: '#4f46e5',
    textAlign: 'right',
  },
  statusBadge: {
    backgroundColor: '#e0e7ff',
    color: '#4338ca',
    padding: '4 12',
    borderRadius: 12,
    fontSize: 10,
    fontWeight: 600,
    marginTop: 8,
    textAlign: 'center',
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 600,
    color: '#6b7280',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  clientName: {
    fontSize: 12,
    fontWeight: 600,
    color: '#111827',
  },
  clientInfo: {
    fontSize: 10,
    color: '#4b5563',
    marginTop: 2,
  },
  dateLabel: {
    fontSize: 9,
    color: '#6b7280',
    textTransform: 'uppercase',
  },
  dateValue: {
    fontSize: 11,
    fontWeight: 600,
    color: '#111827',
    marginTop: 2,
    marginBottom: 12,
  },
  table: {
    marginBottom: 30,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 8,
    marginBottom: 8,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    paddingVertical: 10,
  },
  colDescription: {
    flex: 3,
  },
  colQty: {
    flex: 1,
    textAlign: 'right',
  },
  colRate: {
    flex: 1,
    textAlign: 'right',
  },
  colAmount: {
    flex: 1,
    textAlign: 'right',
  },
  headerText: {
    fontSize: 9,
    fontWeight: 600,
    color: '#6b7280',
    textTransform: 'uppercase',
  },
  cellText: {
    fontSize: 10,
    color: '#374151',
  },
  cellTextBold: {
    fontSize: 10,
    fontWeight: 600,
    color: '#111827',
  },
  totals: {
    alignItems: 'flex-end',
    marginBottom: 30,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 200,
    paddingVertical: 4,
  },
  totalLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 600,
    color: '#111827',
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 200,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: '#e5e7eb',
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: '#111827',
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: 700,
    color: '#4f46e5',
  },
  notes: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 20,
    marginBottom: 30,
  },
  notesTitle: {
    fontSize: 9,
    fontWeight: 600,
    color: '#6b7280',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  notesText: {
    fontSize: 10,
    color: '#4b5563',
    lineHeight: 1.5,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    right: 40,
    textAlign: 'center',
  },
  footerText: {
    fontSize: 9,
    color: '#9ca3af',
    marginBottom: 8,
  },
  footerBrand: {
    fontSize: 8,
    color: '#9ca3af',
  },
});

const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

interface InvoicePDFProps {
  invoice: Invoice;
  settings: UserSettings;
}

export function InvoicePDF({ invoice, settings }: InvoicePDFProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.businessName}>{settings.businessName}</Text>
            <Text style={styles.businessInfo}>{settings.businessEmail}</Text>
            {settings.businessPhone && (
              <Text style={styles.businessInfo}>{settings.businessPhone}</Text>
            )}
            {settings.businessAddress && (
              <Text style={styles.businessInfo}>{settings.businessAddress}</Text>
            )}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.invoiceNumber}>{invoice.invoiceNumber}</Text>
            <Text style={styles.statusBadge}>
              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
            </Text>
          </View>
        </View>

        {/* Bill To & Dates */}
        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>Bill To</Text>
            <Text style={styles.clientName}>{invoice.client?.name}</Text>
            {invoice.client?.email && (
              <Text style={styles.clientInfo}>{invoice.client.email}</Text>
            )}
            {invoice.client?.phone && (
              <Text style={styles.clientInfo}>{invoice.client.phone}</Text>
            )}
            {invoice.client?.company && (
              <Text style={styles.clientInfo}>{invoice.client.company}</Text>
            )}
            {invoice.client?.address && (
              <Text style={styles.clientInfo}>{invoice.client.address}</Text>
            )}
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.dateLabel}>Issue Date</Text>
            <Text style={styles.dateValue}>{formatDate(invoice.issueDate)}</Text>
            <Text style={styles.dateLabel}>Due Date</Text>
            <Text style={styles.dateValue}>{formatDate(invoice.dueDate)}</Text>
          </View>
        </View>

        {/* Line Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerText, styles.colDescription]}>Description</Text>
            <Text style={[styles.headerText, styles.colQty]}>Qty</Text>
            <Text style={[styles.headerText, styles.colRate]}>Rate</Text>
            <Text style={[styles.headerText, styles.colAmount]}>Amount</Text>
          </View>
          {invoice.lineItems.map((item) => (
            <View key={item.id} style={styles.tableRow}>
              <Text style={[styles.cellText, styles.colDescription]}>{item.description}</Text>
              <Text style={[styles.cellText, styles.colQty]}>{item.quantity}</Text>
              <Text style={[styles.cellText, styles.colRate]}>
                {formatCurrency(item.rate, settings.currency)}
              </Text>
              <Text style={[styles.cellTextBold, styles.colAmount]}>
                {formatCurrency(item.amount, settings.currency)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>
              {formatCurrency(invoice.subtotal, settings.currency)}
            </Text>
          </View>
          {invoice.taxRate > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tax ({invoice.taxRate}%)</Text>
              <Text style={styles.totalValue}>
                {formatCurrency(invoice.taxAmount, settings.currency)}
              </Text>
            </View>
          )}
          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalLabel}>Total</Text>
            <Text style={styles.grandTotalValue}>
              {formatCurrency(invoice.total, settings.currency)}
            </Text>
          </View>
        </View>

        {/* Notes */}
        {invoice.notes && (
          <View style={styles.notes}>
            <Text style={styles.notesTitle}>Notes</Text>
            <Text style={styles.notesText}>{invoice.notes}</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Thank you for your business!</Text>
          <Text style={styles.footerBrand}>
            © 2026 VibeInvoice powered by VibeCaaS.com a division of NeuralQuantum.ai LLC
          </Text>
        </View>
      </Page>
    </Document>
  );
}
