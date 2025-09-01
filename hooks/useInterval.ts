
import React from 'react';

export const useInterval = <T extends Function,>(callback: T, delay: number | null) => {
  const savedCallback = React.useRef<T | null>(null);

  React.useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  React.useEffect(() => {
    if (delay !== null) {
      const id = setInterval(() => {
        if (savedCallback.current) {
          savedCallback.current();
        }
      }, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
};
