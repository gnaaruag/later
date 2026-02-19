import React from 'react';
import { ListTodo } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      <div className="w-24 h-24 rounded-full bg-pink-light flex items-center justify-center mb-6 border-[2.5px] border-primary-pink shadow-[8px_8px_0_var(--primary-teal)]">
        <ListTodo className="w-12 h-12 text-primary-pink" strokeWidth={2.5} />
      </div>
      <h3 className="text-2xl font-bold text-primary-pink mb-3 lowercase">
        no tasks yet
      </h3>
      <p className="text-base text-text-secondary font-semibold lowercase">
        tap the + button to create your first later
      </p>
    </div>
  );
}
