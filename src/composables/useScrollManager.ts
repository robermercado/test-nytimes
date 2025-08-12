import { ref, onMounted, onUnmounted, type Ref } from 'vue';
import type { Section, ScrollState } from '@/types';

export function useScrollManager(sections: Ref<Section[]>) {
    const activeImageIndex = ref(0);
    const textSections = ref<(HTMLElement | null)[]>([]);
    const scrollState = ref<ScrollState>({
        currentSection: 0,
        scrollTop: 0,
        windowHeight: 0,
        isScrolling: false
    });

    const handleScroll = (): void => {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;

        // Find which text section is currently most visible
        let currentSection = 0;
        let maxVisibility = 0;

        textSections.value.forEach((section, index) => {
            if (section) {
                const rect = section.getBoundingClientRect();
                const visibility = Math.min(rect.height, windowHeight) -
                    Math.max(0, -rect.top) -
                    Math.max(0, rect.bottom - windowHeight);

                if (visibility > maxVisibility) {
                    maxVisibility = visibility;
                    currentSection = index;
                }
            }
        });

        // Update scroll state
        scrollState.value = {
            currentSection,
            scrollTop,
            windowHeight,
            isScrolling: true
        };

        // Update active image based on current text section
        if (currentSection !== activeImageIndex.value) {
            activeImageIndex.value = currentSection;
        }

        // Debounce scrolling state
        setTimeout(() => {
            scrollState.value.isScrolling = false;
        }, 100);
    };

    const scrollToSection = (sectionIndex: number): void => {
        if (textSections.value[sectionIndex]) {
            textSections.value[sectionIndex]?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    };

    const getCurrentSection = (): Section | null => {
        return sections.value[activeImageIndex.value] || null;
    };

    const isSectionVisible = (sectionIndex: number): boolean => {
        return activeImageIndex.value === sectionIndex;
    };

    onMounted(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        // Set initial window height
        scrollState.value.windowHeight = window.innerHeight;
    });

    onUnmounted(() => {
        window.removeEventListener('scroll', handleScroll);
    });

    return {
        activeImageIndex,
        textSections,
        scrollState,
        scrollToSection,
        getCurrentSection,
        isSectionVisible
    };
}
