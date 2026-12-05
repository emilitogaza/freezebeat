import { Snowflake } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export function SiteFooter() {
  return (
    <footer>
      <Section>
        <Container className="flex flex-col gap-3 text-ink-dim md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-2 font-[750] text-ink text-xl tracking-[-0.01em]">
            <span className="flex size-9 items-center justify-center rounded-4 bg-brand text-brand-ink">
              <Snowflake className="icon-5 icon-bold" />
            </span>
            Freezebeat
          </span>
          <p className="max-w-xl text-pretty md:text-right">
            Music by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By
            Attribution 4.0.
          </p>
        </Container>
      </Section>
    </footer>
  );
}
