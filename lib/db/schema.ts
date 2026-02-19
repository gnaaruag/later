export enum NudgeFrequency {
  THIRTY_MINUTES = 30,
  HOURLY = 60,
  THREE_HOURS = 180,
  SIX_HOURS = 360,
  TWELVE_HOURS = 720,
  DAILY = 1440,
  TWO_DAYS = 2880,
  WEEKLY = 10080,
  CUSTOM = -1,
}

export interface CustomNudge {
  hours: number;
  minutes: number;
}

export type Criticality = 1 | 2 | 3 | 4 | 5;

export interface Later {
  id: string;
  taskName: string;
  description?: string;
  deadline: number; // Unix timestamp
  nudgeFrequency: NudgeFrequency;
  customNudge?: CustomNudge;
  criticality: Criticality;
  createdAt: number;
  completedAt?: number;
  isCompleted: boolean;
  lastNudgeAt?: number;
}

export interface NotificationSettings {
  id: 'settings';
  enabled: boolean;
  permissionGranted: boolean;
}
