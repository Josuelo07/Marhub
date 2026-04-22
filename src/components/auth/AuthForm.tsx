"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, GraduationCap, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/primitives";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { UserRole } from "@/types";
import { cn } from "@/lib/utils";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const { t } = useLanguage();
  const { login, register } = useUser();
  const router = useRouter();

  const [role, setRole] = useState<UserRole>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password)          { setError(t.landing.authErrorFields);   return; }
    if (mode === "register" && !name) { setError(t.landing.authErrorName);     return; }
    if (password.length < 6)          { setError(t.landing.authErrorPassword); return; }

    setLoading(true);
    try {
      if (mode === "login") await login(email, password, role);
      else                  await register(name, email, password, role);
      router.push("/dashboard");
    } catch {
      setError(t.landing.authErrorGeneric);
    } finally {
      setLoading(false);
    }
  }

  const isLogin = mode === "login";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 size-[600px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute -bottom-40 right-0 size-[500px] rounded-full bg-violet-500/8 blur-[120px]" />
      </div>

      {/* Back link */}
      <div className="relative z-10 px-6 pt-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          {t.landing.authBackHome}
        </Link>
      </div>

      {/* Centered card */}
      <div className="relative z-10 flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-10 lg:px-8">
        <div className="w-full max-w-md animate-fade-in">
          {/* Brand + title */}
          <div className="mb-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-6 group"
              aria-label="MarHub"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition-shadow">
                <GraduationCap className="size-5 text-white" />
              </div>
              <span className="text-xl font-semibold tracking-tight">MarHub</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {isLogin ? t.landing.authTitleLogin : t.landing.authTitleRegister}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {isLogin ? t.landing.authSubtitleLogin : t.landing.authSubtitleRegister}
            </p>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-6 sm:p-8 shadow-2xl shadow-black/30">
            <form onSubmit={handleSubmit} className="space-y-5">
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

              {/* Name (register only) */}
              {!isLogin && (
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
                    placeholder={isLogin ? t.landing.authPasswordPhLogin : t.landing.authPasswordPh}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPass ? "Hide password" : "Show password"}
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
              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> {t.landing.authLoading}
                  </>
                ) : isLogin ? (
                  t.landing.authLoginBtn
                ) : (
                  t.landing.authRegisterBtn
                )}
              </Button>
            </form>
          </div>

          {/* Switch mode */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isLogin ? t.landing.authNoAccount : t.landing.authHaveAccount}{" "}
            <Link
              href={isLogin ? "/register" : "/login"}
              className="text-primary hover:underline font-medium"
            >
              {isLogin ? t.landing.authSignUpLink : t.landing.authLoginLink}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
