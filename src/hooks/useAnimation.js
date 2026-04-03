import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [currentMove, setCurrentMove] = useState('dance1');

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  const changeMove = useCallback((move) => {
    setCurrentMove(move);
  }, []);

  return { isPlaying, speed, currentMove, togglePlay, changeSpeed, changeMove };
}
