// Core interfaces for the story sections
export interface Section {
    image?: string;
    content?: string;
    title?: string;
    id?: string;
    order?: number;
}

// Scroll position and visibility tracking
export interface ScrollState {
    currentSection: number;
    scrollTop: number;
    windowHeight: number;
    isScrolling: boolean;
}

// Component props interfaces
export interface PartTwoProps {
    sections?: Section[];
    autoPlay?: boolean;
    scrollSpeed?: number;
}

// Emitted events
export interface PartTwoEmits {
    (e: 'sectionChange', sectionIndex: number): void;
    (e: 'scrollEnd'): void;
}

// Animation configuration
export interface AnimationConfig {
    duration: number;
    ease: string;
    delay?: number;
}

// Image loading states
export interface ImageState {
    loaded: boolean;
    error: boolean;
    src: string;
}

// Export all types as a namespace for convenience
export type * from './index';
