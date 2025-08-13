import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

interface CounterProps {
  to: number;
}

const Counter: React.FC<CounterProps> = ({ to }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
        const node = ref.current;
        const controls = animate(0, to, {
            duration: 2,
            onUpdate(value) {
                node.textContent = Math.round(value).toString();
            }
        });
        return () => controls.stop();
    }
  }, [to, isInView]);

  return <span ref={ref}>0</span>;
};

export default Counter;
