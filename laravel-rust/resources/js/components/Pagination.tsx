import { Link } from '@inertiajs/react';

import type { Paginator } from '@/types';

const pageClass =
    'relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm leading-5 font-medium text-gray-700 transition duration-150 ease-in-out hover:text-gray-500 active:bg-gray-100';
const linkClass =
    'relative -ml-px inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm leading-5 font-medium text-gray-700 transition duration-150 ease-in-out hover:bg-orange-100 hover:text-orange-800 focus:z-10 active:bg-gray-100';
const arrowClass =
    'border border-gray-300 bg-white px-2 py-2 text-sm leading-5 font-medium text-gray-500 transition duration-150 ease-in-out hover:text-gray-400 focus:z-10 active:bg-gray-100';

function Chevron({ direction }: { direction: 'left' | 'right' }) {
    return (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={direction === 'left' ? 'M15.75 19.5 8.25 12l7.5-7.5' : 'm8.25 4.5 7.5 7.5-7.5 7.5'}
            />
        </svg>
    );
}

export default function Pagination<T>({ paginator }: { paginator: Paginator<T> }) {
    const pages = paginator.links.slice(1, -1);
    const prev = paginator.prev_page_url;
    const next = paginator.next_page_url;

    return (
        <nav className="mt-12 flex items-center justify-between py-3" role="navigation">
            <div className="flex flex-1 justify-between sm:hidden">
                {prev ? (
                    <Link href={prev} className={pageClass} aria-label="previous">
                        Previous
                    </Link>
                ) : (
                    <div />
                )}

                {next ? (
                    <Link href={next} className={pageClass} aria-label="next">
                        Next
                    </Link>
                ) : (
                    <div />
                )}
            </div>

            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <p className="text-sm leading-5 text-gray-700">
                    Showing <span className="font-medium">{paginator.from}</span> to{' '}
                    <span className="font-medium">{paginator.to}</span> of{' '}
                    <span className="font-medium">{paginator.total}</span> results
                </p>

                <span className="relative z-0 inline-flex shadow-sm">
                    {prev ? (
                        <Link href={prev} className={`${arrowClass} rounded-l-md`} aria-label="previous">
                            <Chevron direction="left" />
                        </Link>
                    ) : (
                        <div className={`${arrowClass} rounded-l-md`}>
                            <Chevron direction="left" />
                        </div>
                    )}

                    {pages.map((link, index) =>
                        link.url ? (
                            <Link
                                key={index}
                                href={link.url}
                                className={`${linkClass} ${link.active ? 'bg-orange-100 text-orange-800' : ''}`}
                                aria-current={link.active ? 'page' : undefined}
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <span key={index} className={linkClass}>
                                &hellip;
                            </span>
                        ),
                    )}

                    {next ? (
                        <Link href={next} className={`${arrowClass} -ml-px rounded-r-md`} aria-label="next">
                            <Chevron direction="right" />
                        </Link>
                    ) : (
                        <div className={`${arrowClass} -ml-px rounded-r-md`}>
                            <Chevron direction="right" />
                        </div>
                    )}
                </span>
            </div>
        </nav>
    );
}
