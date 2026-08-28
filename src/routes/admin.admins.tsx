import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/admins")({ component: AdminAdmins });

function AdminAdmins() {
  const { role } = useAuth();
  const queryClient = useQueryClient();
  const isSuper = role === "super_admin";

  const admins = useQuery({
    queryKey: ["user_roles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("id, user_id, email, role, created_at")
        .order("created_at");
      if (error) throw new Error(error.message);
      return data ?? [];
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("user_roles").delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["user_roles"] });
      toast.success("Huquq olib tashlandi");
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold">Administratorlar</h1>
      <p className="rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
        Yangi administrator qo‘shish uchun avval foydalanuvchi hisobini yarating, so‘ng unga
        administrator huquqini bering. Faqat <strong>super_admin</strong> huquqlarni o‘zgartira
        oladi.
      </p>

      {admins.isLoading ? (
        <Skeleton className="h-40 rounded-2xl" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="p-3">Email / ID</th>
                <th className="p-3">Rol</th>
                <th className="p-3 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {(admins.data ?? []).map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="p-3">{row.email ?? row.user_id}</td>
                  <td className="p-3 font-semibold">{row.role}</td>
                  <td className="p-3 text-right">
                    <Button
                      size="icon"
                      variant="outline"
                      disabled={!isSuper}
                      onClick={() => remove.mutate(row.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
              {(admins.data ?? []).length === 0 && (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-muted-foreground">
                    Ma’lumot yo‘q.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
