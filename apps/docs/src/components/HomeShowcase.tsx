'use client';

import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Checkbox,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  toast,
} from '@heyomyui/ui';
import { Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface Member extends Record<string, unknown> {
  email: string;
  name: string;
  role: string;
  status: 'Active' | 'Invited';
}

const TEAM: Member[] = [
  { email: 'priya@example.com', name: 'Priya Nair', role: 'Owner', status: 'Active' },
  { email: 'tomas@example.com', name: 'Tomás Rivera', role: 'Editor', status: 'Active' },
  { email: 'hana@example.com', name: 'Hana Sato', role: 'Viewer', status: 'Active' },
];

const initials = (name: string) =>
  name
    .split(/[\s@.]+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

/** A small working team page, built only from everyday components. */
export function HomeShowcase() {
  const [members, setMembers] = useState(TEAM);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Editor');

  const invite = (event: FormEvent) => {
    event.preventDefault();
    if (members.some((member) => member.email === email)) {
      toast({ title: 'Already on the team', description: email, variant: 'warning' });
      return;
    }
    setMembers((prev) => [...prev, { email, name: email, role, status: 'Invited' }]);
    toast({ title: 'Added to the table', description: email, variant: 'success' });
    setEmail('');
  };

  return (
    <div className="hy-team">
      <div className="hy-team__main">
        <form className="hy-team__invite" onSubmit={invite}>
          <Input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            leftElement={<Mail size={14} />}
            placeholder="name@example.com"
            aria-label="Email to invite"
          />
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger aria-label="Role">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Editor">Editor</SelectItem>
              <SelectItem value="Viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
          <Button type="submit">Invite</Button>
        </form>
        <DataTable
          caption="Team members"
          data={members}
          getRowId={(member) => member.email}
          columns={[
            {
              id: 'name',
              header: 'Name',
              accessorKey: 'name',
              sortable: true,
              cell: (member: Member) => (
                <span className="hy-team__person">
                  <Avatar size="sm">
                    <AvatarFallback>{initials(member.name)}</AvatarFallback>
                  </Avatar>
                  {member.name}
                </span>
              ),
            },
            { id: 'role', header: 'Role', accessorKey: 'role', sortable: true },
            {
              id: 'status',
              header: 'Status',
              accessorKey: 'status',
              cell: (member: Member) => (
                <Badge dot variant={member.status === 'Active' ? 'success' : 'warning'}>
                  {member.status}
                </Badge>
              ),
            },
          ]}
        />
      </div>
      <div className="hy-team__side">
        <Progress label="Seats used" value={members.length} max={8} showLabel />
        <Switch label="Require two-step sign-in" defaultChecked />
        <Checkbox label="Email me when someone joins" defaultChecked />
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Reset this demo</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reset the team?</DialogTitle>
              <DialogDescription>
                Anyone you invited will be removed from the table.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="danger" onClick={() => setMembers(TEAM)}>
                  Reset
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
