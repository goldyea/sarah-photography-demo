import { SITE } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function PullQuote() {
  return (
    <Reveal className="pull-quote">
      <blockquote dangerouslySetInnerHTML={{ __html: SITE.pullQuote }} />
    </Reveal>
  );
}
