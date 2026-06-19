import { useScrollReveal } from '../../hooks/useScrollReveal';
import type { ElementType, ReactNode } from 'react';

interface RevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: 'none' | 'sm' | 'md' | 'lg';
}

const delayClass = {
  none: 'delay-0',
  sm: 'delay-100',
  md: 'delay-200',
  lg: 'delay-300'
};

export function Reveal({ as = 'div', children, className = '', delay = 'none' }: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const Component = as;

  return (
    <Component
      ref={ref}
      className={`transition-all duration-700 ease-out ${delayClass[delay]} ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </Component>
  );
}
