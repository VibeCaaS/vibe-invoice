'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FileText,
  Users,
  PlusCircle,
  Settings,
  Receipt,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Invoices', href: '/invoices', icon: FileText },
  { name: 'New Invoice', href: '/invoices/new', icon: PlusCircle },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-gray-900">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 px-6 border-b border-gray-800">
          <Receipt className="w-8 h-8 text-indigo-500" />
          <span className="text-xl font-bold text-white">VibeInvoice</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Pricing Badge */}
        <div className="px-4 py-4 border-t border-gray-800">
          <div className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 p-4">
            <p className="text-white font-medium">Pro Plan</p>
            <p className="text-2xl font-bold text-white">$12.99<span className="text-sm font-normal">/mo</span></p>
            <p className="text-indigo-200 text-xs mt-1">Unlimited invoices & clients</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
