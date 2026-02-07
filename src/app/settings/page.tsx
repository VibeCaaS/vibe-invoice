'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { getSettings, saveSettings } from '@/lib/storage';
import { UserSettings } from '@/types';
import { Save, Building2, CreditCard } from 'lucide-react';

const currencyOptions = [
  { value: 'USD', label: 'USD - US Dollar' },
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'GBP', label: 'GBP - British Pound' },
  { value: 'CAD', label: 'CAD - Canadian Dollar' },
  { value: 'AUD', label: 'AUD - Australian Dollar' },
  { value: 'JPY', label: 'JPY - Japanese Yen' },
  { value: 'CHF', label: 'CHF - Swiss Franc' },
  { value: 'INR', label: 'INR - Indian Rupee' },
];

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState<UserSettings>({
    businessName: '',
    businessEmail: '',
    businessPhone: '',
    businessAddress: '',
    currency: 'USD',
    defaultTaxRate: 0,
  });

  useEffect(() => {
    setMounted(true);
    setFormData(getSettings());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Customize your invoice settings and business information</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Information */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Building2 className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Business Information</h2>
              <p className="text-sm text-gray-500">This information will appear on your invoices</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Business Name"
              id="businessName"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              placeholder="Your Company Name"
            />
            <Input
              label="Business Email"
              id="businessEmail"
              type="email"
              value={formData.businessEmail}
              onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
              placeholder="billing@yourcompany.com"
            />
            <Input
              label="Business Phone"
              id="businessPhone"
              type="tel"
              value={formData.businessPhone || ''}
              onChange={(e) => setFormData({ ...formData, businessPhone: e.target.value })}
              placeholder="+1 (555) 123-4567"
            />
            <div className="md:col-span-2">
              <Input
                label="Business Address"
                id="businessAddress"
                value={formData.businessAddress || ''}
                onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
                placeholder="123 Main St, Suite 100, City, State 12345"
              />
            </div>
          </div>
        </Card>

        {/* Invoice Settings */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-100 rounded-lg">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Invoice Settings</h2>
              <p className="text-sm text-gray-500">Default settings for new invoices</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Currency"
              id="currency"
              options={currencyOptions}
              value={formData.currency}
              onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
            />
            <Input
              label="Default Tax Rate (%)"
              id="defaultTaxRate"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={formData.defaultTaxRate}
              onChange={(e) => setFormData({ ...formData, defaultTaxRate: parseFloat(e.target.value) || 0 })}
              placeholder="0"
            />
          </div>
        </Card>

        {/* Pricing */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Current Plan</h2>
              <p className="text-sm text-gray-500">You&apos;re on the Pro plan with unlimited features</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-indigo-600">$12.99<span className="text-sm font-normal text-gray-500">/mo</span></div>
              <p className="text-sm text-green-600 font-medium">Active</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Invoices</p>
                <p className="font-semibold text-gray-900">Unlimited</p>
              </div>
              <div>
                <p className="text-gray-500">Clients</p>
                <p className="font-semibold text-gray-900">Unlimited</p>
              </div>
              <div>
                <p className="text-gray-500">PDF Export</p>
                <p className="font-semibold text-gray-900">Included</p>
              </div>
              <div>
                <p className="text-gray-500">Support</p>
                <p className="font-semibold text-gray-900">Priority</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <Button type="submit">
            <Save className="w-4 h-4 mr-2" />
            Save Settings
          </Button>
          {saved && (
            <span className="text-sm text-green-600 font-medium">
              ✓ Settings saved successfully!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
