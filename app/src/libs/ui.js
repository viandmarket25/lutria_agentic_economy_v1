class UI {
    constructor() { }
    shortenText(text, ilength = 20) {
        const tl = text.length;
        return tl > ilength ? `${text.substring(0, ilength)}...` : text;
    }
    formatNumber(num) {
        return new Intl.NumberFormat('en-US', {
            notation: 'compact',
            maximumFractionDigits: 2
        }).format(num);
    }
    getlockupTimeString(unlockTime) {
        const now = new Date();
        const targetDate = new Date(unlockTime);
        const diffInMs = targetDate - now;

        // If unlock time has passed or is now
        if (diffInMs <= 0) {
            return 'unlocked';
        }

        // Convert to different time units
        const diffInSeconds = Math.floor(diffInMs / 1000);
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        const diffInHours = Math.floor(diffInMinutes / 60);
        const diffInDays = Math.floor(diffInHours / 24);
        const diffInWeeks = Math.floor(diffInDays / 7);
        const diffInMonths = Math.floor(diffInDays / 30);
        const diffInYears = Math.floor(diffInDays / 365);

        // Return the largest appropriate unit
        if (diffInYears > 0) {
            return `${diffInYears} year${diffInYears === 1 ? '' : 's'}`;
        }
        if (diffInMonths > 0) {
            return `${diffInMonths} month${diffInMonths === 1 ? '' : 's'}`;
        }
        if (diffInWeeks > 0) {
            return `${diffInWeeks} week${diffInWeeks === 1 ? '' : 's'}`;
        }
        if (diffInDays > 0) {
            return `${diffInDays} day${diffInDays === 1 ? '' : 's'}`;
        }
        if (diffInHours > 0) {
            return `${diffInHours} hour${diffInHours === 1 ? '' : 's'}`;
        }
        if (diffInMinutes > 0) {
            return `${diffInMinutes} minute${diffInMinutes === 1 ? '' : 's'}`;
        }
        return `${diffInSeconds} second${diffInSeconds === 1 ? '' : 's'}`;

    }
}
const ui = new UI();
export default ui;