<script setup lang="ts">
import { useControlBoard } from '@/composables/useControlBoard';
import DMLoadItem from './DMLoadItem.vue';

const { state, dmSessionCount } = useControlBoard();
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-stone-200 p-5">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-semibold text-stone-800" style="font-family: 'Noto Serif SC', serif;">
        🎲 今日 DM 负荷
      </h2>
      <span class="text-xs text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
        每人最多 {{ state.maxSessionsPerDM }} 车
      </span>
    </div>
    <div class="flex items-center gap-2 overflow-x-auto pb-2">
      <DMLoadItem
        v-for="dm in dmSessionCount"
        :key="dm.id"
        :dm="dm"
        :max-sessions="state.maxSessionsPerDM"
      />
    </div>
  </div>
</template>
