import React from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function DetailPage() {
  const { id } = useParams();

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Detail Page #{id}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Detailed item view will be built in Phase 4.
      </p>
      <Link to="/" className="mt-4 inline-block">
        <Button variant="outline">Back to Main Page</Button>
      </Link>
    </main>
  );
}
