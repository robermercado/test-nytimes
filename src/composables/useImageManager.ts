import { ref, computed, type Ref } from 'vue';
import type { Section, ImageState } from '@/types';

export function useImageManager(sections: Ref<Section[]>) {
    const imageStates = ref<Map<string, ImageState>>(new Map());
    const loadedImages = ref<Set<string>>(new Set());
    const failedImages = ref<Set<string>>(new Set());

    const preloadImages = (): void => {
        sections.value.forEach((section) => {
            if (section.image) {
                const img = new Image();
                const imageState: ImageState = {
                    loaded: false,
                    error: false,
                    src: section.image
                };

                imageStates.value.set(section.image, imageState);

                img.onload = () => {
                    imageState.loaded = true;
                    loadedImages.value.add(section.image!);
                };

                img.onerror = () => {
                    imageState.error = true;
                    failedImages.value.add(section.image!);
                };

                img.src = section.image;
            }
        });
    };

    const getImageState = (imageSrc: string): ImageState | undefined => {
        return imageStates.value.get(imageSrc);
    };

    const isImageLoaded = (imageSrc: string): boolean => {
        return loadedImages.value.has(imageSrc);
    };

    const isImageFailed = (imageSrc: string): boolean => {
        return failedImages.value.has(imageSrc);
    };

    const getLoadingProgress = computed((): number => {
        const totalImages = sections.value.filter(s => s.image).length;
        if (totalImages === 0) return 100;
        return Math.round((loadedImages.value.size / totalImages) * 100);
    });

    const retryFailedImage = (imageSrc: string): void => {
        const imageState = imageStates.value.get(imageSrc);
        if (imageState && imageState.error) {
            imageState.error = false;
            failedImages.value.delete(imageSrc);

            const img = new Image();
            img.onload = () => {
                imageState.loaded = true;
                loadedImages.value.add(imageSrc);
            };
            img.onerror = () => {
                imageState.error = true;
                failedImages.value.add(imageSrc);
            };
            img.src = imageSrc;
        }
    };

    return {
        imageStates,
        loadedImages,
        failedImages,
        preloadImages,
        getImageState,
        isImageLoaded,
        isImageFailed,
        getLoadingProgress,
        retryFailedImage
    };
}
