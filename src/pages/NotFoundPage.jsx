import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button, StudyPalLogo } from '../components/ui/index.js';

export function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-bg px-4 py-12 text-center text-ink">
      <StudyPalLogo size={36} />
      <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-secondary">
        We couldn&apos;t find that page. Head back to your daily plan or the home screen.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/app">
          <Button>Open dashboard</Button>
        </Link>
        <Link to="/">
          <Button variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
