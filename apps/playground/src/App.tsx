import { useTheme } from '@heyomyui/themes';
import {
  AgentPlan,
  AgentStatus,
  PromptInput,
  ToolCall,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toaster,
  toast,
} from '@heyomyui/ui';
import { Moon, Sun } from 'lucide-react';

export function App() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>heyomyui Playground</h1>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--hy-fg-muted)' }}>
            Interactive component sandbox
          </p>
        </div>
        <Button
          variant="outline"
          onClick={toggleTheme}
          leftIcon={resolvedTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        >
          {resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </Button>
      </header>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <Card>
          <CardHeader>
            <CardTitle>AI & Agents</CardTitle>
            <CardDescription>Status, plan, tool approval and prompt input</CardDescription>
          </CardHeader>
          <CardContent style={{ display: 'grid', gap: '1rem' }}>
            <AgentStatus state="waiting" />
            <AgentPlan
              steps={[
                { id: 'read', title: 'Read the issue', status: 'complete' },
                { id: 'reply', title: 'Reply to the customer', status: 'active' },
              ]}
            />
            <ToolCall
              name="send_reply"
              status="awaiting-approval"
              input={{ ticket: 482 }}
              onApprove={() => toast({ title: 'Approved' })}
              onDeny={() => toast({ title: 'Denied' })}
            />
            <PromptInput onSubmit={(prompt) => toast({ title: prompt })} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Controls & Inputs</CardTitle>
            <CardDescription>Buttons, badges, inputs, and selection controls</CardDescription>
          </CardHeader>
          <CardContent style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Button
                onClick={() =>
                  toast({
                    title: 'Saved',
                    description: 'Your changes have been applied.',
                    variant: 'success',
                  })
                }
              >
                Trigger Toast
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Badge variant="accent" dot>
                Beta
              </Badge>
            </div>
            <Separator />
            <Input placeholder="Search components..." />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <Checkbox label="Enable telemetry" defaultChecked />
              <Switch label="Auto-save" defaultChecked />
            </div>
            <RadioGroup defaultValue="pro" orientation="horizontal">
              <RadioGroupItem value="starter" label="Starter" />
              <RadioGroupItem value="pro" label="Pro" />
            </RadioGroup>
            <Select defaultValue="ts">
              <SelectTrigger aria-label="Language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ts">TypeScript</SelectItem>
                <SelectItem value="js">JavaScript</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Disclosure & Overlays</CardTitle>
          </CardHeader>
          <CardContent style={{ display: 'grid', gap: '1rem' }}>
            <Tabs defaultValue="tab1">
              <TabsList variant="pill">
                <TabsTrigger value="tab1">Overview</TabsTrigger>
                <TabsTrigger value="tab2">Specs</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">Accessible tab panel 1</TabsContent>
              <TabsContent value="tab2">Accessible tab panel 2</TabsContent>
            </Tabs>

            <Accordion type="single" collapsible>
              <AccordionItem value="a1">
                <AccordionTrigger>Zero Tailwind requirement?</AccordionTrigger>
                <AccordionContent>
                  Yes. heyomyui ships scoped CSS backed by CSS custom properties.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Playground Dialog</DialogTitle>
                  <DialogDescription>Press Escape or click Close to dismiss.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button>Confirm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
      <Toaster />
    </main>
  );
}
