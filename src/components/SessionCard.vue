<script setup lang="ts">
import { computed, ref } from 'vue';
import { useControlBoard } from '@/composables/useControlBoard';
import type { Session } from '@/types';
import SessionDMSelector from './SessionDMSelector.vue';

interface Props {
  session: Session;
}

const props = defineProps<Props>();

const { getDMById, state } = useControlBoard();

const justChanged = ref(false);

const currentDM = computed(() => getDMById(props.session.dm_id));

const occupancyRatio = computed(
  () => props.session.currentPlayers / props.session.maxPlayers,
);

const occupancyColor = computed(() => {
  if (occupancyRatio.value >= 1) return 'text-green-600';
  if (occupancyRatio.value >= 0.6) return 'text-amber-600';
  return 'text-stone-500';
});

const handleDMChange = (newDmId: string) => {
  if (newDmId !== props.session.dm_id) {
    props.session.dm_id = newDmId;
    justChanged.value = true;
    setTimeout(() => {
      justChanged.value = false;
    }, 600);
  }
};
</script>

<template>
  <div
    class="bg-stone-100 rounded-xl p-5 transition-all duration-300 hover:shadow-md"
    :class="{
      'animate-flash-green': justChanged,
    }"
  >
    <div class="flex items-start justify-between gap-4">
      <div class="flex-1">
        <div class="flex items-center gap-2 mb-3">
          <span class="bg-amber-700 text-white text-xs font-bold px-2.5 py-1 rounded-md">
            ⏰ {{ session.time }}
          </span>
          <span class="bg-stone-200 text-stone-600 text-xs px-2 py-1 rounded-md">
            约 {{ session.duration }} 小时
          </span>
        </div>

        <h3
          class="text-base font-bold text-stone-800 mb-3"
          style="font-family: 'Noto Serif SC', serif;"
        >
          🎭 {{ session.scriptName }}
        </h3>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1.5">
            <span class="text-lg">{{ currentDM?.avatar }}</span>
            <span class="text-sm text-stone-700 font-medium">
              DM: {{ currentDM?.name }}
            </span>
          </div>
          <div class="flex items-center gap-1">
            <span>👥</span>
            <span class="text-sm font-semibold" :class="occupancyColor">
              {{ session.currentPlayers }}/{{ session.maxPlayers }}
            </span>
          </div>
        </div>
      </div>

      <div class="w-40 shrink-0">
        <SessionDMSelector
          :session="session"
          @update:model-value="handleDMChange"
        />
      </div>
    </div>

    <div class="mt-4 h-1.5 bg-stone-200 rounded-full overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-500"
        :class="
          occupancyRatio >= 1
            ? 'bg-green-500'
            : occupancyRatio >= 0.6
              ? 'bg-amber-500'
              : 'bg-stone-400'
        "
        :style="{ width: `${Math.min(occupancyRatio * 100, 100)}%` }"
      />
    </div>
  </div>
</template>

<style scoped>
@keyframes flash-green {
  0%,
  100% {
    background-color: rgb(245 245 244);
  }
  50% {
    background-color: rgb(220 252 231);
  }
}

.animate-flash-green {
  animation: flash-green 0.6s ease-in-out;
}
</style>
