import type { SectionConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

type PlaceholderProps = {
  title?: string;
  description?: string;
};

function getPlaceholderProps(props: Record<string, unknown> | undefined): PlaceholderProps {
  if (!props) return {};
  return {
    title: typeof props.title === "string" ? props.title : undefined,
    description: typeof props.description === "string" ? props.description : undefined,
  };
}

export function PlaceholderSection(config: SectionConfig) {
  const { title, description } = getPlaceholderProps(config.props);
  return (
    <SectionWrapper id={config.id}>
      <Container>
        {title ? <h2 className="text-2xl font-semibold text-foreground">{title}</h2> : null}
        {description ? (
          <p className="mt-2 text-muted">{description}</p>
        ) : null}
      </Container>
    </SectionWrapper>
  );
}
