import SectionHeading from "@/components/SectionHeading";
import { meetupGuide } from "@/data/meetup";

function renderInline(text) {
  const parts = [];
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[1] != null) {
      parts.push(
        <strong key={key} className="font-medium text-foreground">
          {match[1]}
        </strong>,
      );
    } else {
      parts.push(
        <em key={key} className="italic text-foreground">
          {match[2]}
        </em>,
      );
    }
    key += 1;
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function MeetUp() {
  return (
    <>
      <SectionHeading eyebrow="Osaka" title="Meet up!" />

      <div className="space-y-6 px-5 pt-8 md:px-8">
        <h2 className="font-display text-[26px] leading-snug text-foreground">{meetupGuide.title}</h2>

        {meetupGuide.sections.map((section) => (
          <section key={section.heading} className="rounded-3xl border border-white/[0.07] bg-card/60 p-6">
            <h3 className="font-display text-[20px] leading-snug text-foreground">{section.heading}</h3>
            <ul className="mt-5 space-y-3.5">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-[12.5px] leading-relaxed text-muted-foreground">
                  <span className="mt-[7px] h-[3px] w-[3px] shrink-0 rounded-full bg-vermilion/70" />
                  <span>{renderInline(bullet)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
