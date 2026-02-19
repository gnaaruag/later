'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';

interface ScrollPickerProps<T> {
  items: T[];
  selectedIndex: number;
  onChange: (index: number, item: T) => void;
  renderItem: (item: T) => string | React.ReactNode;
  itemHeight?: number;
}

export default function ScrollPicker<T>({
  items,
  selectedIndex,
  onChange,
  renderItem,
  itemHeight = 36,
}: ScrollPickerProps<T>) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  // Calculate the number of padding items needed
  const paddingCount = Math.floor(180 / itemHeight / 2);

  // Create padded items array with empty items for proper centering
  const paddedItems = [
    ...Array(paddingCount).fill(null),
    ...items,
    ...Array(paddingCount).fill(null),
  ];

  const scrollToIndex = useCallback((index: number, smooth = true) => {
    if (scrollRef.current) {
      const scrollPosition = index * itemHeight;
      scrollRef.current.scrollTo({
        top: scrollPosition,
        behavior: smooth ? 'smooth' : 'auto',
      });
    }
  }, [itemHeight]);

  // Initialize scroll position
  useEffect(() => {
    scrollToIndex(selectedIndex + paddingCount, false);
  }, []);

  useEffect(() => {
    setActiveIndex(selectedIndex);
  }, [selectedIndex]);

  const handleScroll = () => {
    if (!scrollRef.current) return;

    isScrollingRef.current = true;

    // Clear existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Calculate which item is centered
    const scrollTop = scrollRef.current.scrollTop;
    const centerIndex = Math.round(scrollTop / itemHeight);
    const actualIndex = centerIndex - paddingCount;

    if (actualIndex >= 0 && actualIndex < items.length) {
      setActiveIndex(actualIndex);
    }

    // Snap to center after scrolling stops
    scrollTimeoutRef.current = setTimeout(() => {
      const finalIndex = Math.round(scrollRef.current!.scrollTop / itemHeight);
      const actualFinalIndex = finalIndex - paddingCount;

      if (actualFinalIndex >= 0 && actualFinalIndex < items.length) {
        scrollToIndex(finalIndex, true);
        if (actualFinalIndex !== selectedIndex) {
          onChange(actualFinalIndex, items[actualFinalIndex]);
        }
      }

      isScrollingRef.current = false;
    }, 150);
  };

  const handleItemClick = (index: number) => {
    const actualIndex = index - paddingCount;
    if (actualIndex >= 0 && actualIndex < items.length) {
      setActiveIndex(actualIndex);
      scrollToIndex(index, true);
      onChange(actualIndex, items[actualIndex]);
    }
  };

  return (
    <div className="scroll-picker">
      <div
        ref={scrollRef}
        className="scroll-picker-inner"
        onScroll={handleScroll}
      >
        {paddedItems.map((item, index) => {
          const actualIndex = index - paddingCount;
          const isActive = actualIndex === activeIndex;

          return (
            <div
              key={index}
              className={`scroll-picker-item ${isActive ? 'active' : ''}`}
              style={{ height: `${itemHeight}px` }}
              onClick={() => handleItemClick(index)}
            >
              {item !== null ? renderItem(item) : ''}
            </div>
          );
        })}
      </div>
    </div>
  );
}
