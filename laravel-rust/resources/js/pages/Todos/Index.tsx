import { Link, router } from '@inertiajs/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import Badge from '@/components/Badge';
import NoContent from '@/components/NoContent';
import Pagination from '@/components/Pagination';
import AppLayout from '@/layouts/AppLayout';
import type { Paginator, Todo } from '@/types';

interface Filters {
    description: string | null;
    completed: boolean | null;
    sort: string;
}

interface Props {
    todos: Paginator<Todo>;
    filters: Filters;
    counts: { all: number; completed: number; in_progress: number };
}

function todosUrl(filters: Partial<Filters>): string {
    const params = new URLSearchParams();

    if (filters.description) params.set('description', filters.description);
    if (filters.completed !== null && filters.completed !== undefined)
        params.set('completed', String(filters.completed));
    if (filters.sort && filters.sort !== '-created_at') params.set('sort', filters.sort);

    const query = params.toString();

    return query ? `/todos?${query}` : '/todos';
}

export default function Index({ todos, filters, counts }: Props) {
    return (
        <AppLayout title="Todos">
            <div className="bg-white">
                <div className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                    <div className="text-center">
                        <h1 className="mt-1 text-4xl leading-10 font-extrabold text-gray-900 sm:text-5xl sm:leading-none sm:tracking-tight lg:text-6xl">
                            Modern Datatables
                        </h1>

                        <p className="mx-auto mt-5 max-w-xl text-xl leading-7 text-gray-500">
                            This demo is build with{' '}
                            <a href="https://laravel.com/rust" className="underline hover:text-gray-900">
                                Laravel for Rust
                            </a>{' '}
                            and{' '}
                            <a href="https://inertiajs.com/" className="underline hover:text-gray-900">
                                Inertia
                            </a>
                            .
                        </p>

                        <p className="mx-auto mt-5 max-w-xl text-xl leading-7 text-gray-500">
                            Why this project? Find out more on{' '}
                            <a
                                href="https://github.com/guillaumebriday/modern-datatables"
                                className="underline hover:text-gray-900"
                            >
                                Github
                            </a>
                            .
                        </p>
                    </div>
                </div>
            </div>

            <div className="gap-4 space-y-3 pb-5 sm:flex sm:items-center sm:justify-between sm:space-y-0">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Todos</h3>

                <span className="rounded-md shadow-sm">
                    <Link
                        href="/todos/create"
                        className="inline-flex items-center rounded-md border border-transparent bg-orange-600 px-4 py-2 text-sm leading-5 font-medium text-white transition duration-150 ease-in-out hover:bg-orange-500 active:bg-orange-700"
                    >
                        Create todo
                    </Link>
                </span>
            </div>

            <Search filters={filters} />

            <Tabs filters={filters} counts={counts} />

            {todos.data.length > 0 ? (
                <>
                    <div className="flex flex-col">
                        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                            <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                <div className="overflow-hidden border-b border-gray-200 shadow sm:rounded-lg">
                                    <table className="min-w-full">
                                        <thead>
                                            <tr>
                                                <HeaderCell>
                                                    <SortLink filters={filters} column="description">
                                                        Description
                                                    </SortLink>
                                                </HeaderCell>
                                                <HeaderCell>
                                                    <SortLink filters={filters} column="completed">
                                                        Completed?
                                                    </SortLink>
                                                </HeaderCell>
                                                <th className="bg-gray-50" />
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {todos.data.map((todo) => (
                                                <TodoRow key={todo.id} todo={todo} />
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Pagination paginator={todos} />
                </>
            ) : (
                <NoContent />
            )}
        </AppLayout>
    );
}

function Search({ filters }: { filters: Filters }) {
    const [description, setDescription] = useState(filters.description ?? '');
    const mounted = useRef(false);

    useEffect(() => {
        if (!mounted.current) {
            mounted.current = true;
            return;
        }

        const timer = setTimeout(() => {
            router.get(
                todosUrl({ ...filters, description }),
                {},
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, 300);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [description]);

    return (
        <form className="mb-0 flex gap-2 pb-5" onSubmit={(event) => event.preventDefault()}>
            <div className="relative rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>

                <input
                    type="search"
                    name="description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Search..."
                    className="block w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-orange-300 focus:ring focus:ring-orange-200/50"
                />
            </div>
        </form>
    );
}

function Tabs({ filters, counts }: Pick<Props, 'filters' | 'counts'>) {
    const tabs = [
        { name: 'All', completed: null, count: counts.all },
        { name: 'Completed', completed: true, count: counts.completed },
        { name: 'In progress', completed: false, count: counts.in_progress },
    ];

    return (
        <div className="mb-3 border-b border-gray-200">
            <nav className="-mb-px flex gap-8">
                {tabs.map((tab) => {
                    const active = filters.completed === tab.completed;

                    return (
                        <Link
                            key={tab.name}
                            href={todosUrl({ ...filters, completed: tab.completed })}
                            preserveState
                            replace
                            className={`flex gap-2 border-b-2 px-1 py-3 text-sm font-medium whitespace-nowrap ${
                                active
                                    ? 'border-orange-500 text-orange-600'
                                    : 'border-transparent text-gray-500 hover:border-gray-200 hover:text-gray-700'
                            }`}
                        >
                            {tab.name}
                            <Badge value={tab.count} variant={active ? 'info' : 'secondary'} />
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}

function HeaderCell({ children }: { children: ReactNode }) {
    return (
        <th className="bg-gray-50 px-6 py-3 text-left text-xs leading-4 font-medium tracking-wider text-gray-500 uppercase">
            {children}
        </th>
    );
}

function SortLink({ filters, column, children }: { filters: Filters; column: string; children: ReactNode }) {
    const descending = filters.sort === `-${column}`;
    const active = descending || filters.sort === column;
    const next = active && descending ? column : `-${column}`;

    let icon = 'M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9';
    if (active) icon = descending ? 'm4.5 15.75 7.5-7.5 7.5 7.5' : 'm19.5 8.25-7.5 7.5-7.5-7.5';

    return (
        <Link href={todosUrl({ ...filters, sort: next })} preserveState replace className="uppercase">
            {children}
            <svg
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="ml-2 inline h-4 w-4"
            >
                <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
            </svg>
        </Link>
    );
}

function TodoRow({ todo }: { todo: Todo }) {
    return (
        <tr className="bg-gray-50">
            <td className="px-6 py-4 text-sm leading-5 font-medium text-gray-900">{todo.description}</td>

            <td className="px-6 py-4 text-sm leading-5 whitespace-nowrap text-gray-500">
                <Link
                    href={`/todos/${todo.id}/completion`}
                    method={todo.completed ? 'delete' : 'post'}
                    as="button"
                    preserveScroll
                    preserveState
                    className={`inline-flex cursor-pointer items-center rounded-full px-2.5 py-0.5 text-xs leading-4 font-medium ${
                        todo.completed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                >
                    {String(todo.completed)}
                </Link>
            </td>

            <td className="px-6 py-4 text-right text-sm leading-5 font-medium whitespace-nowrap">
                <Link href={`/todos/${todo.id}/edit`} className="text-orange-600 hover:text-orange-900">
                    <span className="sr-only">Edit</span>
                    <svg
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="inline h-5 w-5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                        />
                    </svg>
                </Link>
            </td>
        </tr>
    );
}
