'use client';

import React, { useState, useEffect } from 'react';
import Button from './Button';
import Input from './Input';
import TextArea from './TextArea';
import DateTimePicker from './DateTimePicker';
import NudgeFrequencyPicker from './NudgeFrequencyPicker';
import CriticalityPicker from './CriticalityPicker';
import { Later, NudgeFrequency, Criticality, CustomNudge } from '@/lib/db/schema';
import { X } from 'lucide-react';

interface EditTaskModalProps {
  isOpen: boolean;
  later: Later | null;
  onClose: () => void;
  onUpdate: (
    id: string,
    updates: {
      taskName?: string;
      description?: string;
      deadline?: number;
      nudgeFrequency?: NudgeFrequency;
      customNudge?: CustomNudge;
      criticality?: Criticality;
    }
  ) => Promise<void>;
}

export default function EditTaskModal({ isOpen, later, onClose, onUpdate }: EditTaskModalProps) {
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState(Date.now());
  const [nudgeFrequency, setNudgeFrequency] = useState<NudgeFrequency>(NudgeFrequency.DAILY);
  const [customNudge, setCustomNudge] = useState<CustomNudge | undefined>();
  const [criticality, setCriticality] = useState<Criticality>(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Populate form when later changes
  useEffect(() => {
    if (later) {
      setTaskName(later.taskName);
      setDescription(later.description || '');
      setDeadline(later.deadline);
      setNudgeFrequency(later.nudgeFrequency);
      setCustomNudge(later.customNudge);
      setCriticality(later.criticality);
    }
  }, [later]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!later || !taskName.trim()) {
      setError('Task name is required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onUpdate(later.id, {
        taskName: taskName.trim(),
        description: description.trim() || undefined,
        deadline,
        nudgeFrequency,
        customNudge: nudgeFrequency === NudgeFrequency.CUSTOM ? customNudge : undefined,
        criticality,
      });
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setError('');
    onClose();
  };

  if (!isOpen || !later) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-40 animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[30px] max-h-[90vh] overflow-y-auto animate-slide-up border-t-[2.5px] border-lavender shadow-[0_-8px_30px_rgba(183,148,246,0.3)]">
        <div className="p-8">
          {/* Handle bar */}
          <div className="w-20 h-1.5 bg-lavender rounded-full mx-auto mb-6" />

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-lavender lowercase">edit later</h2>
            <button
              onClick={handleClose}
              className="text-4xl text-lavender hover:text-primary-pink leading-none font-bold transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Task Name"
              type="text"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="What do you need to do?"
              error={error}
              required
            />

            <TextArea
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details..."
              rows={3}
            />

            <DateTimePicker
              label="Deadline"
              value={deadline}
              onChange={setDeadline}
            />

            <NudgeFrequencyPicker
              label="Nudge Frequency"
              value={nudgeFrequency}
              customValue={customNudge}
              onChange={(freq, custom) => {
                setNudgeFrequency(freq);
                setCustomNudge(custom);
              }}
            />

            <CriticalityPicker
              label="Priority Level"
              value={criticality}
              onChange={setCriticality}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                fullWidth
                onClick={handleClose}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loading || !taskName.trim()}
              >
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
