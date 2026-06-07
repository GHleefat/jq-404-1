import { reactive, computed } from 'vue';
import type { AppState, DM } from '@/types';
import { initialState } from '@/data/mockData';

const state = reactive<AppState>({ ...initialState });

export function useControlBoard() {
  const dmSessionCount = computed(() => {
    return state.dmList.map((dm) => ({
      ...dm,
      count: state.sessions.filter((s) => s.dm_id === dm.id).length,
    }));
  });

  const isDMAvailable = (dmId: string, excludeSessionId?: string): boolean => {
    const count = state.sessions.filter(
      (s) => s.dm_id === dmId && s.id !== excludeSessionId,
    ).length;
    return count < state.maxSessionsPerDM;
  };

  const getDMById = (dmId: string): DM | undefined => {
    return state.dmList.find((dm) => dm.id === dmId);
  };

  const sortedSessions = computed(() => {
    return [...state.sessions].sort((a, b) => a.time.localeCompare(b.time));
  });

  return {
    state,
    dmSessionCount,
    isDMAvailable,
    getDMById,
    sortedSessions,
  };
}
