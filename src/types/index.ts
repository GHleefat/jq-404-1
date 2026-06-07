export interface DM {
  id: string;
  name: string;
  avatar: string;
}

export interface Session {
  id: string;
  time: string;
  scriptName: string;
  duration: number;
  maxPlayers: number;
  currentPlayers: number;
  dm_id: string;
}

export interface AppState {
  maxSessionsPerDM: number;
  dmList: DM[];
  sessions: Session[];
}
