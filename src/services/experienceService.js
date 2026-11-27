import { experiencesData } from "../data/mock/experiences";

const ASWAN_LANDMARKS = new Set([
    "aswan",
    "philae",
    "nubian-village",
    "elephantine",
    "abu-simbel",
]);

const matchesDestination = (expDest, filterDest) => {
    if (!filterDest || filterDest === "all") return true;
    if (expDest === filterDest) return true;
    if (ASWAN_LANDMARKS.has(filterDest) && expDest === "aswan") return true;
    return false;
};

export const experienceService = {
    async getAll() {
        return experiencesData;
    },

    async getById(id) {
        const found = experiencesData.find((exp) => exp.id === id);
        return found || null;
    },

    async getByCategory(categorySlug) {
        if (!categorySlug || categorySlug === "all") return experiencesData;
        return experiencesData.filter((exp) => exp.category === categorySlug);
    },

    async getByDestination(destId) {
        if (!destId || destId === "all") return experiencesData;
        return experiencesData.filter((exp) => matchesDestination(exp.destination, destId));
    },

    async getFeatured() {
        return experiencesData.filter((exp) => exp.featured);
    },

    async search({
        query = "",
        category = "all",
        destination = "all",
        sortBy = "featured",
    }) {
        let results = [...experiencesData];

        if (category && category !== "all") {
            results = results.filter((exp) => exp.category === category);
        }

        if (destination && destination !== "all") {
            results = results.filter((exp) => matchesDestination(exp.destination, destination));
        }

        if (query && query.trim() !== "") {
            const q = query.toLowerCase().trim();
            results = results.filter((exp) => {
                const titleAr = exp.title.ar.toLowerCase();
                const titleEn = exp.title.en.toLowerCase();
                const descAr = exp.description.ar.toLowerCase();
                const descEn = exp.description.en.toLowerCase();
                return (
                    titleAr.includes(q) ||
                    titleEn.includes(q) ||
                    descAr.includes(q) ||
                    descEn.includes(q) ||
                    exp.destination.includes(q) ||
                    exp.category.includes(q)
                );
            });
        }

        if (sortBy === "price-low") {
            results.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-high") {
            results.sort((a, b) => b.price - a.price);
        } else if (sortBy === "rating") {
            results.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "capacity") {
            results.sort((a, b) => b.capacity - a.capacity);
        }

        return results;
    },
};
