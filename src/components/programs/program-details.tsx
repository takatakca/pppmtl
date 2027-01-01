import { usePPP } from "@/context/ppp-store";
import { inLanguage, type ProgramLiveContent } from "@/config/programs";

/**
 * How an ACTIVE program works and its conditions. Every sentence comes from the owner's approved wording in
 * `src/config/programs.ts`; this component adds two headings and nothing else. It is never rendered while a
 * program is off.
 */
export function ProgramDetails({ content }: { content: ProgramLiveContent }) {
  const { t } = usePPP();

  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-2xl uppercase leading-none">
        {t("How it works", "Comment ça fonctionne", "Cómo funciona")}
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
        {content.steps.map((step) => (
          <li key={step.en}>{inLanguage(step, t)}</li>
        ))}
      </ol>
      <h2 className="mt-6 font-display text-2xl uppercase leading-none">
        {t("Conditions", "Conditions", "Condiciones")}
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
        {content.terms.map((term) => (
          <li key={term.en}>{inLanguage(term, t)}</li>
        ))}
      </ul>
    </div>
  );
}
