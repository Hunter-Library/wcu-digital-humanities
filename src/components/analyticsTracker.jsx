"use client"

import { useMouseKeyboardAnalytics } from "@/hooks/useMouseKeyboardAnalytics";

export default function AnalyticsTracker() {
    useMouseKeyboardAnalytics();

    return null;
}
