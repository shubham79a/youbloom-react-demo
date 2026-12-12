import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>YouBloom Login</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Phase 1 scaffold ready. Login validation and mock auth will be added in Phase 2.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
