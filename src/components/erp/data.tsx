import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";

/** Suspense data hook: the route shows its pending state until the data arrives. */
export function useData<T>(key: unknown[], fn: () => Promise<T>) {
  return useSuspenseQuery({ queryKey: key, queryFn: fn }).data;
}

/** Runs a save or workflow action, shows the outcome, and refreshes every screen's data. */
export function useAction<A>(fn: (args: A) => Promise<unknown>, success: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: async () => {
      toast.success(success);
      await qc.invalidateQueries();
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
