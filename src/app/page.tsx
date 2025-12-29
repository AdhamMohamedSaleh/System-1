import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="bg-background">
      <main className="flex flex-col justify-center text-center max-w-5xl mx-auto h-dvh">
        <div className="flex flex-col gap-6 p-12 rounded-xl border w-4/5 sm:max-w-96 mx-auto">
          <h1 className="text-4xl font-bold">
            Computer Repair Shop
          </h1>
          <p className="text-muted-foreground">
            Manage your repair tickets and customer information
          </p>
          <div className="flex flex-col gap-3 mt-4">
            <Button asChild size="lg">
              <Link href="/tickets">
                Login to Dashboard
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground">
              Demo Mode - No authentication required
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
