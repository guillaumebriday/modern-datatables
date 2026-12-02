import { useEffect, useState } from 'react';

const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
    ['second', 1],
];

const format = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function relative(date: Date): string {
    const seconds = Math.round((date.getTime() - Date.now()) / 1000);
    const [unit, size] = units.find(([, size]) => Math.abs(seconds) >= size) ?? units[units.length - 1];

    return format.format(Math.round(seconds / size), unit);
}

export default function TimeAgo({ datetime }: { datetime: string }) {
    const date = new Date(datetime);
    const [label, setLabel] = useState(() => relative(date));

    useEffect(() => {
        const timer = setInterval(() => setLabel(relative(new Date(datetime))), 30_000);

        return () => clearInterval(timer);
    }, [datetime]);

    return (
        <time dateTime={datetime} title={date.toLocaleString()}>
            {label}
        </time>
    );
}
