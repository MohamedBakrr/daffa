import {
    getCloudinaryUrl,
    getCloudinaryVideoUrl,
    getCloudinaryVideoPoster
} from "../services/cloudinaryService";

/**
 * Centralized media registry for DAFFA website.
 * All paths map to verified Cloudinary assets with automated f_auto & q_auto delivery.
 */
export const MEDIA = {
    hero: {
        videoPublicId: "daffa/videos/hero/hero_video",
        videoUrl: getCloudinaryVideoUrl("daffa/videos/hero/hero_video.mp4"),
        videoPoster: getCloudinaryVideoPoster("daffa/videos/hero/hero_video.mp4"),
        posterPublicId: "daffa/aboutCover",
        posterUrl: getCloudinaryUrl("daffa/aboutCover", { width: 2000 })
    },
    // https://res.cloudinary.com/opnul5cj/image/upload/v1795732448/vcqok5b3ijcgeb8jebos.webp

    branding: {
        originalDaffa: getCloudinaryUrl("daffa/images/branding/originalDaffa")
    },

    destinations: {
        aswan: getCloudinaryUrl("daffa/images/destinations/aswan_nile"),
        luxor: getCloudinaryUrl("daffa/images/destinations/luxor_temple"),
        hurghada: getCloudinaryUrl("daffa/images/destinations/hurghada_beach"),
        sharm: getCloudinaryUrl("daffa/images/destinations/sharm_redsea"),
        dahab: getCloudinaryUrl("daffa/images/destinations/dahab_lagoon"),
        cairo: getCloudinaryUrl("daffa/images/destinations/cairo_nile")
    },

    fleet: {
        majestyCruiser: getCloudinaryUrl("daffa/images/fleet/majesty_cruiser"),
        speedboatHurghada: getCloudinaryUrl("daffa/images/fleet/speedboat_hurghada")
    },

    activities: {
        scubaCoral: getCloudinaryUrl("daffa/images/activities/scuba_coral"),
        kiteSurfing: getCloudinaryUrl("daffa/images/activities/kite_surfing"),
        sunsetCruise: getCloudinaryUrl("daffa/images/activities/sunset_cruise")
    },

    team: {
        sarah: getCloudinaryUrl("daffa/images/team/sarah_mansour", { width: 400 }),
        tarek: getCloudinaryUrl("daffa/images/team/tarek_nour", { width: 400 }),
        ahmed: getCloudinaryUrl("daffa/images/team/ahmed_zaher", { width: 400 }),
        mona: getCloudinaryUrl("daffa/images/team/mona_elshennawy", { width: 400 })
    },

    cta: {
        background: getCloudinaryUrl("daffa/images/destinations/hurghada_beach", { width: 2400 })
    }
};

/**
 * Public ID mappings for dynamic components that use IDs directly.
 */
export const MEDIA_PUBLIC_IDS = {
    heroVideo: "daffa/videos/hero/hero_video",
    heroPoster: "daffa/images/hero/hero_poster",
    destinations: {
        aswan: "daffa/images/destinations/aswan_nile",
        luxor: "daffa/images/destinations/luxor_temple",
        hurghada: "daffa/images/destinations/hurghada_beach",
        sharm: "daffa/images/destinations/sharm_redsea",
        dahab: "daffa/images/destinations/dahab_lagoon",
        cairo: "daffa/images/destinations/cairo_nile"
    },
    fleet: {
        majesty: "daffa/images/fleet/majesty_cruiser",
        speedboat: "daffa/images/fleet/speedboat_hurghada"
    },
    activities: {
        scuba: "daffa/images/activities/scuba_coral",
        kite: "daffa/images/activities/kite_surfing",
        sunset: "daffa/images/activities/sunset_cruise"
    },
    team: {
        sarah: "daffa/images/team/sarah_mansour",
        tarek: "daffa/images/team/tarek_nour",
        ahmed: "daffa/images/team/ahmed_zaher",
        mona: "daffa/images/team/mona_elshennawy"
    }
};
