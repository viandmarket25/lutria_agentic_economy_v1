import { DateTime } from 'luxon';

export function drawMarketSessionsOnCanvas({
    ctx,
    canvas,
    visibleStart,
    visibleEnd,
    pixelOffset = 0, // Add this parameter for scrolling
    timezone = 'UTC',
    showGlobalMarkets = true,
    priceToY = (price) => price
}) {

    // Define market sessions with improved colors and labels
    const sessions = showGlobalMarkets ? [
        {
            name: 'SYD', // Shorter label
            color: 'rgba(65, 105, 225, 0.15)',
            timezone: 'Australia/Sydney',
            startTime: { hour: 10, minute: 0 },
            endTime: { hour: 16, minute: 0 },
            labelColor: '#4169E1' // Matching but more opaque
        },
        {
            name: 'TKO',
            color: 'rgba(220, 20, 60, 0.15)',
            timezone: 'Asia/Tokyo',
            startTime: { hour: 9, minute: 0 },
            endTime: { hour: 15, minute: 0 },
            labelColor: '#DC143C'
        },
        {
            name: 'LDN',
            color: 'rgba(0, 100, 0, 0.15)',
            timezone: 'Europe/London',
            startTime: { hour: 8, minute: 0 },
            endTime: { hour: 16, minute: 0 },
            labelColor: '#006400'
        },
        {
            name: 'NYC',
            color: 'rgba(255, 165, 0, 0.15)',
            timezone: 'America/New_York',
            startTime: { hour: 9, minute: 30 },
            endTime: { hour: 16, minute: 0 },
            labelColor: '#FFA500'
        }
    ] : [
        // Your original sessions with improved labels
        {
            name: 'PRE',
            color: 'rgba(100, 100, 255, 0.15)',
            startTime: { hour: 4, minute: 0 },
            endTime: { hour: 9, minute: 30 },
            labelColor: '#6464FF'
        },
        {
            name: 'RTH',
            color: 'rgba(100, 255, 100, 0.15)',
            startTime: { hour: 9, minute: 30 },
            endTime: { hour: 16, minute: 0 },
            labelColor: '#64FF64'
        },
        {
            name: 'AH',
            color: 'rgba(255, 100, 100, 0.15)',
            startTime: { hour: 16, minute: 0 },
            endTime: { hour: 20, minute: 0 },
            labelColor: '#FF6464'
        }
    ];

    // Convert input times to DateTime objects
    const parseTime = (time) => {
        if (typeof time === 'number') return DateTime.fromMillis(time);
        if (time instanceof DateTime) return time;
        if (typeof time === 'string') return DateTime.fromISO(time);
        throw new Error('Invalid time format');
    };

    const from = parseTime(visibleStart).setZone(timezone);
    const to = parseTime(visibleEnd).setZone(timezone);

    // Calculate time scale
    const totalMs = to.diff(from).as('milliseconds');
    const pxPerMs = canvas.width / totalMs;

    // Draw each session
    sessions.forEach(session => {
        const sessionTz = session.timezone || timezone;
        
        // Calculate first visible day
        let currentDay = from.startOf('day');
        
        while (currentDay <= to) {
            const sessionStart = currentDay.setZone(sessionTz).set(session.startTime).setZone(timezone);
            const sessionEnd = currentDay.setZone(sessionTz).set(session.endTime).setZone(timezone);
            
            // Calculate positions with pixel offset for scrolling
            const sessionStartPx = (sessionStart - from) * pxPerMs + pixelOffset;
            const sessionEndPx = (sessionEnd - from) * pxPerMs + pixelOffset;
            const sessionWidth = sessionEndPx - sessionStartPx;

            // Only draw if visible
            if (sessionEndPx > 0 && sessionStartPx < canvas.width) {
                // Draw session background
                ctx.fillStyle = session.color;
                ctx.fillRect(sessionStartPx, 0, sessionWidth, canvas.height);
                
                // Draw label (only if enough space and not clipped)
                if (sessionWidth > 30 && sessionStartPx + 30 < canvas.width && sessionStartPx > -30) {
                    ctx.fillStyle = session.labelColor;
                    ctx.font = 'bold 10px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText(
                        session.name,
                        Math.max(5, sessionStartPx + 5), // Don't draw too close to edge
                        12 // Fixed vertical position
                    );
                }
            }
            
            // Move to next day
            currentDay = currentDay.plus({ days: 1 });
        }
    });
}