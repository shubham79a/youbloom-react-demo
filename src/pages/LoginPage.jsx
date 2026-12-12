import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, LogIn, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { getDemoPhoneNumber } from "@/services/authService";

/**
 * Login page with phone number validation and mock authentication.
 */
export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const demoPhone = getDemoPhoneNumber();
  const redirectPath = location.state?.from?.pathname || "/";

  if (isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  function handlePhoneChange(event) {
    setPhone(event.target.value);
    if (error) {
      setError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(phone);
    if (!result.success) {
      setError(result.error || "Unable to sign in. Please check your phone number.");
      return;
    }

    navigate(redirectPath, { replace: true });
  }

  function handleUseDemoPhone() {
    setPhone(demoPhone);
    setError("");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <div className="mb-6 flex flex-col items-center gap-2 text-center">
        <span className="rounded-md bg-primary px-4 py-1.5 text-xl font-bold tracking-wide text-primary-foreground shadow-sm">
          youbloom
        </span>
        <p className="text-sm text-muted-foreground">
          Sign in with your phone number to continue
        </p>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <p className="text-sm text-muted-foreground">
            Enter a valid phone number starting with <code className="font-mono">+254</code>.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="text-sm font-medium leading-none text-foreground"
              >
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={demoPhone}
                  value={phone}
                  onChange={handlePhoneChange}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "phone-error" : "phone-hint"}
                  className={error ? "border-destructive pl-9 focus-visible:ring-destructive" : "pl-9"}
                />
              </div>

              {error ? (
                <div
                  id="phone-error"
                  role="alert"
                  className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              ) : (
                <p id="phone-hint" className="text-xs text-muted-foreground">
                  Demo number:{" "}
                  <button
                    type="button"
                    onClick={handleUseDemoPhone}
                    className="font-mono font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {demoPhone}
                  </button>
                </p>
              )}
            </div>

            <Button type="submit" className="w-full">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Login</span>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
