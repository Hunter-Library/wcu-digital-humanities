"use client"

import { useEffect } from "react"

export function useMouseKeyboardAnalytics() {
    window.addEventListener("click", logMouseEvent);
    window.addEventListener("mousemove", logMouseEvent);

    window.addEventListener("keypress", logKeyboardEvent);

    function logMouseEvent() {

    }

    function logKeyboardEvent() {

    }

    const urlParams = useSearchParams();
    const sectionId = urlParams.get("section");

    useEffect(() => {
        if(!sectionId) {
            return;
        }
        else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [sectionId]);
}
