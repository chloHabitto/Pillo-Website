import { Link } from "react-router-dom";
import { Pill } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
        <Pill className="h-10 w-10 text-muted-foreground" />
      </div>
      <h1 className="text-2xl font-extrabold text-foreground">Page not found</h1>
      <p className="text-muted-foreground mt-2 text-center max-w-xs">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-8 rounded-xl">
        <Link to="/">Go to Today</Link>
      </Button>
    </div>
  );
}
