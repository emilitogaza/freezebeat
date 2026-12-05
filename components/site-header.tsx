import { Snowflake } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/layout/container";

export function SiteHeader() {
  return (
    <header className="absolute top-3 right-0 left-0 z-10">
      <Container>
        <div className="flex h-18 items-center justify-between md:h-20 lg:h-22">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-2 font-[750] text-ink text-xl tracking-[-0.01em] outline-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/70"
          >
            <span className="flex size-9 items-center justify-center rounded-4 bg-brand text-brand-ink">
              <Snowflake className="icon-5 icon-bold" />
            </span>
            Freezebeat
          </Link>
          <Button asChild>
            <Link href="/play">Start playing</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
