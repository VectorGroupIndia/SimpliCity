import React from 'react';
import { Page } from '../../types';
import { ChevronRightIcon } from './Icons';

interface Crumb {
    label: string;
    page: Page | null;
}

interface BreadcrumbsProps {
    crumbs: Crumb[];
    setPage: (page: Page) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ crumbs, setPage }) => {
    return (
        <nav className="flex" aria-label="Breadcrumb">
            <ol role="list" className="flex items-center space-x-2">
                {crumbs.map((crumb, index) => (
                    <li key={crumb.label}>
                        <div className="flex items-center">
                            {index > 0 && (
                                <ChevronRightIcon className="h-5 w-5 flex-shrink-0 text-gray-400" />
                            )}
                            {crumb.page ? (
                                <button
                                    onClick={() => setPage(crumb.page as Page)}
                                    className={`ml-2 text-sm font-medium text-gray-500 hover:text-gray-700`}
                                >
                                    {crumb.label}
                                </button>
                            ) : (
                                <span className="ml-2 text-sm font-medium text-gray-700">
                                    {crumb.label}
                                </span>
                            )}
                        </div>
                    </li>
                ))}
            </ol>
        </nav>
    );
};