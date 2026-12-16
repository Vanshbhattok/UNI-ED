"use client";

import React from "react";
import { motion } from "motion/react";
import SpotlightCard, { type SpotlightCardProps } from "@/components/SpotlightCard";
import Aurora, { type AuroraProps } from "@/components/Aurora";
import { useTheme } from "@/components/theme/ThemeProvider";

export function MotionFadeUp({
    children,
    delay = 0,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function ThemedSpotlightCard({
    children,
    className = "",
    spotlightColor,
    ...rest
}: SpotlightCardProps) {
    const { theme } = useTheme();
    const resolvedTheme = theme === "dark" ? "dark" : "light";
    const resolvedColor =
        spotlightColor ?? (resolvedTheme === "dark" ? "rgba(59, 130, 246, 0.35)" : "rgba(37, 99, 235, 0.18)");

    return (
        <SpotlightCard
            theme={resolvedTheme}
            spotlightColor={resolvedColor}
            className={className}
            {...rest}
        >
            {children}
        </SpotlightCard>
    );
}

export function ThemedAurora(props: AuroraProps) {
    const { theme } = useTheme();
    const isLight = theme === "light";

    return (
        <Aurora
            colorStops={
                isLight
                    ? ["#3B82F6", "#6366F1", "#06B6D4"]
                    : ["#1D4ED8", "#7C3AED", "#0EA5E9"]
            }
            lightMode={isLight}
            opacity={isLight ? 0.35 : 0.72}
            amplitude={1.15}
            blend={0.55}
            speed={0.8}
            {...props}
        />
    );
}
