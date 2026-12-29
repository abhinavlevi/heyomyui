'use client';

import { AgentQuestion, Button, type AgentQuestionAnswer } from '@heyomyui/ui';
import { useState } from 'react';

/** Ask before guessing | Press a number to choose. Once answered, it folds into one line. | 440 */
export function Single() {
  const [answer, setAnswer] = useState<AgentQuestionAnswer | null>(null);

  return (
    <>
      <AgentQuestion
        question="Where should I deploy this?"
        detail="The branch has not been tested in production yet."
        options={[
          {
            value: 'staging',
            label: 'Staging',
            description: 'Only your team can see it',
            recommended: true,
          },
          { value: 'production', label: 'Production', description: 'Live for everyone' },
        ]}
        answer={answer}
        onAnswer={setAnswer}
      />
      {answer ? (
        <Button size="sm" variant="ghost" onClick={() => setAnswer(null)}>
          Ask again
        </Button>
      ) : null}
    </>
  );
}

/** Several answers, or their own | multiple turns options into checkboxes. allowOther adds a text field. | 440 */
export function MultipleWithOther() {
  const [answer, setAnswer] = useState<AgentQuestionAnswer | null>(null);

  return (
    <AgentQuestion
      multiple
      allowOther
      question="What should the report cover?"
      options={[
        { value: 'cost', label: 'Cost per run' },
        { value: 'errors', label: 'Failed tools' },
        { value: 'speed', label: 'Response time' },
      ]}
      answer={answer}
      onAnswer={setAnswer}
      onSkip={() => setAnswer({ values: [] })}
    />
  );
}
