'use client';

import React from 'react';
import { Flame } from 'lucide-react';
import { Criticality } from '@/lib/db/schema';
import { CRITICALITY_LABELS } from '@/lib/utils/constants';

interface CriticalityPickerProps {
  value: Criticality;
  onChange: (criticality: Criticality) => void;
  label?: string;
}

const criticalities: Criticality[] = [1, 2, 3, 4, 5];

export default function CriticalityPicker({ value, onChange, label }: CriticalityPickerProps) {
  return (
    <div>
      {label && (
        <label className="block text-base font-bold mb-3 text-text-primary lowercase">
          {label}
        </label>
      )}
      <div className="bg-pink-light rounded-[20px] p-5 border-[2.5px] border-border-color shadow-[8px_8px_0_var(--primary-teal)]">
        <label className="text-sm font-bold text-primary-pink mb-3 block lowercase flex items-center gap-2">
          <Flame className="w-5 h-5 text-primary-pink" />
          priority level
        </label>
        <div className="flex gap-2">
          {criticalities.map((crit) => (
            <button
              key={crit}
              onClick={() => onChange(crit)}
              className={`
                flex-1 py-2.5 rounded-[12px] transition-all active:scale-95 border-[2.5px] min-w-0
                ${value === crit
                  ? 'border-primary-pink bg-white shadow-[3px_3px_0_var(--primary-teal)]'
                  : 'border-border-color bg-white hover:border-primary-orange'
                }
              `}
              type="button"
              title={CRITICALITY_LABELS[crit]}
            >
              <div
                className="text-xl font-bold"
                
              >
                {crit}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
