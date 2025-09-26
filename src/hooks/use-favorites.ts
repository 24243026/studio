'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'pantrypal-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error('Failed to parse favorites from localStorage', error);
    }
  }, []);

  const saveFavorites = (newFavorites: string[]) => {
    try {
      setFavorites(newFavorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  };

  const addFavorite = useCallback((recipeName: string) => {
    saveFavorites([...favorites, recipeName]);
  }, [favorites]);

  const removeFavorite = useCallback((recipeName: string) => {
    saveFavorites(favorites.filter((fav) => fav !== recipeName));
  }, [favorites]);

  const isFavorite = useCallback((recipeName: string) => {
    return favorites.includes(recipeName);
  }, [favorites]);

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
