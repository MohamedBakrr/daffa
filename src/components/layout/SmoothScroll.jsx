import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis = null;

export const getLenis = () => globalLenis;

export const SmoothScroll = ({ children }) => {
    const location = useLocation();

    useEffect(() => {
        // Check for prefers-reduced-motion
        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            return;
        }

        // Initialize global Lenis instance
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 1.5,
            autoRaf: false, // We drive via GSAP ticker
        });

        globalLenis = lenis;
        window.__lenis = lenis;

        // Connect Lenis to ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        const updateLenis = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(updateLenis);
            lenis.destroy();
            globalLenis = null;
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    // Reset scroll and refresh ScrollTrigger on route change
    useEffect(() => {
        if (globalLenis) {
            globalLenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);
    }, [location.pathname]);

    return <>{children}</>;
};
