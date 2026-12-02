import { Form, InfiniteScroll, Link } from '@inertiajs/react';

import Badge from '@/components/Badge';
import NoContent from '@/components/NoContent';
import Spinner from '@/components/Spinner';
import TimeAgo from '@/components/TimeAgo';
import TodoForm from '@/components/TodoForm';
import AppLayout from '@/layouts/AppLayout';
import type { Comment, CursorPaginator, Todo } from '@/types';

interface Props {
    todo: Todo;
    comments_count: number;
    comments: CursorPaginator<Comment>;
}

export default function Edit({ todo, comments_count, comments }: Props) {
    return (
        <AppLayout title="Edit todo">
            <div className="mt-4 pt-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Editing Todo</h3>
            </div>

            <TodoForm todo={todo} />

            <h3 className="mt-12 mb-4 flex items-center gap-2 text-lg leading-6 font-medium text-gray-900">
                Comments <Badge value={comments_count} variant="info" />
            </h3>

            <CommentForm todo={todo} />

            {comments.data.length > 0 ? (
                <InfiniteScroll data="comments" preserveUrl buffer={300} loading={() => <Spinner />}>
                    {comments.data.map((comment) => (
                        <CommentItem key={comment.id} comment={comment} />
                    ))}
                </InfiniteScroll>
            ) : (
                <NoContent />
            )}
        </AppLayout>
    );
}

function CommentForm({ todo }: { todo: Todo }) {
    return (
        <Form
            action={`/todos/${todo.id}/comments`}
            method="post"
            options={{ preserveScroll: true }}
            resetOnSuccess
            className="mb-8"
        >
            {({ errors, processing }) => (
                <>
                    <label htmlFor="comment_description" className="block text-sm leading-5 font-medium text-gray-700">
                        Description
                    </label>

                    <div className="mt-1 rounded-md shadow-sm">
                        <textarea
                            id="comment_description"
                            name="description"
                            placeholder="Your comment"
                            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-300 focus:ring focus:ring-orange-200/50 ${
                                errors.description
                                    ? 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-300'
                                    : ''
                            }`}
                        />
                    </div>

                    <p className="mt-2 text-sm text-red-600">{errors.description}</p>

                    <span className="inline-flex rounded-md shadow-sm">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex justify-center rounded-md border border-transparent bg-orange-600 px-4 py-2 text-sm leading-5 font-medium text-white transition duration-150 ease-in-out hover:bg-orange-500 active:bg-orange-700 disabled:opacity-50"
                        >
                            Submit
                        </button>
                    </span>
                </>
            )}
        </Form>
    );
}

function CommentItem({ comment }: { comment: Comment }) {
    return (
        <article className="rounded-lg bg-white py-6 text-base">
            <div className="mb-2 flex items-center">
                <p className="mr-3 inline-flex items-center text-sm font-semibold text-gray-900">
                    <img
                        className="mr-2 h-6 w-6 rounded-full"
                        src="https://www.gravatar.com/avatar/20d8cf689b975dc2f26bd966284185e7?d=mp&s=80"
                        alt="Profile picture"
                    />
                    Guillaume Briday
                </p>

                <p className="text-sm text-gray-600">
                    <TimeAgo datetime={comment.created_at} />
                </p>

                <Link
                    href={`/comments/${comment.id}`}
                    method="delete"
                    as="button"
                    preserveScroll
                    onBefore={() => confirm('Are you sure?')}
                    className="ml-3 cursor-pointer"
                >
                    <span className="sr-only">Delete</span>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                    </svg>
                </Link>
            </div>

            <p className="text-gray-500">{comment.description}</p>
        </article>
    );
}
