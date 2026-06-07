import type { DM, Session, AppState } from '@/types';

export const mockDMList: DM[] = [
  { id: 'dm1', name: '阿杰', avatar: '🎭' },
  { id: 'dm2', name: '小雪', avatar: '🎲' },
  { id: 'dm3', name: '老王', avatar: '🧙' },
  { id: 'dm4', name: '莉莉', avatar: '👻' },
  { id: 'dm5', name: '大飞', avatar: '🦊' },
  { id: 'dm6', name: '小楠', avatar: '🌙' },
];

export const mockSessions: Session[] = [
  {
    id: 's1',
    time: '13:00',
    scriptName: '《年轮》',
    duration: 5,
    maxPlayers: 5,
    currentPlayers: 4,
    dm_id: 'dm1',
  },
  {
    id: 's2',
    time: '14:00',
    scriptName: '《漓川怪谈簿》',
    duration: 6,
    maxPlayers: 7,
    currentPlayers: 6,
    dm_id: 'dm2',
  },
  {
    id: 's3',
    time: '15:30',
    scriptName: '《死者从幻夜中醒来》',
    duration: 7,
    maxPlayers: 6,
    currentPlayers: 6,
    dm_id: 'dm3',
  },
  {
    id: 's4',
    time: '18:00',
    scriptName: '《青楼》',
    duration: 4,
    maxPlayers: 7,
    currentPlayers: 3,
    dm_id: 'dm1',
  },
  {
    id: 's5',
    time: '19:00',
    scriptName: '《病娇男孩的精分日记》',
    duration: 5,
    maxPlayers: 7,
    currentPlayers: 5,
    dm_id: 'dm4',
  },
  {
    id: 's6',
    time: '19:30',
    scriptName: '《窗边的女人》',
    duration: 4,
    maxPlayers: 6,
    currentPlayers: 2,
    dm_id: 'dm2',
  },
  {
    id: 's7',
    time: '20:00',
    scriptName: '《持斧奥夫》',
    duration: 6,
    maxPlayers: 6,
    currentPlayers: 6,
    dm_id: 'dm1',
  },
  {
    id: 's8',
    time: '21:00',
    scriptName: '《破晓》',
    duration: 5,
    maxPlayers: 6,
    currentPlayers: 4,
    dm_id: 'dm5',
  },
];

export const initialState: AppState = {
  maxSessionsPerDM: 3,
  dmList: mockDMList,
  sessions: mockSessions,
};
