// src/routes/AppRoutes.tsx
import { lazy, Suspense, type ReactElement, type ReactNode } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { RouteLoading } from '../components/RouteLoading';

const HomePage = lazy(() =>
    import('../pages/HomePage').then((module) => ({
        default: module.HomePage,
    }))
    );

    const CountryDetailPage = lazy(() =>
    import('../pages/CountryDetailPage').then((module) => ({
        default: module.CountryDetailPage,
    }))
    );

    export interface AppRoutesProps {
    navigationBar: ReactNode;
    }

    export function AppRoutes({ navigationBar }: AppRoutesProps): ReactElement {
    return (
        <Suspense fallback={<RouteLoading />}>
        <Routes>
            <Route
            path="/"
            element={
                <div className="min-h-screen bg-[#eef1f6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans flex flex-col justify-between transition-colors duration-300">
                <HomePage navigation={navigationBar} />

                <footer className="px-8 py-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
                    <div>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">Explorer App</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                        © 2026 Explorer App. Data provided by REST Countries.
                    </p>
                    </div>
                    <div className="flex space-x-6 text-slate-600 dark:text-slate-400 font-medium">
                    <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                        Documentation
                    </Link>
                    <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                        Source Code
                    </Link>
                    <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                        Privacy
                    </Link>
                    </div>
                </footer>
                </div>
            }
            />
            <Route path="/country/:code" element={<CountryDetailPage />} />
        </Routes>
        </Suspense>
    );
}