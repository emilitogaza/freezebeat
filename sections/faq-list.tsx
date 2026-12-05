import { Accordion } from "@/components/accordion";
import { Container } from "@/components/layout/container";
import { cardTheme, Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/section-intro";
import { hasSectionIntroContent, type SectionIntroFields } from "@/lib/utils";

export type FAQListProps = SectionIntroFields & {
  section_theme?: string;
  faqlist?: { question: string; answer: string | string[] }[];
};

export function FAQList(props: FAQListProps) {
  const { overline, title, description, section_theme, faqlist } = props;

  const items = faqlist ?? [];
  const column1 = items.filter((_, index) => index % 2 === 0);
  const column2 = items.filter((_, index) => index % 2 === 1);
  const cardClassName = cardTheme(section_theme);

  return (
    <Section data-slice-type="faq" data-slice-variation="list">
      <Container>
        {hasSectionIntroContent(props) && (
          <SectionIntro
            overline={overline}
            title={title}
            description={description}
            align="center"
            overlineClassName="bg-fill-raised text-ink"
            textBalance={true}
          />
        )}

        <div className="mt-8 flex flex-col gap-3 md:hidden lg:mt-12">
          {items.map((item) => (
            <Accordion key={item.question} {...item} className={cardClassName} />
          ))}
        </div>

        <div className="mt-8 hidden gap-3 md:flex lg:mt-12">
          {[column1, column2].map((column, index) => (
            <div key={index} className="flex flex-1 flex-col gap-3">
              {column.map((item) => (
                <Accordion key={item.question} {...item} className={cardClassName} />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
