const BOOKINGS_STORAGE_KEY = "daffa_booking_requests";

const getStoredBookings = () => {
    try {
        return JSON.parse(localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]");
    } catch {
        return [];
    }
};

export const bookingService = {
    async createRequest(bookingData) {
        const existing = getStoredBookings();

        const requestId = `DAFFA-REQ-${Date.now().toString().slice(-8)}`;

        const newRequest = {
            id: requestId,
            ...bookingData,
            status: "pending",
            paymentStatus: "awaiting_confirmation",
            createdAt: new Date().toISOString(),
        };

        existing.unshift(newRequest);

        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(existing));

        return newRequest;
    },

    async getRequestById(id) {
        const existing = getStoredBookings();
        return existing.find((req) => req.id === id) || null;
    },

    async updateRequest(id, updates) {
        const existing = getStoredBookings();

        const index = existing.findIndex((req) => req.id === id);

        if (index === -1) return null;

        existing[index] = {
            ...existing[index],
            ...updates,
        };

        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(existing));

        return existing[index];
    },

    async getAllRequests() {
        return getStoredBookings();
    },
};
