



const paymentTimeline = [
    {
        timestamp: new Date("2026-01-24T09:15:00").getTime(),
        recipientName: "Alice Collins",
        recipientAvatar: "https://randomuser.me/api/portraits/women/68.jpg",
        amount: 120,
        token: "USDC",
        status: "sent",
        text: "Lunch reimbursement",
    },
    {
        timestamp: new Date("2026-01-24T09:15:00").getTime(),
        recipientName: "Alice Collins",
        recipientAvatar: "https://randomuser.me/api/portraits/women/68.jpg",
        amount: 120,
        token: "PYUSD",
        status: "sent",
        text: "Lunch reimbursement",
    },
    {
        timestamp: new Date("2026-01-24T09:15:00").getTime(),
        recipientName: "Alice Collins",
        recipientAvatar: "https://randomuser.me/api/portraits/women/68.jpg",
        amount: 10.5,
        token: "SOL",
        status: "sent",
        text: "Lunch reimbursement",
    },
    {
        timestamp: new Date("2026-01-24T10:00:00").getTime(),
        recipientName: "Bob Smith",
        recipientAvatar: "https://randomuser.me/api/portraits/men/75.jpg",
        amount: 50,
        token: "USDC",
        status: "received",
        text: "Payment for shared groceries",
    },
    {
        timestamp: new Date("2026-01-24T11:30:00").getTime(),
        recipientName: "Carol Jones",
        recipientAvatar: "https://randomuser.me/api/portraits/women/45.jpg",
        amount: 250,
        token: "USDC",
        status: "claimed",
        text: "Refund for tickets",
    },
    {
        timestamp: new Date("2026-01-23T14:20:00").getTime(),
        recipientName: "David Lee",
        recipientAvatar: "https://randomuser.me/api/portraits/men/34.jpg",
        amount: 75,
        token: "USDC",
        status: "sent",
        text: "Dinner payment",
    },
    {
        timestamp: new Date("2026-01-23T16:45:00").getTime(),
        recipientName: "Emma Davis",
        recipientAvatar: "https://randomuser.me/api/portraits/women/12.jpg",
        amount: 180,
        token: "USDC",
        status: "received",
        text: "Shared ride payment",
    },
    {
        timestamp: new Date("2026-01-22T09:00:00").getTime(),
        recipientName: "Frank Harris",
        recipientAvatar: "https://randomuser.me/api/portraits/men/88.jpg",
        amount: 300,
        token: "USDC",
        status: "claimed",
        text: "Project contribution",
    },
];


export default paymentTimeline;