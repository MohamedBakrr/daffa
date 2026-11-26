import {
    CLOUDINARY_UPLOAD_URL,
    CLOUDINARY_UPLOAD_PRESET,
} from "../config/cloudinary";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "opnul5cj";

/**
 * Upload an image file to Cloudinary using unsigned preset.
 * Preserves 100% existing functionality for ImageUploader.
 */
export const uploadImage = async (file) => {
    if (!file) {
        throw new Error("No file selected");
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
        throw new Error("Please select an image");
    }

    // Validate file size (5 MB)
    const MAX_SIZE = 5 * 1024 * 1024;

    if (file.size > MAX_SIZE) {
        throw new Error("Image must be smaller than 5 MB");
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const response = await fetch(CLOUDINARY_UPLOAD_URL, {
        method: "POST",
        body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data?.error?.message || "Image upload failed");
    }

    return {
        url: data.secure_url,
        publicId: data.public_id,
        format: data.format,
        width: data.width,
        height: data.height,
    };
};

/**
 * Generate an optimized Cloudinary delivery URL with f_auto, q_auto,
 * responsive width/height, and optional cropping.
 */
export const getCloudinaryUrl = (publicIdOrUrl, options = {}) => {
    if (!publicIdOrUrl) return "";

    // If it's already a full HTTP(S) URL and NOT Cloudinary, return as-is
    if (publicIdOrUrl.startsWith("http://") || publicIdOrUrl.startsWith("https://")) {
        if (!publicIdOrUrl.includes("res.cloudinary.com")) {
            return publicIdOrUrl;
        }
        // Extract public ID from Cloudinary URL if transformations need to be applied
        const match = publicIdOrUrl.match(/\/upload\/(?:[^\/]+\/)?([^\.]+)(?:\.[a-zA-Z0-9]+)?$/);
        if (match && match[1]) {
            publicIdOrUrl = match[1];
        } else {
            return publicIdOrUrl;
        }
    }

    const {
        width,
        height,
        crop = width || height ? "limit" : undefined,
        aspectRatio,
        gravity,
        quality = "auto",
        format = "auto",
        resourceType = "image"
    } = options;

    const transforms = [];
    if (format) transforms.push(`f_${format}`);
    if (quality) transforms.push(`q_${quality}`);
    if (crop) transforms.push(`c_${crop}`);
    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (aspectRatio) transforms.push(`ar_${aspectRatio}`);
    if (gravity) transforms.push(`g_${gravity}`);

    const transformStr = transforms.length ? transforms.join(",") + "/" : "";
    const cleanId = publicIdOrUrl.replace(/^\/+/, "");

    return `https://res.cloudinary.com/${CLOUD_NAME}/${resourceType}/upload/${transformStr}${cleanId}`;
};

/**
 * Generate a responsive srcSet string for Cloudinary images.
 */
export const getCloudinarySrcSet = (publicId, widths = [480, 768, 1024, 1440, 1920], options = {}) => {
    if (!publicId || publicId.startsWith("http")) return undefined;
    return widths
        .map((w) => `${getCloudinaryUrl(publicId, { ...options, width: w })} ${w}w`)
        .join(", ");
};

/**
 * Generate an optimized video delivery URL.
 */
export const getCloudinaryVideoUrl = (publicId, options = {}) => {
    return getCloudinaryUrl(publicId, {
        resourceType: "video",
        format: options.format || "auto",
        quality: options.quality || "auto",
        ...options
    });
};

/**
 * Generate a video poster frame URL dynamically from the first frame of the video.
 */
export const getCloudinaryVideoPoster = (videoPublicId, options = {}) => {
    if (!videoPublicId) return "";
    const cleanId = videoPublicId.replace(/^\/+/, "").replace(/\.[^.]+$/, "");
    return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,f_auto,q_auto/${cleanId}.jpg`;
};
