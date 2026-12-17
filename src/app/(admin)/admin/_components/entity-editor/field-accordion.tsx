"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface AccordionGroup {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function FieldAccordion({
  groups,
  defaultValue,
}: {
  groups: AccordionGroup[];
  defaultValue?: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultValue ?? groups[0]?.id}
      className="flex flex-col gap-3"
    >
      {groups.map((group) => (
        <AccordionItem key={group.id} value={group.id}>
          <AccordionTrigger>{group.title}</AccordionTrigger>
          <AccordionContent>{group.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
