import { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:opacity-90',
        className,
      )}
      {...props}
    />
  );
}
