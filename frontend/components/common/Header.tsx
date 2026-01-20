'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">Ghankar Insurance</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              pathname === '/' ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            Home
          </Link>
          <Link
            href="/admin"
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              pathname === '/admin' ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            Admin
          </Link>
          <Button asChild>
            <Link href="/submit-claim">Submit Claim</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
