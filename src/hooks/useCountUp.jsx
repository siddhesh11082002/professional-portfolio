import { useState, useEffect } from 'react';

/**
 * A custom hook to animate a number counting up.
 * @param {number} end - The final number to count to.
 * @param {number} duration - The duration of the animation in milliseconds.
 * @param {boolean} start - A boolean to trigger the animation.
 */
const useCountUp = (end, duration = 1500, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
};

export default useCountUp;