import { v4 as uuidv4 } from 'uuid';
import { getDB } from './db';
import { Later, NotificationSettings, NudgeFrequency, Criticality } from './schema';
import { LATERS_STORE, SETTINGS_STORE } from '../utils/constants';

// Create a new Later
export async function createLater(
  taskName: string,
  deadline: number,
  nudgeFrequency: NudgeFrequency,
  criticality: Criticality,
  description?: string,
  customNudge?: { hours: number; minutes: number }
): Promise<Later> {
  const db = await getDB();

  const later: Later = {
    id: uuidv4(),
    taskName,
    description,
    deadline,
    nudgeFrequency,
    customNudge,
    criticality,
    createdAt: Date.now(),
    isCompleted: false,
  };

  await db.add(LATERS_STORE, later);
  return later;
}

// Get all Laters
export async function getAllLaters(): Promise<Later[]> {
  const db = await getDB();
  return await db.getAll(LATERS_STORE);
}

// Get a single Later by ID
export async function getLaterById(id: string): Promise<Later | undefined> {
  const db = await getDB();
  return await db.get(LATERS_STORE, id);
}

// Update a Later
export async function updateLater(id: string, updates: Partial<Omit<Later, 'id' | 'createdAt'>>): Promise<Later> {
  const db = await getDB();
  const existing = await db.get(LATERS_STORE, id);

  if (!existing) {
    throw new Error(`Later with id ${id} not found`);
  }

  const updated: Later = {
    ...existing,
    ...updates,
  };

  await db.put(LATERS_STORE, updated);
  return updated;
}

// Mark a Later as completed
export async function completeLater(id: string): Promise<Later> {
  return await updateLater(id, {
    isCompleted: true,
    completedAt: Date.now(),
  });
}

// Mark a Later as incomplete
export async function incompleteLater(id: string): Promise<Later> {
  const db = await getDB();
  const existing = await db.get(LATERS_STORE, id);

  if (!existing) {
    throw new Error(`Later with id ${id} not found`);
  }

  const updated: Later = {
    ...existing,
    isCompleted: false,
    completedAt: undefined,
  };

  await db.put(LATERS_STORE, updated);
  return updated;
}

// Delete a Later
export async function deleteLater(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(LATERS_STORE, id);
}

// Get active Laters (not completed), sorted by deadline
export async function getActiveLaters(): Promise<Later[]> {
  const db = await getDB();
  const tx = db.transaction(LATERS_STORE, 'readonly');
  const index = tx.store.index('isCompleted');
  const laters = await index.getAll(false);

  // Sort by deadline
  return laters.sort((a, b) => a.deadline - b.deadline);
}

// Get completed Laters, sorted by completion date
export async function getCompletedLaters(): Promise<Later[]> {
  const db = await getDB();
  const tx = db.transaction(LATERS_STORE, 'readonly');
  const index = tx.store.index('isCompleted');
  const laters = await index.getAll(true);

  // Sort by completion date (most recent first)
  return laters.sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));
}

// Update last nudge time
export async function updateLastNudge(id: string): Promise<Later> {
  return await updateLater(id, {
    lastNudgeAt: Date.now(),
  });
}

// Notification Settings
export async function getNotificationSettings(): Promise<NotificationSettings> {
  const db = await getDB();
  const settings = await db.get(SETTINGS_STORE, 'settings');

  if (!settings) {
    // Return default settings
    return {
      id: 'settings',
      enabled: true,
      permissionGranted: false,
    };
  }

  return settings;
}

export async function updateNotificationSettings(updates: Partial<Omit<NotificationSettings, 'id'>>): Promise<NotificationSettings> {
  const db = await getDB();
  const existing = await getNotificationSettings();

  const updated: NotificationSettings = {
    ...existing,
    ...updates,
  };

  await db.put(SETTINGS_STORE, updated);
  return updated;
}
