import { useState, useEffect } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mall-favorites');
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

  const toggleFavorite = (nodeId: string) => {
    setFavorites(prev => {
      const updated = prev.includes(nodeId)
        ? prev.filter(id => id !== nodeId)
        : [...prev, nodeId];
      localStorage.setItem('mall-favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorited = (nodeId: string) => favorites.includes(nodeId);

  return { favorites, toggleFavorite, isFavorited };
}