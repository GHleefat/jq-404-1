<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useControlBoard } from '@/composables/useControlBoard';
import type { Session } from '@/types';

interface Props {
  session: Session;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const { state, isDMAvailable, getDMById } = useControlBoard();

const selectedDM = ref(props.session.dm_id);

watch(
  () => props.session.dm_id,
  (val) => {
    selectedDM.value = val;
  },
);

watch(selectedDM, (val) => {
  emit('update:modelValue', val);
});

const dmOptions = computed(() => {
  return state.dmList.map((dm) => ({
    ...dm,
    disabled: !isDMAvailable(dm.id, props.session.id),
  }));
});

const currentDM = computed(() => getDMById(props.session.dm_id));
</script>

<template>
  <div class="relative">
    <label class="block text-xs text-stone-500 mb-1.5">换 DM</label>
    <select
      v-model="selectedDM"
      class="appearance-none w-full px-3 py-2 pr-8 text-sm rounded-md border border-stone-300 bg-white text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all duration-200 cursor-pointer hover:border-amber-300"
    >
      <option
        v-for="dm in dmOptions"
        :key="dm.id"
        :value="dm.id"
        :disabled="dm.disabled"
        :class="
          dm.disabled
            ? 'text-stone-400 line-through bg-stone-50'
            : 'text-stone-800'
        "
      >
        {{ dm.avatar }} {{ dm.name }}
        {{ dm.disabled ? '(已满)' : dm.id === session.dm_id ? '(当前)' : '' }}
      </option>
    </select>
    <div
      class="absolute right-0 top-0 mt-5 mr-2 pointer-events-none flex items-center h-full"
    >
      <svg
        class="w-4 h-4 text-stone-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
    <div class="mt-1.5 flex items-center gap-1">
      <span class="text-xs">{{ currentDM?.avatar }}</span>
      <span class="text-xs text-stone-600">当前: {{ currentDM?.name }}</span>
    </div>
  </div>
</template>
