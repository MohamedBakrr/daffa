import { destinationsData } from "../data/mock/destinations";

export const destinationService = {
    async getAll() {
        return destinationsData;
    },

    async getById(id) {
        const found = destinationsData.find((d) => d.id === id);
        return found || null;
    },
};
