import { format, formatDistanceToNow, isPast, differenceInDays } from 'date-fns';

export function formatDeadline(timestamp: number): string {
  const date = new Date(timestamp);
  return format(date, 'MMM d, yyyy h:mm a');
}

export function formatRelativeTime(timestamp: number): string {
  return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
}

export function isOverdue(timestamp: number): boolean {
  return isPast(new Date(timestamp));
}

export function getDaysUntilDeadline(timestamp: number): number {
  return differenceInDays(new Date(timestamp), new Date());
}

export function getMonths(): string[] {
  return [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
}

export function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getYears(count: number = 5): number[] {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => currentYear + i);
}

export function getHours(): number[] {
  return Array.from({ length: 24 }, (_, i) => i);
}

export function getMinutes(): number[] {
  return [0, 15, 30, 45];
}

export function formatHour(hour: number): string {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}

export function formatMinute(minute: number): string {
  return minute.toString().padStart(2, '0');
}
