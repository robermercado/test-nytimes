<template>
  <section class="relative w-full pl-8">
    <div class="sticky top-0 w-full h-screen overflow-hidden bg-transparent flex justify-center" ref="graphic">
      <div class="w-full relative flex items-center">
        <img
          ref="firstImage"
          class="absolute inset-0 w-full h-full object-contain object-left opacity-100"
          src="https://static01.nyt.com/images/2025/06/19/magazine/intro1/intro1-mobileMasterAt3x-v13.png?width=1800&quality=75&auto=webp&disable=upscale%203x"
          alt="image one"
        />
        
        <img
          ref="secondImage"
          class="absolute inset-0 w-full h-full object-contain object-left opacity-0"
          src="https://static01.nyt.com/images/2025/06/19/magazine/intro2/intro2-mobileMasterAt3x-v5.png?width=1800&quality=75&auto=webp&disable=upscale%203x"
          alt="image two"
        />

        <div class="absolute translate-y-1/2 right-[20%] bottom-[50%] text-center max-w-[400px] text-black ">
          <h1 class="text-[clamp(1rem,6vw,2rem)] font-bold leading-tight mb-6 text-black">
            <span class="block">Sketched Out: An Illustrator Confronts His Fears About A.I. Art</span>
          </h1>
          <p class="text-xl mb-1 text-black font-normal">By Christoph Niemann</p>
          <p class="text-lg uppercase mb-8 text-black font-normal">JUNE 23, 2025</p>
          
          <!-- Interactive Elements -->
          <div class="flex gap-4 items-center">
            <button class="flex items-center gap-2 px-6 py-3 border border-gray-300 bg-white text-gray-600 rounded-full text-sm cursor-pointer transition-all duration-300 hover:bg-gray-100 hover:border-gray-400 hover:-translate-y-0.5 hover:shadow-lg">
              <span class="text-base">🎁</span>
              Share full article
            </button>
            <button class="flex items-center justify-center w-12 h-12 border border-gray-300 bg-white text-gray-600 rounded-full text-sm cursor-pointer transition-all duration-300 hover:bg-gray-100 hover:border-gray-400 hover:-translate-y-0.5 hover:shadow-lg">
              <span class="text-base">➡️</span>
            </button>
            <button class="flex items-center gap-2 px-6 py-3 border border-gray-300 bg-white text-gray-600 rounded-full text-sm cursor-pointer transition-all duration-300 hover:bg-gray-100 hover:border-gray-400 hover:-translate-y-0.5 hover:shadow-lg">
              <span class="text-base">💬</span>
              365
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll steps: two sections to drive the image switch -->
    <div class="relative" aria-hidden="true">
      <div class="min-h-screen step" data-step="0"></div>
      <div class="min-h-screen step" data-step="1"></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, defineExpose, onMounted, onUnmounted } from 'vue'
import scrollama from 'scrollama'

const graphic = ref<HTMLElement | null>(null)
const firstImage = ref<HTMLImageElement | null>(null)
const secondImage = ref<HTMLImageElement | null>(null)

let scroller: any = null

const setImageVisibility = (showFirst: boolean) => {
  if (firstImage.value) firstImage.value.style.opacity = showFirst ? '1' : '0'
  if (secondImage.value) secondImage.value.style.opacity = showFirst ? '0' : '1'
}

onMounted(() => {
  // Initial state: show first image, hide second
  setImageVisibility(true)
  
  // Test image switching after 2 seconds to verify it works
  setTimeout(() => {
    console.log('Testing image switch...')
    setImageVisibility(false)
    setTimeout(() => setImageVisibility(true), 1000)
  }, 2000)

  scroller = scrollama()
  scroller
    .setup({
      step: '.step',
      offset: 0.0,
      progress: true,
      debug: true
    })
    .onStepEnter((response: any) => {
      const { index } = response
      console.log('Step Enter:', index)
      if (index === 0) setImageVisibility(true)   // Show first image
      if (index === 1) setImageVisibility(false)  // Show second image
    })
    .onStepExit((response: any) => {
      const { index } = response
      console.log('Step Exit:', index)
    })
    .onStepProgress((response: any) => {
      const { index, progress } = response
      // Switch images based on progress threshold
      if (index === 0 && progress > 0.5) {
        setImageVisibility(false)  // Switch to second image
      } else if (index === 0 && progress <= 0.5) {
        setImageVisibility(true)   // Keep first image
      }
    })

  window.addEventListener('resize', scroller.resize)
})

onUnmounted(() => {
  if (scroller) scroller.destroy()
  window.removeEventListener('resize', scroller?.resize)
})

// Expose methods for parent component to control image visibility
defineExpose({
  setImageVisibility,
  firstImage,
  secondImage
})
</script>
