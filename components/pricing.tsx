'use client';

import { useState } from 'react';

import { type Currency, formatPrice, hourly, offers, usdRate } from '@/lib/pricing';

import { Card, cn } from './ui';

const currencies: { value: Currency; label: string }[] = [
  { value: 'MYR', label: 'RM' },
  { value: 'USD', label: 'USD' },
];

export function Pricing() {
  const [currency, setCurrency] = useState<Currency>('MYR');

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {currency === 'USD'
            ? `USD at RM ${usdRate.myrPerUsd} per dollar (${usdRate.asOf}), rounded.`
            : 'Prices in Malaysian ringgit.'}
        </p>
        <div
          role="group"
          aria-label="Currency"
          className="inline-flex rounded-full border border-border bg-surface p-1"
        >
          {currencies.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={currency === c.value}
              onClick={() => setCurrency(c.value)}
              className={cn(
                'min-h-9 rounded-full px-4 text-sm font-medium transition-colors',
                currency === c.value ? 'bg-accent text-bg' : 'text-muted hover:text-fg'
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {offers.map((o) => (
          <li key={o.title}>
            <Card className="flex h-full flex-col">
              <h3 className="text-xl font-semibold tracking-tight">{o.title}</h3>
              <p className="mt-3 text-pretty text-muted">{o.description}</p>
              <p className="mt-6 text-sm text-muted">From</p>
              <p className="text-3xl font-semibold tracking-tight text-accent">
                {formatPrice(o.fromMyr, currency)}
                <span className="ml-2 text-base font-normal text-muted">{o.unit}</span>
              </p>
              <dl className="mt-4 grid gap-1 border-t border-border pt-4 text-sm">
                <div className="flex gap-2">
                  <dt className="whitespace-nowrap text-muted">Usually:</dt>
                  <dd>{o.term}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="whitespace-nowrap text-muted">Based on:</dt>
                  <dd>{o.proof}</dd>
                </div>
              </dl>
            </Card>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-muted">
        {hourly.label}: <span className="font-medium text-fg">{formatPrice(hourly.fromMyr, currency)} per hour</span>.
      </p>
    </div>
  );
}
