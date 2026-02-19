'use client';

import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { NudgeFrequency, CustomNudge } from '@/lib/db/schema';
import { NUDGE_FREQUENCY_LABELS } from '@/lib/utils/constants';

interface NudgeFrequencyPickerProps {
  value: NudgeFrequency;
  customValue?: CustomNudge;
  onChange: (frequency: NudgeFrequency, custom?: CustomNudge) => void;
  label?: string;
}

const presetFrequencies: NudgeFrequency[] = [
  NudgeFrequency.THIRTY_MINUTES,
  NudgeFrequency.HOURLY,
  NudgeFrequency.THREE_HOURS,
  NudgeFrequency.SIX_HOURS,
  NudgeFrequency.TWELVE_HOURS,
  NudgeFrequency.DAILY,
  NudgeFrequency.TWO_DAYS,
  NudgeFrequency.WEEKLY,
  NudgeFrequency.CUSTOM,
];

export default function NudgeFrequencyPicker({
  value,
  customValue,
  onChange,
  label,
}: NudgeFrequencyPickerProps) {
  const [isCustomMode, setIsCustomMode] = useState(value === NudgeFrequency.CUSTOM);
  const [customHours, setCustomHours] = useState(customValue?.hours || 0);
  const [customMinutes, setCustomMinutes] = useState(customValue?.minutes || 30);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const freq = Number(e.target.value) as NudgeFrequency;
    if (freq === NudgeFrequency.CUSTOM) {
      setIsCustomMode(true);
      onChange(freq, { hours: customHours, minutes: customMinutes });
    } else {
      setIsCustomMode(false);
      onChange(freq);
    }
  };

  const handleCustomChange = () => {
    onChange(NudgeFrequency.CUSTOM, { hours: customHours, minutes: customMinutes });
  };

  return (
    <div>
      {label && (
        <label className="block text-base font-bold mb-3 text-text-primary lowercase">
          {label}
        </label>
      )}

      {!isCustomMode ? (
        <div className="bg-orange-light rounded-[20px] p-6 border-[2.5px] border-border-color shadow-[8px_8px_0_var(--primary-teal)]">
          <label className="text-sm font-bold text-orange mb-3 block lowercase flex items-center gap-2">
            <Bell className="w-5 h-5 text-orange" />
            nudge frequency
          </label>
          <select
            value={value}
            onChange={handleSelectChange}
            className="w-full text-base font-bold px-4 py-3 rounded-[10px] border-[2.5px] border-border-color focus:border-primary-pink focus:shadow-[5px_5px_0_var(--primary-teal)] focus:outline-none transition-all bg-white"
          >
            {presetFrequencies.map((freq) => (
              <option key={freq} value={freq}>
                {NUDGE_FREQUENCY_LABELS[freq]}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className="bg-orange-light rounded-[20px] p-6 border-[2.5px] border-border-color shadow-[8px_8px_0_var(--primary-teal)]">
          <label className="text-sm font-bold text-orange mb-4 block lowercase flex items-center gap-2">
            <Bell className="w-5 h-5 text-orange" />
            custom interval
          </label>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-bold text-text-primary mb-2 block lowercase">hours</label>
              <input
                type="number"
                min="0"
                max="23"
                value={customHours}
                onChange={(e) => {
                  setCustomHours(Number(e.target.value));
                  handleCustomChange();
                }}
                className="w-full text-center text-base font-bold px-4 py-3 rounded-[10px] border-[2.5px] border-border-color focus:border-primary-pink focus:shadow-[5px_5px_0_var(--primary-teal)] focus:outline-none transition-all bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-text-primary mb-2 block lowercase">minutes</label>
              <select
                value={customMinutes}
                onChange={(e) => {
                  setCustomMinutes(Number(e.target.value));
                  handleCustomChange();
                }}
                className="w-full text-center text-base font-bold px-4 py-3 rounded-[10px] border-[2.5px] border-border-color focus:border-primary-pink focus:shadow-[5px_5px_0_var(--primary-teal)] focus:outline-none transition-all bg-white"
              >
                <option value={0}>00</option>
                <option value={15}>15</option>
                <option value={30}>30</option>
                <option value={45}>45</option>
              </select>
            </div>
          </div>
          <button
            onClick={() => {
              setIsCustomMode(false);
              onChange(NudgeFrequency.HOURLY);
            }}
            className="text-sm text-primary-pink mt-5 w-full font-bold hover:text-orange lowercase underline"
          >
            ← back to presets
          </button>
        </div>
      )}
    </div>
  );
}
