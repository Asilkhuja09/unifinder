import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { fromRow, type Application } from "@/lib/applications";

const COLUMNS =
  "id, university_id, university_name, status, round, deadline, checklist, notes" as const;

type Patch = Partial<Pick<Application, "status" | "round" | "deadline" | "checklist" | "notes">>;

/** The signed-in student's applications, with optimistic edits that roll back if the server refuses. */
export function useApplications() {
  const { user } = useAuth();
  // Keyed on the id: the user object is replaced on every token refresh.
  const userId = user?.id ?? null;
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const requestRef = useRef(0);

  const load = useCallback(async () => {
    const request = ++requestRef.current;
    if (!userId) {
      setApps([]);
      setFailed(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("applications")
      .select(COLUMNS)
      .eq("user_id", userId)
      .order("created_at", { ascending: true });
    if (request !== requestRef.current) return;
    if (error) console.error("[applications] load failed", error);
    setFailed(!!error);
    setApps((data ?? []).map(fromRow));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    setApps([]);
    void load();
  }, [load]);

  /** Returns an error message, or null on success. */
  const add = useCallback(
    async (universityId: string, universityName: string): Promise<string | null> => {
      if (!userId) return "Sign in first.";
      const { data, error } = await supabase
        .from("applications")
        .insert({ user_id: userId, university_id: universityId, university_name: universityName })
        .select(COLUMNS)
        .single();
      if (error || !data) {
        console.error("[applications] add failed", error);
        return "Could not add the application.";
      }
      setApps((a) => [...a, fromRow(data)]);
      return null;
    },
    [userId],
  );

  const update = useCallback(
    async (id: string, patch: Patch): Promise<string | null> => {
      if (!userId) return "Sign in first.";
      setApps((a) => a.map((x) => (x.id === id ? { ...x, ...patch } : x)));
      const { error } = await supabase
        .from("applications")
        .update({
          ...(patch.status !== undefined && { status: patch.status }),
          ...(patch.round !== undefined && { round: patch.round }),
          ...(patch.deadline !== undefined && { deadline: patch.deadline }),
          ...(patch.checklist !== undefined && { checklist: [...patch.checklist] }),
          ...(patch.notes !== undefined && { notes: patch.notes }),
        })
        .eq("id", id)
        .eq("user_id", userId);
      if (error) {
        console.error("[applications] update failed", error);
        void load();
        return "Could not save the change.";
      }
      return null;
    },
    [userId, load],
  );

  const remove = useCallback(
    async (id: string): Promise<string | null> => {
      if (!userId) return "Sign in first.";
      setApps((a) => a.filter((x) => x.id !== id));
      const { error } = await supabase
        .from("applications")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);
      if (error) {
        console.error("[applications] remove failed", error);
        void load();
        return "Could not remove the application.";
      }
      return null;
    },
    [userId, load],
  );

  return { user, apps, loading, failed, add, update, remove, reload: load };
}
