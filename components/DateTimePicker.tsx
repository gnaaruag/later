'use client';

import React from 'react';
import { Calendar, Clock } from 'lucide-react';

interface DateTimePickerProps {
  value: number; // Unix timestamp
  onChange: (timestamp: number) => void;
  label?: string;
}

export default function DateTimePicker({ value, onChange, label }: DateTimePickerProps) {
  const date = new Date(value);

  // Format date for input (YYYY-MM-DD)
  const dateString = date.toISOString().split('T')[0];

  // Format time for input (HH:MM)
  const timeString = date.toTimeString().slice(0, 5);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value + 'T' + timeString);
    onChange(newDate.getTime());
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(dateString + 'T' + e.target.value);
    onChange(newDate.getTime());
  };

  return (
    <div>
      {label && (
        <label className="block text-base font-bold mb-3 text-text-primary lowercase">
          {label}
        </label>
      )}

      <div className="bg-lavender-light rounded-[20px] p-6 border-[2.5px] border-border-color shadow-[8px_8px_0_var(--primary-teal)]">
        <div className="grid grid-cols-1 gap-3">
          {/* Date Input */}
          <div>
            <label className="text-sm font-bold text-lavender mb-2 block lowercase flex items-center gap-2">
              <Calendar className="w-z h-5 text-lavender" />
              date
            </label>
            <input
              type="date"
              value={dateString}
              onChange={handleDateChange}
              className="w-full text-base font-bold px-4 py-3 rounded-[10px] border-[2.5px] border-border-color focus:border-primary-pink focus:shadow-[5px_5px_0_var(--primary-teal)] focus:outline-none transition-all bg-white"
              required
            />
          </div>

          {/* Time Input */}
          <div>
            <label className="text-sm font-bold text-lavender mb-2 block lowercase flex items-center gap-2">
              <Clock className="w-5 h-5 text-lavender" />
              time
            </label>
            <input
              type="time"
              value={timeString}
              onChange={handleTimeChange}
              className="w-full text-base font-bold px-4 py-3 rounded-[10px] border-[2.5px] border-border-color focus:border-primary-pink focus:shadow-[5px_5px_0_var(--primary-teal)] focus:outline-none transition-all bg-white"
              required
            />
          </div>
        </div>
      </div>
    </div>
  );
}
