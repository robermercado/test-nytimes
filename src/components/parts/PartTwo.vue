<template>
  <div class="w-full mt-16">


    <!-- Centered Sticky Image Container -->
    <div class="sticky top-0 w-full h-screen flex items-center justify-center">
      <div class="relative w-full h-full flex items-center justify-center">
        
        <!-- Only show images for sections that have them -->
        <template v-for="(section, index) in sections" :key="`image-${section.id || index}`">
          <img 
            v-if="section.image"
            :src="section.image" 
            :alt="section.content || section.title || `Section ${index + 1}`"
            class="absolute w-auto h-full object-contain transition-opacity duration-50"
            :class="{ 
              'opacity-100': activeImageIndex === index, 
              'opacity-0': activeImageIndex !== index 
            }"
            @load="onImageLoad(section.image!)"
            @error="onImageError(section.image!)"
          />
        </template>
        
        <!-- Loading Placeholder - only show for current section if it has an image -->
        <div 
          v-if="sections[activeImageIndex]?.image && !isImageLoaded(sections[activeImageIndex]?.image ?? '')"
          class="absolute inset-0 flex items-center justify-center bg-gray-100"
        >
          <div class="text-gray-500">Loading...</div>
        </div>
        
        <!-- Error Placeholder - only show for current section if it has an image -->
        <div 
          v-if="sections[activeImageIndex]?.image && isImageFailed(sections[activeImageIndex]?.image ?? '')"
          class="absolute inset-0 flex items-center justify-center bg-red-50"
        >
          <div class="text-red-500 text-center">
            <div>Failed to load image</div>
            <button 
              @click="retryFailedImage(sections[activeImageIndex].image!)"
              class="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Text Sections -->
    <div class="relative">
      <div 
        v-for="(section, index) in sections" 
        :key="`text-${section.id || index}`"
        class="h-screen flex items-center justify-center"
        :ref="el => textSections[index] = el as HTMLElement | null"
      >
        <!-- Content Section -->
        <div 
          v-if="section.content && section.content !== ''" 
          class="bg-white/90 px-6 py-4 rounded-xl max-w-lg text-left shadow-lg backdrop-blur-md"
        >
          <p class="text-xl text-gray-600 leading-relaxed m-0 min-w-lg max-w-lg overflow-x-auto" style="font-family: 'Inter', sans-serif;">
            {{ section.content }}
          </p>
        </div>
        
        <!-- Title Section -->
        <div 
          v-if="section.title && section.title !== ''" 
          class="px-6 py-4 rounded-xl max-w-2xl text-center backdrop-blur-md text-left"
        >
          <p class="text-4xl text-gray-600 leading-relaxed m-0" style="font-family: 'Inter', sans-serif;">
            {{ section.title }}
          </p>
        </div>
      </div>
    </div>

    <!-- Navigation Controls -->
    <div class="fixed bottom-4 right-4 flex flex-col gap-2 z-40">
      <button 
        @click="scrollToSection(activeImageIndex - 1)"
        :disabled="activeImageIndex === 0"
        class="p-2 bg-white/80 rounded-full shadow-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed text-black"
        :class="{ 'opacity-50': activeImageIndex === 0 }"
      >
        ↑
      </button>
      <button 
        @click="scrollToSection(activeImageIndex + 1)"
        :disabled="activeImageIndex === sections.length - 1"
        class="p-2 bg-white/80 rounded-full shadow-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed text-black"
        :class="{ 'opacity-50': activeImageIndex === sections.length - 1 }"
      >
        ↓
      </button>
    </div>


  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { STORY_SECTIONS } from '@/constants/sections';
import { useScrollManager } from '@/composables/useScrollManager';
import { useImageManager } from '@/composables/useImageManager';
import type { Section } from '@/types';

// Props with defaults
interface Props {
  sections?: Section[];
  autoPlay?: boolean;
  scrollSpeed?: number;
}

const props = withDefaults(defineProps<Props>(), {
  sections: () => STORY_SECTIONS,
  autoPlay: false,
  scrollSpeed: 1
});

// Emits
const emit = defineEmits<{
  sectionChange: [sectionIndex: number];
  scrollEnd: [];
}>();

// Reactive data
const sections = ref<Section[]>(props.sections);

// Composables
const {
  activeImageIndex,
  textSections,
  scrollState,
  scrollToSection,
  getCurrentSection,
  isSectionVisible
} = useScrollManager(sections);

const {
  imageStates,
  loadedImages,
  failedImages,
  preloadImages,
  getImageState,
  isImageLoaded,
  isImageFailed,
  getLoadingProgress,
  retryFailedImage
} = useImageManager(sections);

// Image event handlers
const onImageLoad = (imageSrc: string): void => {
  console.log(`Image loaded: ${imageSrc}`);
};

const onImageError = (imageSrc: string): void => {
  console.error(`Image failed to load: ${imageSrc}`);
};

// Watch for section changes and emit events
watch(activeImageIndex, (newIndex) => {
  emit('sectionChange', newIndex);
  
  // Check if we've reached the end
  if (newIndex === sections.value.length - 1) {
    emit('scrollEnd');
  }
});

// Lifecycle
onMounted(() => {
  preloadImages();
});
</script>

<style scoped>
/* Component-specific styles can go here */
.transition-opacity {
  transition: opacity 0.4s ease-in-out;
}

.duration-400 {
  transition-duration: 400ms;
}
</style>
