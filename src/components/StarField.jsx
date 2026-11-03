export default function StarField() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            {/* Left side */}
            <span className="absolute top-20 left-10 h-1.5 w-1.5 rounded-full bg-amber-200 animate-twinkle" />

            <span
                className="absolute top-40 left-20 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "2s" }}
            />

            <span
                className="absolute top-72 left-8 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "1s" }}
            />

            <span
                className="absolute bottom-60 left-16 h-1.5 w-1.5 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "0.5s" }}
            />

            <span
                className="absolute bottom-32 left-5 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "2.5s" }}
            />

            <span
                className="absolute top-1/2 left-24 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "1.5s" }}
            />

            {/* Right side */}
            <span
                className="absolute top-24 right-10 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "1s" }}
            />

            <span
                className="absolute top-48 right-20 h-1.5 w-1.5 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "2.5s" }}
            />

            <span
                className="absolute top-80 right-8 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "0.5s" }}
            />

            <span
                className="absolute bottom-48 right-16 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "2s" }}
            />

            <span
                className="absolute bottom-24 right-5 h-1.5 w-1.5 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "1.5s" }}
            />

            <span
                className="absolute top-1/2 right-24 h-1 w-1 rounded-full bg-amber-200 animate-twinkle"
                style={{ animationDelay: "3s" }}
            />
        </div>
    );
}