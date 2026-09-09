"use client"

import { useSearchParams } from "next/navigation"
import { useEffect } from "react"

export function useScrollToSection() {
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
