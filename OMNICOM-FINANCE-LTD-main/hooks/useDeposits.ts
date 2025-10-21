// hooks/useDeposits.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export function useDeposits() {
  return useQuery({
    queryKey: ['deposits'],
    queryFn: async () => {
      const response = await fetch('/api/deposits');
      if (!response.ok) {
        throw new Error('Failed to fetch deposits');
      }
      return response.json();
    },
  });
}

export function useCreateDeposit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (depositData: any) => {
      const response = await fetch('/api/deposits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(depositData),
      });

      if (!response.ok) {
        throw new Error('Failed to create deposit');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deposits'] });
    },
  });
}
