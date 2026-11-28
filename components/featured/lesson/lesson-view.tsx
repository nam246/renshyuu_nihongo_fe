"use client";

import { useState } from "react";
import { SectionTabs, type SectionId } from "./section-tabs";
import { VocabularySection } from "./vocabulary-section";
import { KanjiSection } from "./kanji-section";
import { GrammarSection } from "./grammar-section";
import { ListeningSection } from "./listening-section";
import { ReadingSection } from "./reading-section";
import { Grammar, Kanji, Vocabulary } from "@/types/types";

export function LessonView({
  vocabularies,
  kanjis,
  grammars,
}: {
  vocabularies: Vocabulary[];
  kanjis: Kanji[];
  grammars: Grammar[];
}) {
  const lesson = {
    vocabularies,
    kanjis,
  };

  const sections: { id: Exclude<SectionId, "all">; node: React.ReactNode }[] = [
  { id: "tango", node: <VocabularySection vocabularies={vocabularies} /> },
  { id: "kanji", node: <KanjiSection lesson={lesson} /> },
  { id: "bunpou", node: <GrammarSection grammars={grammars} /> },
  { id: "choukai", node: <ListeningSection /> },
  { id: "dokkai", node: <ReadingSection /> },
];
  const [active, setActive] = useState<SectionId>("all");

  const change = (id: SectionId) => {
    setActive(id);
    if (id !== "all") requestAnimationFrame(() => document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: "smooth" }));
  };

  return (
    <>
      <SectionTabs active={active} onChange={change} />
      <div className="flex flex-col gap-14">
        {sections.map(({ id, node }) => (
          <div key={id} hidden={active !== "all" && active !== id}>
            {node}
          </div>
        ))}
      </div>
    </>
  );
}