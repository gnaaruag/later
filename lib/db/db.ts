import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { Later, NotificationSettings } from './schema';
import { DB_NAME, DB_VERSION, LATERS_STORE, SETTINGS_STORE } from '../utils/constants';

interface LaterDB extends DBSchema {
  [LATERS_STORE]: {
    key: string;
    value: Later;
    indexes: {
      deadline: number;
      isCompleted: boolean;
      createdAt: number;
    };
  };
  [SETTINGS_STORE]: {
    key: string;
    value: NotificationSettings;
  };
}

let dbInstance: IDBPDatabase<LaterDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<LaterDB>> {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB<LaterDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Create laters object store
      if (!db.objectStoreNames.contains(LATERS_STORE)) {
        const laterStore = db.createObjectStore(LATERS_STORE, {
          keyPath: 'id',
        });

        // Create indexes
        laterStore.createIndex('deadline', 'deadline');
        laterStore.createIndex('isCompleted', 'isCompleted');
        laterStore.createIndex('createdAt', 'createdAt');
      }

      // Create settings object store
      if (!db.objectStoreNames.contains(SETTINGS_STORE)) {
        db.createObjectStore(SETTINGS_STORE, {
          keyPath: 'id',
        });
      }
    },
  });

  return dbInstance;
}

export async function closeDB(): Promise<void> {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
