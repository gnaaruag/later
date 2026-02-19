'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import TaskList from '@/components/TaskList';
import CreateTaskModal from '@/components/CreateTaskModal';
import EditTaskModal from '@/components/EditTaskModal';
import { useLaters } from '@/lib/hooks/useLaters';
import { Later } from '@/lib/db/schema';

export default function Home() {
  const { laters, loading, addLater, editLater, toggleComplete, removeLater } = useLaters();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [laterToEdit, setLaterToEdit] = useState<Later | null>(null);

  const handleEdit = (later: Later) => {
    setLaterToEdit(later);
    setIsEditModalOpen(true);
  };

  const handleToggleComplete = async (later: Later) => {
    await toggleComplete(later);
  };

  const handleDelete = async (later: Later) => {
    await removeLater(later.id);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-text-secondary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <header className="bg-primary-pink px-8 py-6 border-b-[2.5px] border-primary-teal">
        <div className="flex items-center justify-between max-w-2xl mx-auto px-2">
          <h1 className="text-4xl font-bold text-white lowercase">later</h1>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="w-12 h-12 rounded-full bg-white border-[2.5px] border-primary-teal flex items-center justify-center text-primary-pink hover:bg-orange-light transition-all active:scale-95 shadow-[4px_4px_0_var(--primary-teal)]"
            aria-label="Create new task"
          >
            <Plus className="w-6 h-6" strokeWidth={3} />
          </button>
        </div>
      </header>

      {/* Task List */}
      <main className="px-8 py-10 max-w-2xl mx-auto">
        <TaskList
          laters={laters}
          onEdit={handleEdit}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
        />
      </main>

      {/* Modals */}
      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={addLater}
      />

      <EditTaskModal
        isOpen={isEditModalOpen}
        later={laterToEdit}
        onClose={() => {
          setIsEditModalOpen(false);
          setLaterToEdit(null);
        }}
        onUpdate={async (id, updates) => {
          await editLater(id, updates);
        }}
      />
    </div>
  );
}
