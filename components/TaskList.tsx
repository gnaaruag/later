import React from 'react';
import { Later } from '@/lib/db/schema';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

interface TaskListProps {
  laters: Later[];
  onEdit: (later: Later) => void;
  onToggleComplete: (later: Later) => void;
  onDelete: (later: Later) => void;
}

export default function TaskList({ laters, onEdit, onToggleComplete, onDelete }: TaskListProps) {
  if (laters.length === 0) {
    return <EmptyState />;
  }

  // Sort laters: active first (by deadline), then completed (by completion date)
  const sortedLaters = [...laters].sort((a, b) => {
    if (a.isCompleted && !b.isCompleted) return 1;
    if (!a.isCompleted && b.isCompleted) return -1;

    if (a.isCompleted && b.isCompleted) {
      return (b.completedAt || 0) - (a.completedAt || 0);
    }

    return a.deadline - b.deadline;
  });

  return (
    <div className="space-y-3">
      {sortedLaters.map((later) => (
        <TaskCard
          key={later.id}
          later={later}
          onEdit={onEdit}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
