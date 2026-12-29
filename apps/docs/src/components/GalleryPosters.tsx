import { AgentStatus, Badge, Button, Input, Kbd } from '@heyomyui/ui';
import { ChevronRight, CircleCheck, Copy, Pencil, RotateCcw, ThumbsUp, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * Pictures for parts that would otherwise show as one lonely button, because they open on click.
 * They use the real styles, held open.
 */
export const POSTERS: Record<string, ReactNode> = {
  button: (
    <div className="hy-poster hy-poster--row">
      <Button leftIcon={<RotateCcw size={16} />}>Run again</Button>
      <Button variant="outline">View logs</Button>
      <Button loading>Deploying</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="danger">Delete</Button>
    </div>
  ),
  'icon-button': (
    <div className="hy-poster hy-poster--bar">
      {[Copy, RotateCcw, ThumbsUp, Pencil].map((Icon, index) => (
        <span key={index} className="hy-btn hy-btn--ghost hy-icon-btn hy-icon-btn--lg">
          <Icon size={20} />
        </span>
      ))}
    </div>
  ),
  badge: (
    <div className="hy-poster hy-poster--row">
      <Badge variant="success" dot>
        Healthy
      </Badge>
      <Badge variant="warning" dot>
        Degraded
      </Badge>
      <Badge variant="danger" dot>
        Down
      </Badge>
      <Badge variant="info" dot>
        Deploying
      </Badge>
      <Badge variant="accent">Beta</Badge>
      <Badge variant="outline">3 files</Badge>
    </div>
  ),
  dialog: (
    <div className="hy-poster hy-dialog-content">
      <div className="hy-dialog-header">
        <p className="hy-dialog-title">Create workspace</p>
        <p className="hy-dialog-description">A place for your team’s agents.</p>
      </div>
      <Input aria-label="Name" defaultValue="Northwind" />
      <div className="hy-dialog-footer">
        <Button size="sm" variant="outline">
          Cancel
        </Button>
        <Button size="sm">Create</Button>
      </div>
    </div>
  ),
  'alert-dialog': (
    <div className="hy-poster hy-dialog-content">
      <div className="hy-dialog-header">
        <p className="hy-dialog-title">Delete this workspace?</p>
        <p className="hy-dialog-description">12 agents and their history will be removed.</p>
      </div>
      <div className="hy-dialog-footer">
        <Button size="sm" variant="outline">
          Keep it
        </Button>
        <Button size="sm" variant="danger">
          Delete
        </Button>
      </div>
    </div>
  ),
  'dropdown-menu': (
    <div className="hy-poster hy-menu-content">
      <div className="hy-menu-item" data-highlighted="">
        <Copy size={16} /> Copy link <span className="hy-menu-shortcut">⌘C</span>
      </div>
      <div className="hy-menu-item">
        <Pencil size={16} /> Rename
      </div>
      <div className="hy-menu-item">
        <ChevronRight size={16} /> Move to
      </div>
      <div className="hy-menu-item hy-menu-item--danger">
        <Trash2 size={16} /> Delete
      </div>
    </div>
  ),
  tooltip: (
    <div className="hy-poster hy-poster--stack">
      <div className="hy-tooltip-content">
        Ships to production <Kbd>D</Kbd>
      </div>
      <Button variant="outline">Deploy</Button>
    </div>
  ),
  popover: (
    <div className="hy-poster hy-poster--stack">
      <div className="hy-popover-content">
        <Input label="Rows per page" defaultValue="25" />
      </div>
      <Button variant="outline">View</Button>
    </div>
  ),
  toast: (
    <div className="hy-poster hy-toast hy-toast--success">
      <span className="hy-toast__icon">
        <CircleCheck size={18} />
      </span>
      <div className="hy-toast__body">
        <div className="hy-toast__title">Report uploaded</div>
        <div className="hy-toast__description">Everyone in Northwind can see it.</div>
      </div>
      <Button size="sm" variant="outline">
        Undo
      </Button>
    </div>
  ),
  'model-picker': (
    <div className="hy-poster hy-menu-content hy-model-picker">
      {[
        ['Balanced', 'A good default for most work', 4, 4],
        ['Deep', 'Long tasks with many steps', 5, 2],
      ].map(([name, description, quality, speed], index) => (
        <div
          key={name}
          className="hy-model-picker__model"
          data-state={index === 0 ? 'checked' : undefined}
        >
          <span className="hy-model-picker__name">{name}</span>
          <span className="hy-model-picker__description">{description}</span>
          <span className="hy-model-picker__facts">
            {(
              [
                ['Quality', quality],
                ['Speed', speed],
              ] as const
            ).map(([label, value]) => (
              <span key={label} className="hy-model-picker__rating">
                {label}
                <span aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <i key={dot} data-filled={dot <= Number(value) || undefined} />
                  ))}
                </span>
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  ),
  'agent-status': (
    <div className="hy-poster hy-poster--grid">
      <AgentStatus state="thinking" size="lg" />
      <AgentStatus state="searching" size="lg" />
      <AgentStatus state="writing" size="lg" />
      <AgentStatus state="waiting" size="lg" label="Waiting" />
    </div>
  ),
};
