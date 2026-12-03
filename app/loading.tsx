/** Shown during slow client-side navigations: the intro's tile grid, quietly pulsing. */
export default function Loading() {
    return (
        <div role="status" className="flex min-h-[70vh] items-center justify-center">
            <span className="sr-only">Loading</span>
            <div className="grid grid-cols-3 gap-1" aria-hidden="true">
                {Array.from({ length: 9 }, (_, n) => (
                    <span
                        key={n}
                        className="size-3 animate-pulse rounded-[3px] bg-[#8e2620] motion-reduce:animate-none"
                        style={{ animationDelay: `${((n % 3) + Math.floor(n / 3)) * 90}ms` }}
                    />
                ))}
            </div>
        </div>
    );
}
