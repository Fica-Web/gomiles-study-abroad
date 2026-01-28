import { Variants } from "framer-motion";

export const easeOutQuad = [0.25, 0.46, 0.45, 0.94];
export const premiumEase = [0.22, 1, 0.36, 1];

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: premiumEase as any,
        },
    },
};

export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    show: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: premiumEase as any,
        },
    },
};

export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 30 },
    show: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: premiumEase as any,
        },
    },
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: premiumEase as any,
        },
    },
};

export const hoverLift = {
    y: -8,
    transition: { duration: 0.3, ease: easeOutQuad as any },
};
