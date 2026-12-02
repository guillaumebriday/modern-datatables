import TodoForm from '@/components/TodoForm';
import AppLayout from '@/layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout title="Create todo">
            <div className="mt-4 pt-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900">New Todo</h3>
            </div>

            <TodoForm />
        </AppLayout>
    );
}
