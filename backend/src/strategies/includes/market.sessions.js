import { DateTime } from "luxon";

// Define sessions in their local timezones and local hours
const sessionDefs = [
    { name: "Sydney", tz: "Australia/Sydney", start: 8, end: 17 }, // 08:00-17:00 local
    { name: "Tokyo", tz: "Asia/Tokyo", start: 9, end: 18 }, // 09:00-18:00 local
    { name: "London", tz: "Europe/London", start: 8, end: 17 }, // 08:00-17:00 local
    { name: "NewYork", tz: "America/New_York", start: 8, end: 17 }  // 08:00-17:00 local
];

class MarketSessions {
    constructor() {

    }

    /**
     * Checks if the current time is within any active session (DST-aware)
     */
    getActiveSessions(nowUTC) {
        return sessionDefs.filter(session => {
            // Convert UTC time to session's local time
            const local = nowUTC.setZone(session.tz);
            const hour = local.hour;
            if (session.start < session.end) {
                return hour >= session.start && hour < session.end;
            } else {
                // Handles wrap-around sessions (not needed for these, but kept for generality)
                return hour >= session.start || hour < session.end;
            }
        }).map(session => session.name);
    }

    isTradingAllowed(options = {}, timestamp = null) {
        const {
            allowedSessions,
            disallowedSessions,
            noTradeStart,
            noTradeEnd,
            tradeOnlyStart,
            tradeOnlyEnd,
            allowedOverlaps // <-- new option: array of arrays, e.g. [['London'], ['London', 'Tokyo']]
        } = options;

        // Use provided timestamp if available, otherwise use current time
        const nowUTC = timestamp ? DateTime.fromMillis(timestamp, { zone: 'utc' }) : DateTime.utc();
        const localNow = timestamp ? DateTime.fromMillis(timestamp) : DateTime.local();

        // Debug: log current UTC and active sessions
        //console.log('nowUTC:', nowUTC.toISO(), 'localNow:', localNow.toISO());

        // 🚫 Blocked time window check
        if (noTradeStart && noTradeEnd) {
            const [startHour, startMinute] = noTradeStart.split(":").map(Number);
            const [endHour, endMinute] = noTradeEnd.split(":").map(Number);

            const start = localNow.set({ hour: startHour, minute: startMinute });
            const end = localNow.set({ hour: endHour, minute: endMinute });

            if (start < end && localNow >= start && localNow < end) {
                return false;
            } else if (start > end && (localNow >= start || localNow < end)) {
                return false;
            }
        }

        // ⏰ Only-trade window check
        if (tradeOnlyStart && tradeOnlyEnd) {
            const [startHour, startMinute] = tradeOnlyStart.split(":").map(Number);
            const [endHour, endMinute] = tradeOnlyEnd.split(":").map(Number);
            const tradeStart = localNow.set({ hour: startHour, minute: startMinute });
            const tradeEnd = localNow.set({ hour: endHour, minute: endMinute });
            if (tradeStart < tradeEnd) {
                if (localNow < tradeStart || localNow >= tradeEnd) return false;
            } else {
                // Handles overnight trade windows (e.g. 23:00 to 01:00)
                if (localNow < tradeStart && localNow >= tradeEnd) return false;
            }
        }

        // 🌍 Active session check
        const activeSessions = this.getActiveSessions(nowUTC);
        //console.log('Active sessions:', activeSessions);

        if (disallowedSessions && disallowedSessions.some(s => activeSessions.includes(s))) {
            return false;
        }

        if (allowedSessions && !allowedSessions.some(s => activeSessions.includes(s))) {
            return false;
        }

        // Only allow if overlap is in allowedOverlaps (if provided)
        if (allowedOverlaps && allowedOverlaps.length > 0) {
            // Compare as sets for exact match
            const activeSet = new Set(activeSessions);
            const isAllowed = allowedOverlaps.some(overlapArr => {
                if (overlapArr.length !== activeSessions.length) return false;
                return overlapArr.every(s => activeSet.has(s));
            });
            if (!isAllowed) return false;
        }

        // Only allow if exactly one session is active and it is allowed
        if (allowedSessions) {
            if (activeSessions.length !== 1 || !allowedSessions.includes(activeSessions[0])) {
                return false;
            }
        }

        return true;
    }

    /**
     * Assigns a session name to a timestamp (returns session name or null)
     */
    getSessionName(timestamp) {
        const dt = DateTime.fromMillis(timestamp, { zone: 'utc' });
        for (const session of sessionDefs) {
            const local = dt.setZone(session.tz);
            const hour = local.hour;
            if (
                (session.start < session.end && hour >= session.start && hour < session.end) ||
                (session.start > session.end && (hour >= session.start || hour < session.end))
            ) {
                return session.name;
            }
        }
        return null;
    }

    getSessionNames(timestamp) {
        const dt = DateTime.fromMillis(timestamp, { zone: 'utc' });
        return sessionDefs
            .filter(session => {
                const local = dt.setZone(session.tz);
                const hour = local.hour;
                return (
                    (session.start < session.end && hour >= session.start && hour < session.end) ||
                    (session.start > session.end && (hour >= session.start || hour < session.end))
                );
            })
            .map(session => session.name);
    }

}

/****
 * 
 * 
 

marketSessions.isTradingAllowed({
    allowedSessions: ['London', 'NewYork'],
    allowedOverlaps: [['London'], ['London', 'Tokyo'], ['NewYork']]
}, timestamp);

This allows trading only if the active sessions are exactly ['London'], ['London', 'Tokyo'], or ['NewYork'].

 * 
 * 
 * 
 */
const marketSessions = new MarketSessions();
export default marketSessions;