const variants = {
    secondary: 'bg-gray-100 text-gray-800 ring-gray-200',
    info: 'bg-orange-100 text-orange-800 ring-orange-200',
};

export default function Badge({ value, variant }: { value: number; variant: keyof typeof variants }) {
    return (
        <span
            className={`inline-block rounded-md px-2 py-1 text-center align-middle text-xs font-semibold ring-1 ring-inset ${variants[variant]}`}
        >
            {value}
        </span>
    );
}
