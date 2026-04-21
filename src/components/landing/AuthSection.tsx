"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, GraduationCap, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/primitives";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { UserRole } from "@/types";
import { cn } from "@/lib/utils";

type Mode = "login" | "register";

export function AuthSection() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<Mode>("login");
  const [role, setRole] = useState<UserRole>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register } = useUser();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password)               { setError(t.landing.authErrorFields);   return; }
    if (mode === "register" && !name)      { setError(t.landing.authErrorName);     return; }
    if (password.length < 6)               { setError(t.landing.authErrorPassword); return; }

    setLoading(true);
    try {
      if (mode === "login") await login(email, password, role);
      else                   await register(name, email, password, role);
      router.push("/dashboard");
    } catch {
      setError(t.landing.authErrorGeneric);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="auth-section" className="border-t border-border/60 bg-card/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">
            {t.landing.authEyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {mode === "login" ? t.landing.authTitleLogin : t.landing.authTitleRegister}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {mode === "login" ? t.landing.authSubtitleLogin : t.landing.authSubtitleRegister}
          </p>
        </div>

        {/* Card */}
        <div className="mx-auto max-w-md">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/20">
            {/* Mode tabs */}
            <div className="flex border-b border-border">
              {(["login", "register"] as Mode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setError(""); }}
                  className={cn(
                    "flex-1 py-3.5 text-sm font-medium transition-colors",
                    mode === m ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {m === "login" ? t.landing.authTabLogin : t.landing.authTabRegister}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Role picker */}
              <div>
                <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.landing.authIam}
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {(["student", "teacher"] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-all",
                        role === r
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-border/80 hover:text-foreground"
                      )}
                    >
                      {r === "student" ? <GraduationCap className="size-4" /> : <User className="size-4" />}
                      {r === "student" ? t.common.student : t.common.teacher}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              {mode === "register" && (
                <div className="space-y-1.5">
                  <Label htmlFor="name">{t.landing.authFullName}</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={t.landing.authFullNamePh}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email">{t.landing.authEmail}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t.landing.authEmailPh}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password">{t.landing.authPassword}</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPass ? "text" : "password"}
                    placeholder={mode === "register" ? t.landing.authPasswordPh : t.landing.authPasswordPhLogin}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  {error}
                </p>
              )}

              {/* Submit */}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <><Loader2 className="size-4 animate-spin" /> {t.landing.authLoading}</>
                ) : mode === "login" ? t.landing.authLoginBtn : t.landing.authRegisterBtn}
              </Button>

              {/* Switch mode */}
              <p className="text-center text-sm text-muted-foreground">
                {mode === "login" ? t.landing.authNoAccount : t.landing.authHaveAccount}{" "}
                <button
                  type="button"
                  onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
                  className="text-primary hover:underline font-medium"
                >
                  {mode === "login" ? t.landing.authTabRegister : t.landing.authTabLogin}
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
