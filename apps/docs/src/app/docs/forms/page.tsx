import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { CreateAgentForm } from '@/examples/guides/create-agent-form';
import { getGuideSource } from '@/lib/examples';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Accessible React forms',
  description:
    'Build accessible React forms with labels, help text, validation and errors that screen readers announce. No form library needed.',
  path: '/docs/forms',
});

export default function FormsPage() {
  return (
    <DocPage
      href="/docs/forms"
      title="Forms"
      lead="Give a field a label, help and an error, and they are linked for you. Every control works with a plain form element and FormData."
    >
      <DocHeading>Try it</DocHeading>
      <p className="hy-doc-text">
        Submit it empty. Each error appears beside its field, and focus moves to the first one.
      </p>
      <div className="hy-preview-card hy-guide-demo">
        <CreateAgentForm />
      </div>

      <DocHeading>The code</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock title="create-agent-form.tsx" code={getGuideSource('create-agent-form.tsx')} />
      </div>

      <DocHeading>What the fields do for you</DocHeading>
      <dl className="hy-facts">
        <div>
          <dt>label</dt>
          <dd>Linked to the control, so clicking it moves focus there.</dd>
        </div>
        <div>
          <dt>description</dt>
          <dd>Read out after the label, when the control gets focus.</dd>
        </div>
        <div>
          <dt>error</dt>
          <dd>
            Marks the control invalid and is announced when it appears. The help text stays, so
            people can still read the rule they missed.
          </dd>
        </div>
        <div>
          <dt>name</dt>
          <dd>Includes the value in FormData, for Select, Checkbox, Switch and RadioGroup too.</dd>
        </div>
      </dl>

      <DocHeading>Using a form library</DocHeading>
      <p className="hy-doc-text">
        Input and Textarea forward their ref and accept every native prop, so spread what your
        library returns. For Select, Checkbox and RadioGroup, connect the value and its change
        handler.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          code={`<Input label="Name" error={errors.name?.message} {...register('name')} />

<Checkbox
  label="Email me"
  checked={field.value}
  onCheckedChange={(checked) => field.onChange(checked === true)}
/>`}
        />
      </div>

      <DocHeading>Writing good errors</DocHeading>
      <ul className="hy-notes">
        <li>Say how to fix it. “Choose a model” helps more than “Required”.</li>
        <li>Check on submit first. Correcting people while they type gets in the way.</li>
        <li>Keep the submit button enabled, so people can find out what is missing.</li>
      </ul>
    </DocPage>
  );
}
