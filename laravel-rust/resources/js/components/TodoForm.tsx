import { Form, Link } from '@inertiajs/react';

import type { Todo } from '@/types';

const inputClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-300 focus:ring focus:ring-orange-200/50';
const invalidClass = 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-300';

export default function TodoForm({ todo }: { todo?: Todo }) {
    return (
        <Form action={todo ? `/todos/${todo.id}` : '/todos'} method={todo ? 'put' : 'post'}>
            {({ errors, processing }) => (
                <>
                    <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
                        <div className="sm:col-span-3">
                            <label htmlFor="description" className="block text-sm leading-5 font-medium text-gray-700">
                                Description
                            </label>

                            <div className="mt-1 rounded-md shadow-sm">
                                <input
                                    id="description"
                                    name="description"
                                    type="text"
                                    defaultValue={todo?.description}
                                    placeholder="Your description"
                                    className={`${inputClass} ${errors.description ? invalidClass : ''}`}
                                />
                            </div>

                            <p className="mt-2 text-sm text-red-600">{errors.description}</p>
                        </div>
                    </div>

                    <div className="relative mt-6 flex items-start">
                        <div className="flex h-5 items-center">
                            <input
                                id="completed"
                                name="completed"
                                type="checkbox"
                                value="true"
                                defaultChecked={todo?.completed}
                                className="rounded border-gray-300 text-orange-600 shadow-sm focus:border-orange-300 focus:ring focus:ring-orange-200/50 focus:ring-offset-0"
                            />
                        </div>

                        <div className="ml-3 text-sm leading-5">
                            <label htmlFor="completed" className="font-medium text-gray-700">
                                Completed
                            </label>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-gray-200 pt-5">
                        <div className="flex justify-end gap-3">
                            <span className="inline-flex rounded-md shadow-sm">
                                <Link
                                    href="/todos"
                                    className="rounded-md border border-gray-300 px-4 py-2 text-sm leading-5 font-medium text-gray-700 transition duration-150 ease-in-out hover:text-gray-500 active:bg-gray-50 active:text-gray-800"
                                >
                                    Back
                                </Link>
                            </span>

                            <span className="inline-flex rounded-md shadow-sm">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex justify-center rounded-md border border-transparent bg-orange-600 px-4 py-2 text-sm leading-5 font-medium text-white transition duration-150 ease-in-out hover:bg-orange-500 active:bg-orange-700 disabled:opacity-50"
                                >
                                    Save
                                </button>
                            </span>
                        </div>
                    </div>
                </>
            )}
        </Form>
    );
}
