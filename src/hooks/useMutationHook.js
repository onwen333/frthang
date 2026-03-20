import { useMutation } from '@tanstack/react-query';

export const useMutationHooks = (fn, options = {}) => {
  return useMutation(fn, options);
};
