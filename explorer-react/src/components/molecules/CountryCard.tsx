// src/components/molecules/CountryCard.tsx
import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import type { Country } from '../../types/country';

export interface CountryCardProps {
    country: Country;
    isInitiallyVisible?: boolean;
    }

    export function CountryCard({
    country,
    isInitiallyVisible = false,
    }: CountryCardProps): JSX.Element {
    return (
        <Link
        to={`/country/${country.code}`}
        className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-200/60 dark:border-slate-800 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col cursor-pointer"
        >
        {/* Contenedor con aspect-ratio fijo para evitar CLS */}
        <div className="aspect-[8\/5] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
            src={country.flags.svg}
            alt={country.flags.alt || `Bandera de ${country.names.common}`}
            width={320}
            height={200}
            loading={isInitiallyVisible ? 'eager' : 'lazy'}
            fetchPriority={isInitiallyVisible ? 'high' : 'auto'}
            onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/flag-placeholder.webp';
            }}
            className="block w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
        </div>

        {/* Información del país */}
        <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {country.names.common}
            </h3>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <li>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Población:</span>{' '}
                {country.population.toLocaleString()}
                </li>
                <li>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Región:</span>{' '}
                {country.region}
                </li>
                <li>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Capital:</span>{' '}
                {country.capital || 'N/A'}
                </li>
            </ul>
            </div>

            <span className="mt-4 inline-flex items-center text-xs font-semibold text-slate-900 dark:text-slate-200 group-hover:translate-x-1 transition-transform">
            Ver detalle →
            </span>
        </div>
        </Link>
    );
}