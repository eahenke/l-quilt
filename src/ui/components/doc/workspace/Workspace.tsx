import type { ReactNode } from 'react';

export const Workspace = ({ children }: { children: ReactNode }) => {
  return (
    <div className="bg-neutral-300 w-full h-full flex justify-center items-center">
      {children}
    </div>
  );
};
