import React from "react";

interface UniEdLogoProps {
    size?: "sm" | "md" | "lg";
    showWordmark?: boolean;
    subtitle?: string;
}

export default function UniEdLogo({
    size = "md",
    showWordmark = true,
    subtitle,
}: UniEdLogoProps) {
    const iconBox =
        size === "sm"
            ? "h-7 w-7"
            : size === "lg"
              ? "h-10 w-10"
              : "h-8 w-8";

    const textSize =
        size === "sm"
            ? "text-[15px]"
            : size === "lg"
              ? "text-xl"
              : "text-[17px]";

    return (
        <div className="inline-flex items-center gap-2.5 group select-none">
            {/* Precision Geometric Mark (Linear / Stripe / Vercel inspired) */}
            <svg
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${iconBox} flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.03]`}
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="unied-mark-shell" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#18181B" />
                        <stop offset="100%" stopColor="#09090B" />
                    </linearGradient>
                    <linearGradient id="unied-blade-a" x1="8" y1="7" x2="22" y2="29" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#A1A1AA" />
                    </linearGradient>
                    <linearGradient id="unied-blade-b" x1="16" y1="9" x2="29" y2="28" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#60A5FA" />
                        <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                </defs>

                {/* Crisp Squircle Container */}
                <rect
                    x="0.5"
                    y="0.5"
                    width="35"
                    height="35"
                    rx="9.5"
                    fill="url(#unied-mark-shell)"
                    stroke="#FFFFFF"
                    strokeOpacity="0.14"
                />

                {/* Left Ribbon: Human / Spoken Pillar */}
                <path
                    d="M9.5 10.5L14.5 8.5V20.5C14.5 22.9853 16.5147 25 19 25L16.5 28.5C12.3579 28.5 9.5 25.3579 9.5 21V10.5Z"
                    fill="url(#unied-blade-a)"
                />

                {/* Right Interlocking Ribbon: Engineering / AI Pillar */}
                <path
                    d="M21.5 8.5L26.5 10.5V21C26.5 25.3579 23.6421 28.5 19.5 28.5L17 25C19.4853 25 21.5 22.9853 21.5 20.5V8.5Z"
                    fill="url(#unied-blade-b)"
                />

                {/* Precision Nexus Dot */}
                <circle cx="18" cy="14" r="2" fill="#FFFFFF" />
            </svg>

            {showWordmark && (
                <div className="flex flex-col">
                    <span className={`font-semibold ${textSize} tracking-[-0.03em] leading-none text-gray-950 dark:text-white`}>
                        Uni<span className="text-blue-600 dark:text-blue-400">Ed</span>
                    </span>
                    {subtitle && (
                        <span className="text-[9.5px] text-gray-500 dark:text-gray-400 font-medium tracking-[0.16em] uppercase mt-1 leading-none">
                            {subtitle}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
