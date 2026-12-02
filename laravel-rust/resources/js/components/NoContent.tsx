export default function NoContent() {
    return (
        <div className="rounded-md bg-orange-50 p-4">
            <div className="flex">
                <div className="shrink-0">
                    <svg className="h-5 w-5 text-orange-400" viewBox="0 0 20 20" fill="currentColor">
                        <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>

                <div className="ml-3 flex-1 md:flex md:justify-between">
                    <p className="text-sm leading-5 text-orange-700">There is nothing here.</p>
                </div>
            </div>
        </div>
    );
}
