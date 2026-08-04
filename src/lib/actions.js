"use server"

import db from "./database"

const insert = db.prepare(`
    INSERT INTO events (
        session_id,
        event_type,
        delta_ms
    )
    VALUES (
        @sessionId,
        @eventType,
        @deltaMs
    )
`);

export async function saveAnalyticsData(sessionId, events) {
    const transaction = db.transaction(() => {
        for (const event of events) {
            insert.run({
                sessionId,
                eventType: event.eventType,
                deltaMs: Math.round(event.deltaMs)
            });
        }
    });

    transaction();
}
