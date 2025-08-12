export const scrollUtils = {
    /**
     * Calculate the visibility percentage of an element in the viewport
     */
    getElementVisibility(element: HTMLElement, viewportHeight: number): number {
        const rect = element.getBoundingClientRect();
        const visibleHeight = Math.min(rect.height, viewportHeight) -
            Math.max(0, -rect.top) -
            Math.max(0, rect.bottom - viewportHeight);

        return Math.max(0, Math.min(100, (visibleHeight / rect.height) * 100));
    },

    /**
     * Check if an element is fully visible in the viewport
     */
    isElementFullyVisible(element: HTMLElement, viewportHeight: number): boolean {
        const rect = element.getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= viewportHeight;
    },

    /**
     * Check if an element is partially visible in the viewport
     */
    isElementPartiallyVisible(element: HTMLElement, viewportHeight: number): boolean {
        const rect = element.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < viewportHeight;
    },

    /**
     * Get the scroll position as a percentage
     */
    getScrollPercentage(): number {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        return Math.round((scrollTop / docHeight) * 100);
    },

    /**
     * Smooth scroll to a specific position
     */
    smoothScrollTo(position: number, duration: number = 500): void {
        const startPosition = window.pageYOffset;
        const distance = position - startPosition;
        let startTime: number | null = null;

        const animation = (currentTime: number) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };

        requestAnimationFrame(animation);
    },

    /**
     * Debounce function for scroll events
     */
    debounce<T extends (...args: any[]) => any>(
        func: T,
        wait: number
    ): (...args: Parameters<T>) => void {
        let timeout: number;
        return (...args: Parameters<T>) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    }
};

/**
 * Easing function for smooth scrolling
 */
function easeInOutCubic(t: number, b: number, c: number, d: number): number {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t * t + b;
    t -= 2;
    return c / 2 * (t * t * t + 2) + b;
}
