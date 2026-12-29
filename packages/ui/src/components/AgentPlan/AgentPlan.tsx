import { Check, Minus, X } from 'lucide-react';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Progress } from '../Progress/Progress';

export type AgentPlanStepStatus = 'pending' | 'active' | 'complete' | 'error' | 'skipped';

export interface AgentPlanStep {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  status: AgentPlanStepStatus;
}

export interface AgentPlanProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  steps: AgentPlanStep[];
  title?: string;
}

const STATUS_TEXT: Record<AgentPlanStepStatus, string> = {
  pending: 'Not started',
  active: 'In progress',
  complete: 'Complete',
  error: 'Failed',
  skipped: 'Skipped',
};

const STATUS_ICON: Partial<Record<AgentPlanStepStatus, ReactNode>> = {
  complete: <Check size={12} strokeWidth={3} />,
  error: <X size={12} strokeWidth={3} />,
  skipped: <Minus size={12} strokeWidth={3} />,
};

export const AgentPlan = forwardRef<HTMLDivElement, AgentPlanProps>(
  ({ className, steps, title = 'Plan', ...props }, ref) => {
    const complete = steps.filter((step) => step.status === 'complete').length;

    return (
      <div ref={ref} className={cx('hy-agent-plan', className)} {...props}>
        <div className="hy-agent-plan__header">
          <span className="hy-agent-plan__title">{title}</span>
          <span className="hy-agent-plan__count">
            {complete} of {steps.length} done
          </span>
        </div>
        <Progress size="sm" label={title} value={complete} max={Math.max(steps.length, 1)} />
        <ol className="hy-agent-plan__steps">
          {steps.map((step) => (
            <li
              key={step.id}
              data-status={step.status}
              aria-current={step.status === 'active' ? 'step' : undefined}
              className="hy-agent-plan__step"
            >
              <span className="hy-agent-plan__marker" aria-hidden="true">
                {STATUS_ICON[step.status]}
              </span>
              <div className="hy-agent-plan__body">
                <span className="hy-agent-plan__step-title">{step.title}</span>
                <span className="hy-sr-only">, {STATUS_TEXT[step.status]}</span>
                {step.description ? (
                  <div className="hy-agent-plan__description">{step.description}</div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  },
);
AgentPlan.displayName = 'AgentPlan';
