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
              : "h-9 w-9";

    const textSize =
        size === "sm"
            ? "text-base"
            : size === "lg"
              ? "text-xl"
              : "text-lg";

    return (
        <div className="flex items-center gap-2.5 group select-none">
            <div className={`relative ${iconBox} flex items-center justify-center flex-shrink-0`}>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 opacity-85 blur-[6px] group-hover:opacity-100 transition-opacity" />
                <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`relative ${iconBox} rounded-xl`}
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="unied-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#0F172A" />
                            <stop offset="100%" stopColor="#1E1B4B" />
                        </linearGradient>
                        <linearGradient id="unied-prism" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#38BDF8" />
                            <stop offset="50%" stopColor="#6366F1" />
                            <stop offset="100%" stopColor="#3B82F6" />
                        </linearGradient>
                    </defs>
                    <rect width="40" height="40" rx="11" fill="url(#unied-bg)" />
                    <rect
                        x="0.75"
                        y="0.75"
                        width="38.5"
                        height="38.5"
                        rx="10.25"
                        stroke="url(#unied-prism)"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                    />
                    {/* Futuristic orbital U-prism + neural spark */}
                    <path
                        d="M12.5 13V21.5C12.5 25.6421 15.8579 29 20 29C24.1421 29 27.5 25.6421 27.5 21.5V13"
                        stroke="url(#unied-prism)"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M17 14.5L20 11L23 14.5L20 18L17 14.5Z"
                        fill="#38BDF8"
                    />
                    <circle cx="20" cy="23.5" r="2" fill="#E0F2FE" />
                </svg>
            </div>

            {showWordmark && (
                <div className="flex flex-col">
                    <span className={`font-bold ${textSize} tracking-tight leading-none text-gray-950 dark:text-white`}>
                        Uni<span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent">Ed</span>
                    </span>
                    {subtitle && (
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold tracking-widest uppercase mt-1">
                            {subtitle}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
