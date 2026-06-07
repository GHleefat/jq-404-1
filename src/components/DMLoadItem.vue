<script setup lang="ts">
import type { DM } from '@/types';

interface Props {
  dm: DM & { count: number };
  maxSessions: number;
}

const props = defineProps<Props>();

const isOverloaded = () => props.dm.count >= props.maxSessions;
const dotArray = () => Array.from({ length: props.maxSessions }, (_, i) => i < props.dm.count);
</script>

<template>
  <div
    class="flex flex-col items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 hover:bg-stone-200/50"
    :class="{ 'opacity-70': isOverloaded() }"
  >
    <div
      class="w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all duration-300"
      :class="
        isOverloaded()
          ? 'bg-red-100 ring-2 ring-red-400'
          : 'bg-amber-50 ring-2 ring-amber-200'
      "
    >
      {{ dm.avatar }}
    </div>
    <span
      class="text-sm font-medium transition-colors duration-300"
      :class="isOverloaded() ? 'text-red-600' : 'text-stone-800'"
    >
      {{ dm.name }}
    </span>
    <div class="flex gap-1.5">
      <span
        v-for="(active, idx) in dotArray()"
        :key="idx"
        class="w-2.5 h-2.5 rounded-full transition-all duration-300"
        :class="
          active
            ? isOverloaded()
              ? 'bg-red-500'
              : 'bg-amber-600'
            : 'bg-stone-200'
        "
      />
    </div>
    <span
      class="text-xs font-semibold"
      :class="isOverloaded() ? 'text-red-500' : 'text-stone-500'"
    >
      {{ dm.count }}/{{ maxSessions }}
    </span>
  </div>
</template>
