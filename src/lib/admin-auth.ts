import { supabase } from "@/integrations/supabase/client";

export type AdminRole = "admin" | "super_admin" | null;

export async function getAdminRole(userId: string | undefined): Promise<AdminRole> {
  if (!userId) return null;

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin", {
    _user_id: userId,
  });
  if (adminError) throw adminError;
  if (!isAdmin) return null;

  const { data: isSuperAdmin, error: superAdminError } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "super_admin",
  });
  if (superAdminError) throw superAdminError;

  return isSuperAdmin ? "super_admin" : "admin";
}
