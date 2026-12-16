import { getSupabaseClient } from "@/lib/supabase";

export type SavedAssessment = {
  goal?: string;
  level?: string;
};

export type CloudProgress = {
  assessment: SavedAssessment | null;
  completedModules: string[];
  capstoneProjects: Record<string, unknown>;
  lang: string;
};

export async function fetchCloudProgress(
  userId: string
): Promise<CloudProgress | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("user_progress")
    .select("assessment, completed_modules, capstone_projects, lang")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) return null;

  return {
    assessment:
      data.assessment && typeof data.assessment === "object"
        ? (data.assessment as SavedAssessment)
        : null,
    completedModules: Array.isArray(data.completed_modules)
      ? data.completed_modules.filter(
          (item): item is string => typeof item === "string"
        )
      : [],
    capstoneProjects:
      data.capstone_projects && typeof data.capstone_projects === "object"
        ? (data.capstone_projects as Record<string, unknown>)
        : {},
    lang: typeof data.lang === "string" ? data.lang : "uz",
  };
}

export async function saveCloudProgress(
  userId: string,
  payload: CloudProgress
): Promise<boolean> {
  const supabase = getSupabaseClient();
  if (!supabase) return false;

  const { error } = await supabase.from("user_progress").upsert(
    {
      user_id: userId,
      assessment: payload.assessment,
      completed_modules: payload.completedModules,
      capstone_projects: payload.capstoneProjects,
      lang: payload.lang,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  return !error;
}