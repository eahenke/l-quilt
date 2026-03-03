import type React from 'react';
import {
  createContext as createReactContext,
  useContext as useReactContext,
} from 'react';

type CreateContextOptions<T> = {
  defaultValue?: T;
  errorMessage?: string;
  name: Capitalize<string>;
};

type CreateContextReturn<T> = [React.Context<T>, () => T];

const getErrorMessage = (name: string): string => {
  return `use${name} cannot be used outside of a ${name}.Provider`;
};

export const createContext = <T>(
  options: CreateContextOptions<T>
): CreateContextReturn<T> => {
  const { name, errorMessage } = options;
  const Context = createReactContext<T | undefined>(undefined);
  Context.displayName = name;

  const useContext = () => {
    const contextValue = useReactContext(Context);
    if (!contextValue) {
      const error = new Error(errorMessage ?? getErrorMessage(name));
      error.name = `${name}Error`;

      throw error;
    }

    return contextValue;
  };

  return [Context, useContext] as CreateContextReturn<T>;
};
