import { Toaster as SonnerToaster } from "sonner";
import { useTheme } from "@/contexts/ThemeContext";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  return (
    <SonnerToaster
      theme={resolvedTheme}
      toastOptions={{
        classNames: {
          toast: "rounded-xl border bg-card text-foreground shadow-elevated",
          success: "border-success/30",
          error: "border-destructive/30",
        },
      }}
      position="bottom-center"
    />
  );
}
