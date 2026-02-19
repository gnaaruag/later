'use client';

import React, { useState } from 'react';
import { Check, RotateCcw, Pencil, Trash2 } from 'lucide-react';
import { Later } from '@/lib/db/schema';
import { formatDeadline, formatRelativeTime, isOverdue } from '@/lib/utils/date';
import { CRITICALITY_COLORS, CRITICALITY_LABELS, NUDGE_FREQUENCY_LABELS } from '@/lib/utils/constants';

interface TaskCardProps {
  later: Later;
  onEdit: (later: Later) => void;
  onToggleComplete: (later: Later) => void;
  onDelete: (later: Later) => void;
}

export default function TaskCard({ later, onEdit, onToggleComplete, onDelete }: TaskCardProps) {
  const [showDescription, setShowDescription] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const overdue = !later.isCompleted && isOverdue(later.deadline);

  return (
    <>
    <div
      className={`
        rounded-[20px] p-5 mb-4 border-[2.5px] transition-all shadow-[8px_8px_0_var(--primary-teal)]
        ${later.isCompleted ? 'opacity-60 border-border-color bg-white' : 'border-border-color bg-white'}
        ${overdue ? 'border-primary-pink bg-pink-light' : ''}
      `}
    >
      {/* Task Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <h3
            className={`font-bold text-xl ${later.isCompleted ? 'line-through text-text-secondary' : 'text-text-primary'} lowercase cursor-pointer`}
            onClick={() => later.description && setShowDescription(!showDescription)}
          >
            {later.taskName}
          </h3>
          {later.description && showDescription && (
            <p className="text-base text-text-secondary mt-3 lowercase">
              {later.description}
            </p>
          )}
        </div>

        {/* Criticality Indicator */}
        <div
          className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-white text-base border-[2.5px] border-white shadow-md"
          style={{ backgroundColor: CRITICALITY_COLORS[later.criticality] }}
          title={CRITICALITY_LABELS[later.criticality]}
        >
          {later.criticality}
        </div>
      </div>

      {/* Deadline */}
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-base font-bold ${overdue ? 'text-primary-pink' : 'text-text-primary'} lowercase`}>
          {formatDeadline(later.deadline)}
        </span>
      </div>

      {/* Nudge Frequency */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base text-text-secondary font-semibold lowercase">nudge: {" "}
          {NUDGE_FREQUENCY_LABELS[later.nudgeFrequency]}
          {later.customNudge && ` (${later.customNudge.hours}h ${later.customNudge.minutes}m)`}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => onToggleComplete(later)}
          className="flex-1 py-3 px-4 text-base font-bold rounded-[10px] border-[2.5px] border-border-color bg-white hover:border-primary-pink hover:bg-pink-light transition-all active:scale-95 flex items-center justify-center gap-2 lowercase shadow-[4px_4px_0_var(--primary-teal)]"
        >
          {later.isCompleted ? (
            <>
              <RotateCcw className="w-5 h-5" />
            </>
          ) : (
            <>
              <Check className="w-5 h-5" />
            </>
          )}
        </button>
        {!later.isCompleted && (
          <button
            onClick={() => onEdit(later)}
            className="flex-1 py-3 px-4 text-base font-bold rounded-[10px] border-[2.5px] border-border-color bg-white hover:border-lavender hover:bg-lavender-light transition-all active:scale-95 flex items-center justify-center gap-2 lowercase shadow-[4px_4px_0_var(--primary-teal)]"
          >
            <Pencil className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={() => setShowDeleteModal(true)}
          className="py-3 px-4 rounded-[10px] border-[2.5px] border-red-500 bg-white hover:bg-red-50 transition-all active:scale-95 shadow-[4px_4px_0_#ef4444]"
        >
          <Trash2 className="w-5 h-5 text-red-500" />
        </button>
      </div>
    </div>

    {/* Delete Confirmation Modal */}
    {showDeleteModal && (
      <div className="fixed inset-0 z-50">
        <div
          className="absolute inset-0 bg-black bg-opacity-40 animate-fade-in"
          onClick={() => setShowDeleteModal(false)}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-[20px] p-8 border-[2.5px] border-border-color shadow-[8px_8px_0_var(--primary-teal)] w-[90%] max-w-sm animate-slide-up">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-5 border-[2.5px] border-red-500">
              <Trash2 className="w-10 h-10 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-3 lowercase">delete task?</h3>
            <p className="text-base text-text-secondary mb-6 font-semibold">
              are you sure you want to delete <span className="font-bold text-primary-pink">"{later.taskName}"</span>?
            </p>
            <div className="flex gap-4 w-full">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 px-4 text-base font-bold rounded-[10px] border-[2.5px] border-border-color bg-white hover:bg-gray-50 transition-all active:scale-95 lowercase shadow-[4px_4px_0_var(--primary-teal)]"
              >
                cancel
              </button>
              <button
                onClick={() => {
                  onDelete(later);
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-3 px-4 text-base font-bold rounded-[10px] border-[2.5px] border-red-500 bg-red-500 text-white hover:bg-red-600 hover:border-red-600 transition-all active:scale-95 lowercase shadow-[4px_4px_0_#ef4444]"
              >
                delete
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
