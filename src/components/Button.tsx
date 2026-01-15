import type { MouseEventHandler, ReactNode } from 'react';
import './Button.css';

type ButtonProps = {
  children: ReactNode;
  type?: 'primary' | 'secondary';
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const Button = ({ children, type = 'primary', onClick }: ButtonProps) => {
  const className = type === 'primary' ? 'btn-primary' : 'btn-secondary';

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
