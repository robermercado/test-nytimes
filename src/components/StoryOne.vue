<template>
  <div class="story-one-container bg-[#f8f6f1] font-['Helvetica_Neue',Helvetica,Arial,sans-serif] w-full min-h-screen" ref="root">
    <div class="part-one-section w-full relative">
      <PartOne ref="partOne" />
    </div>
    <div class="part-two-section w-full relative mt-8">
      <PartTwo />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PartOne from './parts/PartOne.vue'
import PartTwo from './parts/PartTwo.vue'

</script>

<style scoped>
</style>


