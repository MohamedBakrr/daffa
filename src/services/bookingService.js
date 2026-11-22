const BOOKINGS_STORAGE_KEY = "daffa_booking_requests";

export const bookingService = {
    async createRequest(bookingData) {
        const existing = JSON.parse(
            localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]",
        );
        const requestId = `DAFFA-REQ-${Math.floor(1000 + Math.random() * 9000)}`;

        const newRequest = {
            id: requestId,
            ...bookingData,
            status: "pending",
            createdAt: new Date().toISOString(),
        };

        existing.unshift(newRequest);
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(existing));
        return newRequest;
    },

    async getRequestById(id) {
        const existing = JSON.parse(
            localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]",
        );
        return existing.find((req) => req.id === id) || null;
    },

    async getAllRequests() {
        return JSON.parse(localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]");
    },
};
