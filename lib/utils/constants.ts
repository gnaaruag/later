import { NudgeFrequency, Criticality } from '../db/schema';

export const COLORS = {
  // Primary vibrant colors
  primaryPink: '#e84b8a',
  primaryOrange: '#f28a2e',
  primaryTeal: '#407088',

  // Vibrant palette
  hotPink: '#e84b8a',
  coral: '#ff6b6b',
  orange: '#f28a2e',
  peach: '#FFB6A3',
  lavender: '#b794f6',
  mint: '#56d9b4',
  lemon: '#f7d547',

  // Soft backgrounds
  pinkLight: '#fff0f5',
  orangeLight: '#fff5ed',
  lavenderLight: '#f5f0ff',

  // Neutrals
  textPrimary: '#2d3748',
  textSecondary: '#718096',
  borderColor: '#407088',
  white: '#ffffff',
  bg: '#ffffff',
};

export const CRITICALITY_COLORS: Record<Criticality, string> = {
  1: '#2d8f4e', // green
  2: '#f7c948', // yellow
  3: '#f28a2e', // orange
  4: '#e84b8a', // hot pink/red
  5: '#d63c2f', // dark red
};

export const CRITICALITY_LABELS: Record<Criticality, string> = {
  1: 'Very Low',
  2: 'Low',
  3: 'Medium',
  4: 'High',
  5: 'Critical',
};

export const NUDGE_FREQUENCY_LABELS: Record<NudgeFrequency, string> = {
  [NudgeFrequency.THIRTY_MINUTES]: 'Every 30 minutes',
  [NudgeFrequency.HOURLY]: 'Every hour',
  [NudgeFrequency.THREE_HOURS]: 'Every 3 hours',
  [NudgeFrequency.SIX_HOURS]: 'Every 6 hours',
  [NudgeFrequency.TWELVE_HOURS]: 'Every 12 hours',
  [NudgeFrequency.DAILY]: 'Daily',
  [NudgeFrequency.TWO_DAYS]: 'Every 2 days',
  [NudgeFrequency.WEEKLY]: 'Weekly',
  [NudgeFrequency.CUSTOM]: 'Custom',
};

// Deadline warning days before deadline based on criticality
export const DEADLINE_WARNING_DAYS: Record<Criticality, number> = {
  5: 14, // 2 weeks
  4: 7,  // 1 week
  3: 3,  // 3 days
  2: 1,  // 1 day
  1: 0.25, // 6 hours
};

export const DB_NAME = 'LaterDB';
export const DB_VERSION = 1;
export const LATERS_STORE = 'laters';
export const SETTINGS_STORE = 'settings';
