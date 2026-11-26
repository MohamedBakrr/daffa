import React, { useState } from "react";
import { getCloudinaryUrl, getCloudinarySrcSet } from "../../services/cloudinaryService";

/**
 * OptimizedImage component for seamless Cloudinary media delivery.
 * Automatically injects f_auto, q_auto, responsive srcSet, and intelligent loading priorities.
 */
export const OptimizedImage = ({
    src,
    alt = "",
    className = "",
    style = {},
    width,
    height,
    crop,
    aspectRatio,
    priority = false,
    loading,
    decoding = "async",
    sizes,
    widths,
    fallbackSrc,
    onLoad,
    onError,
    ...rest
}) => {
    const [hasError, setHasError] = useState(false);

    if (!src) return null;

    // Determine delivery URL
    const isCloudinaryPublicId = !src.startsWith("http://") && !src.startsWith("https://") && !src.startsWith("/");
    
    let resolvedSrc = src;
    let resolvedSrcSet = undefined;

    if (isCloudinaryPublicId) {
        resolvedSrc = getCloudinaryUrl(src, { width, height, crop, aspectRatio });
        if (widths !== false) {
            resolvedSrcSet = getCloudinarySrcSet(src, widths, { crop, aspectRatio });
        }
    } else if (src.includes("res.cloudinary.com")) {
        resolvedSrc = getCloudinaryUrl(src, { width, height, crop, aspectRatio });
    }

    const effectiveLoading = loading || (priority ? "eager" : "lazy");
    const effectiveFetchPriority = priority ? "high" : "auto";

    const handleImgError = (e) => {
        if (!hasError && fallbackSrc) {
            setHasError(true);
        }
        if (onError) onError(e);
    };

    return (
        <img
            src={hasError && fallbackSrc ? fallbackSrc : resolvedSrc}
            srcSet={!hasError ? resolvedSrcSet : undefined}
            sizes={sizes || (resolvedSrcSet ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" : undefined)}
            alt={alt}
            className={className}
            style={style}
            width={width}
            height={height}
            loading={effectiveLoading}
            fetchPriority={effectiveFetchPriority}
            decoding={decoding}
            onLoad={onLoad}
            onError={handleImgError}
            {...rest}
        />
    );
};

export default OptimizedImage;
