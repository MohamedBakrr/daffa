import React, { useEffect, useRef, useState } from "react";
import { getCloudinaryVideoUrl, getCloudinaryVideoPoster } from "../../services/cloudinaryService";

/**
 * OptimizedVideo component for Cloudinary adaptive and progressive delivery.
 * Automatically handles f_auto, q_auto, poster frame fallback, and intersection-based loading.
 */
export const OptimizedVideo = ({
    src,
    publicId,
    poster,
    autoPlay = true,
    muted = true,
    loop = true,
    playsInline = true,
    controls = false,
    preload = "metadata",
    lazyLoad = false,
    className = "",
    style = {},
    children,
    ...rest
}) => {
    const videoRef = useRef(null);
    const [isInView, setIsInView] = useState(!lazyLoad);

    const videoSrc = publicId
        ? getCloudinaryVideoUrl(publicId)
        : src;

    const posterUrl = poster || (publicId ? getCloudinaryVideoPoster(publicId) : undefined);

    useEffect(() => {
        if (!lazyLoad || isInView) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "200px" }
        );

        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

        return () => observer.disconnect();
    }, [lazyLoad, isInView]);

    return (
        <video
            ref={videoRef}
            className={className}
            style={style}
            poster={posterUrl}
            autoPlay={autoPlay}
            muted={muted}
            loop={loop}
            playsInline={playsInline}
            controls={controls}
            preload={preload}
            {...rest}
        >
            {isInView && videoSrc && (
                <source src={videoSrc} type="video/mp4" />
            )}
            {children}
        </video>
    );
};

export default OptimizedVideo;
