"use client";

import { useEffect } from "react";

export default function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no pudo cargarse
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocurrió un error inesperado. Puedes intentarlo de nuevo.
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}
