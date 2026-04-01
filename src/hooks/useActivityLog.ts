import { useState, useEffect, useRef } from 'react';
import type { ActivityEntry, AdeStatus } from '../types/index.ts';

export function useActivityLog(initialEntries: string[], status: AdeStatus, cycleEntries?: string[]) {
  const [entries, setEntries] = useState<ActivityEntry[]>(
    initialEntries.map(text => ({ time: new Date().toLocaleTimeString(), text }))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const cycleIndex = useRef(0);

  useEffect(() => {
    if (status !== 'active' || !cycleEntries) return;
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
      const text = cycleEntries[cycleIndex.current % cycleEntries.length];
      cycleIndex.current += 1;
      setEntries(prev => [...prev.slice(-20), { time: timeStr, text }]);
    }, 4000);
    return () => clearInterval(interval);
  }, [status, cycleEntries]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [entries]);

  return { entries, containerRef };
}
