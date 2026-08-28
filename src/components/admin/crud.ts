import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

// Generic CRUD needs a loosely-typed client: the table name is dynamic.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

export function useCrud<T extends { id: string }>(
  table: string,
  queryKey: string,
  fetcher: () => Promise<T[]>,
) {
  const queryClient = useQueryClient();
  const list = useQuery({ queryKey: [queryKey, "admin"], queryFn: fetcher });

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: [queryKey, "admin"] });
    void queryClient.invalidateQueries({ queryKey: [queryKey] });
  };

  const save = useMutation({
    mutationFn: async (values: Record<string, unknown> & { id?: string }) => {
      const { id, ...rest } = values;
      const query = id ? db.from(table).update(rest).eq("id", id) : db.from(table).insert(rest);
      const { error } = await query;
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      invalidate();
      toast.success("Saqlandi");
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db.from(table).delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      invalidate();
      toast.success("O‘chirildi");
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  return { list, save, remove };
}

export function useDialogState<T>() {
  const [item, setItem] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  return {
    item,
    open,
    setOpen,
    openFor: (next: T | null) => {
      setItem(next);
      setOpen(true);
    },
  };
}
