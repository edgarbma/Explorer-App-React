// src/components/RouteLoading.tsx
import type { ReactElement } from 'react';

export function RouteLoading(): ReactElement {
    return (
        <div
        role="status"
        aria-live="polite"
        className="flex min-h-48 flex-1 flex-col items-center justify-center p-8 text-slate-600 dark:text-slate-300"
        >
        <div className="w-8 h-8 border-4 border-slate-300 dark:border-slate-700 border-t-orange-500 rounded-full animate-spin mb-3" />
        <p className="text-base font-medium">Cargando página…</p>
        </div>
    );
}