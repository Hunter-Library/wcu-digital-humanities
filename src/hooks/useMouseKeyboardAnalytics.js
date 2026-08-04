"use client"

import { useEffect, useRef } from "react"
import { saveAnalyticsData } from "@/lib/actions";

const WRITE_INTERVAL = 5000;
const MAX_QUEUE_SIZE = 25;

export function useMouseKeyboardAnalytics() {
    const sessionId = useRef(crypto.randomUUID());
    const queue = useRef([]);
    const timeOfLastActivity = useRef(null);

    useEffect(() => {
        async function write_db() {
            if (!queue.current.length) return;

            // Return everything from queue to events array and clear queue.
            const events = queue.current.splice(0);

            await saveAnalyticsData(
                sessionId.current,
                events
            );
        }

            let doRecord = true;

            function recordEvent(eventType) {
                const currentTime = performance.now();

                if (timeOfLastActivity.current !== null) {
                    queue.current.push({
                        eventType: eventType,
                        deltaMs: currentTime - timeOfLastActivity.current
                    });
                }

                timeOfLastActivity.current = currentTime;

                if (queue.current.length >= MAX_QUEUE_SIZE) {
                    write_db();
                }
            }

            function logMouseEvent() {
                if(doRecord) {
                    recordEvent("mouse");
                }
            }

            function logKeyboardEvent() {
                if(doRecord) {
                    recordEvent("keyboard");
                }
            }

            function handleVisibilityChange() {
                doRecord = !document.hidden;
            }

            window.addEventListener("click", logMouseEvent);
            window.addEventListener("scroll", logMouseEvent);
            window.addEventListener("pointerdown", logMouseEvent);

            window.addEventListener("keydown", logKeyboardEvent);

            document.addEventListener("visibilitychange", handleVisibilityChange);

            const saveAtInterval = setInterval(write_db, WRITE_INTERVAL);

        return () => {
            window.removeEventListener("click", logMouseEvent);
            window.removeEventListener("scroll", logMouseEvent);
            window.removeEventListener("pointerdown", logMouseEvent);
            window.removeEventListener("keydown", logKeyboardEvent);

            document.removeEventListener("visibilitychange", handleVisibilityChange);

            clearInterval(saveAtInterval);

            write_db();
        }
    }, []);
}
