<<<<<<< HEAD
import { useState, useEffect } from 'react';

export interface RouteRecord {
  id: string;
  startId: string;
  endId: string;
  startName: string;
  endName: string;
  distance: number;
  timestamp: number;
}

export function useRouteHistory() {
  const [history, setHistory] = useState<RouteRecord[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mall-route-history');
      if (saved) setHistory(JSON.parse(saved));
    } catch {}
  }, []);

  const addRoute = (route: Omit<RouteRecord, 'id' | 'timestamp'>) => {
    setHistory(prev => {
      // avoid duplicate of last route
      const last = prev[0];
      if (last && last.startId === route.startId && last.endId === route.endId) return prev;
      const record: RouteRecord = { ...route, id: Date.now().toString(), timestamp: Date.now() };
      const updated = [record, ...prev].slice(0, 8);
      localStorage.setItem('mall-route-history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('mall-route-history');
  };

  return { history, addRoute, clearHistory };
=======
import { useState, useEffect } from 'react';

export interface RouteRecord {
  id: string;
  startId: string;
  endId: string;
  startName: string;
  endName: string;
  distance: number;
  timestamp: number;
}

export function useRouteHistory() {
  const [history, setHistory] = useState<RouteRecord[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mall-route-history');
      if (saved) setHistory(JSON.parse(saved));
    } catch {}
  }, []);

  const addRoute = (route: Omit<RouteRecord, 'id' | 'timestamp'>) => {
    setHistory(prev => {
      // avoid duplicate of last route
      const last = prev[0];
      if (last && last.startId === route.startId && last.endId === route.endId) return prev;
      const record: RouteRecord = { ...route, id: Date.now().toString(), timestamp: Date.now() };
      const updated = [record, ...prev].slice(0, 8);
      localStorage.setItem('mall-route-history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('mall-route-history');
  };

  return { history, addRoute, clearHistory };
>>>>>>> f3d94586ac05c1b78b1091b6cb2575f2c4f57380
}