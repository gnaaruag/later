'use client';

import { useState, useEffect, useCallback } from 'react';
import { Later, NudgeFrequency, Criticality, CustomNudge } from '../db/schema';
import {
  getAllLaters,
  createLater,
  updateLater,
  completeLater,
  incompleteLater,
  deleteLater,
} from '../db/queries';

export function useLaters() {
  const [laters, setLaters] = useState<Later[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load all laters from IndexedDB
  const loadLaters = useCallback(async () => {
    try {
      setLoading(true);
      const allLaters = await getAllLaters();
      setLaters(allLaters);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
      console.error('Error loading laters:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadLaters();
  }, [loadLaters]);

  // Create a new later
  const addLater = useCallback(
    async (
      taskName: string,
      deadline: number,
      nudgeFrequency: NudgeFrequency,
      criticality: Criticality,
      description?: string,
      customNudge?: CustomNudge
    ) => {
      try {
        const newLater = await createLater(
          taskName,
          deadline,
          nudgeFrequency,
          criticality,
          description,
          customNudge
        );
        setLaters((prev) => [...prev, newLater]);
        return newLater;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create task');
        console.error('Error creating later:', err);
        throw err;
      }
    },
    []
  );

  // Update a later
  const editLater = useCallback(
    async (id: string, updates: Partial<Omit<Later, 'id' | 'createdAt'>>) => {
      try {
        const updated = await updateLater(id, updates);
        setLaters((prev) => prev.map((l) => (l.id === id ? updated : l)));
        return updated;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update task');
        console.error('Error updating later:', err);
        throw err;
      }
    },
    []
  );

  // Toggle completion status
  const toggleComplete = useCallback(async (later: Later) => {
    try {
      const updated = later.isCompleted
        ? await incompleteLater(later.id)
        : await completeLater(later.id);
      setLaters((prev) => prev.map((l) => (l.id === later.id ? updated : l)));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task status');
      console.error('Error toggling completion:', err);
      throw err;
    }
  }, []);

  // Delete a later
  const removeLater = useCallback(async (id: string) => {
    try {
      await deleteLater(id);
      setLaters((prev) => prev.filter((l) => l.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      console.error('Error deleting later:', err);
      throw err;
    }
  }, []);

  return {
    laters,
    loading,
    error,
    loadLaters,
    addLater,
    editLater,
    toggleComplete,
    removeLater,
  };
}
