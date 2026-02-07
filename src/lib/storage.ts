import { Client, Invoice, UserSettings } from '@/types';

const STORAGE_KEYS = {
  CLIENTS: 'vibeinvoice_clients',
  INVOICES: 'vibeinvoice_invoices',
  SETTINGS: 'vibeinvoice_settings',
  INVOICE_COUNTER: 'vibeinvoice_counter',
};

// Clients
export function getClients(): Client[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.CLIENTS);
  return data ? JSON.parse(data) : [];
}

export function saveClients(clients: Client[]): void {
  localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
}

export function getClientById(id: string): Client | undefined {
  return getClients().find(c => c.id === id);
}

export function addClient(client: Client): void {
  const clients = getClients();
  clients.push(client);
  saveClients(clients);
}

export function updateClient(client: Client): void {
  const clients = getClients();
  const index = clients.findIndex(c => c.id === client.id);
  if (index !== -1) {
    clients[index] = client;
    saveClients(clients);
  }
}

export function deleteClient(id: string): void {
  const clients = getClients().filter(c => c.id !== id);
  saveClients(clients);
}

// Invoices
export function getInvoices(): Invoice[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.INVOICES);
  const invoices: Invoice[] = data ? JSON.parse(data) : [];
  // Attach client data
  const clients = getClients();
  return invoices.map(inv => ({
    ...inv,
    client: clients.find(c => c.id === inv.clientId),
  }));
}

export function saveInvoices(invoices: Invoice[]): void {
  // Remove client object before saving
  const toSave = invoices.map(({ client, ...rest }) => rest);
  localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(toSave));
}

export function getInvoiceById(id: string): Invoice | undefined {
  return getInvoices().find(i => i.id === id);
}

export function addInvoice(invoice: Invoice): void {
  const invoices = getInvoices();
  invoices.push(invoice);
  saveInvoices(invoices);
}

export function updateInvoice(invoice: Invoice): void {
  const invoices = getInvoices();
  const index = invoices.findIndex(i => i.id === invoice.id);
  if (index !== -1) {
    invoices[index] = invoice;
    saveInvoices(invoices);
  }
}

export function deleteInvoice(id: string): void {
  const invoices = getInvoices().filter(i => i.id !== id);
  saveInvoices(invoices);
}

// Invoice Counter
export function getNextInvoiceNumber(): string {
  if (typeof window === 'undefined') return 'INV-0001';
  const counter = parseInt(localStorage.getItem(STORAGE_KEYS.INVOICE_COUNTER) || '0', 10) + 1;
  localStorage.setItem(STORAGE_KEYS.INVOICE_COUNTER, counter.toString());
  return `INV-${counter.toString().padStart(4, '0')}`;
}

// Settings
export function getSettings(): UserSettings {
  if (typeof window === 'undefined') {
    return {
      businessName: 'Your Business',
      businessEmail: 'you@example.com',
      currency: 'USD',
      defaultTaxRate: 0,
    };
  }
  const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return data ? JSON.parse(data) : {
    businessName: 'Your Business',
    businessEmail: 'you@example.com',
    currency: 'USD',
    defaultTaxRate: 0,
  };
}

export function saveSettings(settings: UserSettings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}
