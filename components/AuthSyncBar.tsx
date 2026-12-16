"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  CloudProgress,
  fetchCloudProgress,
  saveCloudProgress,
} from "@/lib/sync";

const ASSESSMENT_KEY = "ai_academy_assessment_v1";
const COMPLETED_KEY = "ai_academy_completed_modules_v1";
const CAPSTONE_KEY = "ai_academy_capstone_v1";
const LANG_KEY = "ai_academy_lang_v1";

type AuthSyncBarProps = {
  onCloudLoaded?: (progress: CloudProgress) => void;
};

function readLocalProgress(): CloudProgress {
  let assessment: CloudProgress["assessment"] = null;
  let completedModules: string[] = [];
  let capstoneProjects: Record<string, unknown> = {};
  let lang = "uz";

  try {
    const rawAssessment = window.localStorage.getItem(ASSESSMENT_KEY);
    if (rawAssessment) {
      assessment = JSON.parse(rawAssessment);
    }

    const rawCompleted = window.localStorage.getItem(COMPLETED_KEY);
    if (rawCompleted) {
      const parsed = JSON.parse(rawCompleted);
      if (Array.isArray(parsed)) {
        completedModules = parsed.filter(
          (item): item is string => typeof item === "string"
        );
      }
    }

    const rawCapstone = window.localStorage.getItem(CAPSTONE_KEY);
    if (rawCapstone) {
      const parsedCapstone = JSON.parse(rawCapstone);
      if (parsedCapstone && typeof parsedCapstone === "object") {
        capstoneProjects = parsedCapstone as Record<string, unknown>;
      }
    }

    const rawLang = window.localStorage.getItem(LANG_KEY);
    if (rawLang) {
      lang = rawLang;
    }
  } catch {
    // localStorage o'qishda muammo bo'lsa jim davom etamiz
  }

  return { assessment, completedModules, capstoneProjects, lang };
}

function writeLocalProgress(progress: CloudProgress) {
  try {
    if (progress.assessment) {
      window.localStorage.setItem(
        ASSESSMENT_KEY,
        JSON.stringify(progress.assessment)
      );
    }
    window.localStorage.setItem(
      COMPLETED_KEY,
      JSON.stringify(progress.completedModules)
    );
    window.localStorage.setItem(
      CAPSTONE_KEY,
      JSON.stringify(progress.capstoneProjects)
    );
    if (progress.lang) {
      window.localStorage.setItem(LANG_KEY, progress.lang);
    }
  } catch {
    // yozishda muammo bo'lsa jim davom etamiz
  }
}

export default function AuthSyncBar({ onCloudLoaded }: AuthSyncBarProps) {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getSession().then(async ({ data }) => {
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        const cloud = await fetchCloudProgress(currentUser.id);
        if (cloud) {
          writeLocalProgress(cloud);
          onCloudLoaded?.(cloud);
        }
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const nextUser = session?.user ?? null;
        setUser(nextUser);
        if (nextUser) {
          const cloud = await fetchCloudProgress(nextUser.id);
          if (cloud) {
            writeLocalProgress(cloud);
            onCloudLoaded?.(cloud);
          }
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [onCloudLoaded]);

  if (!configured) {
    return null;
  }

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase || !email.trim() || !password.trim()) return;

    setBusy(true);
    setStatusMsg(null);

    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setStatusMsg(error.message);
        } else if (data.user) {
          const cloud = await fetchCloudProgress(data.user.id);
          if (cloud) {
            writeLocalProgress(cloud);
            onCloudLoaded?.(cloud);
          } else {
            await saveCloudProgress(data.user.id, readLocalProgress());
          }
          setStatusMsg("✓ Akkauntga kirildi va ma'lumotlar sinxronlandi.");
          setPassword("");
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (error) {
          setStatusMsg(error.message);
        } else {
          if (data.user && data.session) {
            await saveCloudProgress(data.user.id, readLocalProgress());
            setStatusMsg("✓ Akkaunt yaratildi va natijalar bulutga saqlandi.");
          } else {
            setStatusMsg(
              "✓ Ro'yxatdan o'tildi. Emailingizni tasdiqlab, tizimga kiring."
            );
          }
          setPassword("");
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSyncNow = async () => {
    if (!user) return;
    setBusy(true);
    setStatusMsg(null);
    const ok = await saveCloudProgress(user.id, readLocalProgress());
    setBusy(false);
    setStatusMsg(
      ok
        ? "✓ Joriy natijalar Supabase bulutiga saqlandi."
        : "Sinxronlashda xatolik yuz berdi."
    );
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setBusy(true);
    await supabase.auth.signOut();
    setBusy(false);
    setStatusMsg("Tizimdan chiqildi (localStorage saqlangan holda qoldi).");
  };

  return (
    <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
      {user ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-300 sm:text-sm">
            <span className="font-semibold text-emerald-400">● Bulutli akkaunt:</span>{" "}
            <span className="font-mono text-white">{user.email}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={handleSyncNow}
              className="rounded-lg border border-indigo-500/40 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25 disabled:opacity-50"
            >
              Bulutga saqlash (Sync)
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={handleSignOut}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 disabled:opacity-50"
            >
              Chiqish
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleAuthSubmit}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <div className="text-xs text-slate-300">
            <span className="font-semibold text-white">Bulutli sinxronlash:</span>{" "}
            natijalarni boshqa qurilmada ham saqlash uchun kiring.
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parol (min 6 belgi)"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
            >
              {mode === "signin" ? "Kirish" : "Ro‘yxatdan o‘tish"}
            </button>
            <button
              type="button"
              onClick={() =>
                setMode((prev) => (prev === "signin" ? "signup" : "signin"))
              }
              className="rounded-lg border border-slate-800 px-2.5 py-1.5 text-xs text-slate-400 hover:text-white"
            >
              {mode === "signin" ? "Akkaunt ochish" : "Kirishga qaytish"}
            </button>
          </div>
        </form>
      )}
      {statusMsg && (
        <p className="mt-2.5 text-xs font-medium text-indigo-200">{statusMsg}</p>
      )}
    </div>
  );
}