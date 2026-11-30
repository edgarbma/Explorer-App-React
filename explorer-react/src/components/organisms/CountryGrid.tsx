// src/components/organisms/CountryGrid.tsx
import type { JSX } from 'react';
import { CountryCard } from '../molecules/CountryCard';
import type { Country } from '../../types/country';

export interface CountryGridProps {
    countries: Country[];
    loading?: boolean;
    error?: string | null;
    onClearFilters?: () => void;
    }

    export function CountryGrid({
    countries,
    loading = false,
    error = null,
    onClearFilters,
    }: CountryGridProps): JSX.Element {
    if (loading) {
        return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400">
            <div className="w-10 h-10 border-4 border-slate-300 dark:border-slate-700 border-t-slate-900 dark:border-t-white rounded-full animate-spin mb-4" />
            <p className="text-sm font-medium">Cargando países...</p>
        </div>
        );
    }

    if (error) {
        return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl p-8 text-center max-w-md mx-auto">
            <p className="text-red-700 dark:text-red-400 font-semibold text-sm mb-2">
                No se pudieron cargar los países
            </p>
            <p className="text-red-600/80 dark:text-red-400/70 text-xs">{error}</p>
            </div>
        </div>
        );
    }

    if (countries.length === 0 && onClearFilters) {
        return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-10 text-center shadow-sm border border-slate-200/60 dark:border-slate-800 max-w-md mx-auto">
            <p className="text-slate-800 dark:text-white font-bold text-base mb-1">
                No se encontraron países
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-xs mb-5">
                Intenta con otro término de búsqueda o cambia la región seleccionada.
            </p>
            <button
                type="button"
                onClick={onClearFilters}
                className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold rounded-full hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors cursor-pointer"
            >
                Limpiar filtros
            </button>
            </div>
        </div>
        );
    }

    return (
        <div className="min-h-[60vh] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {countries.map((country, index) => (
            <CountryCard
            key={country.code}
            country={country}
            isInitiallyVisible={index < 4}
            />
        ))}
        </div>
    );
}