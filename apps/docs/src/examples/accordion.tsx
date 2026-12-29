'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@heyomyui/ui';

const QUESTIONS = [
  { id: 'models', question: 'Which models can I use?', answer: 'Any. You pass in the state.' },
  { id: 'tailwind', question: 'Do I need Tailwind?', answer: 'No. Styles are plain CSS.' },
  {
    id: 'server',
    question: 'Does it render on the server?',
    answer: 'Yes, in Next.js and others.',
  },
];

/** One at a time | collapsible lets people close the open one too. | 440 */
export function Single() {
  return (
    <Accordion type="single" collapsible defaultValue="models">
      {QUESTIONS.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** Several open | Better when people compare sections. | 440 */
export function Multiple() {
  return (
    <Accordion type="multiple" defaultValue={['models', 'server']}>
      {QUESTIONS.map(({ id, question, answer }) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
