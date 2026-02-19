import { openDB, IDBPDatabase } from 'idb';
import { Later, NotificationSettings } from './schema';
import { DB_NAME, DB_VERSION, LATERS_STORE, SETTINGS_STORE } from '../utils/constants';

let dbInstance: IDBPDatabase | null = null;

export async function getDB(): Promise<IDBPDatabase> {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Create laters object store
      if (!db.objectStoreNames.contains(LATERS_STORE)) {
        const laterStore = db.createObjectStore(LATERS_STORE, {
          keyPath: 'id',
        });

        // Create indexes
        laterStore.createIndex('deadline', 'deadline');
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
