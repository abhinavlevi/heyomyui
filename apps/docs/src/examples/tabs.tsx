'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@heyomyui/ui';
import { Activity, FileText } from 'lucide-react';

/** Underline | For the main sections of a page. | 480 */
export function Underline() {
  return (
    <Tabs defaultValue="activity">
      <TabsList>
        <TabsTrigger value="activity">
          <Activity size={14} aria-hidden="true" /> Activity
        </TabsTrigger>
        <TabsTrigger value="files">
          <FileText size={14} aria-hidden="true" /> Files
        </TabsTrigger>
        <TabsTrigger value="settings" disabled>
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="activity">Scout opened a pull request.</TabsContent>
      <TabsContent value="files">Three files changed.</TabsContent>
    </Tabs>
  );
}

/** Pill | For switching views inside a panel. | 480 */
export function Pill() {
  return (
    <Tabs defaultValue="preview">
      <TabsList variant="pill">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">What people see.</TabsContent>
      <TabsContent value="code">What you write.</TabsContent>
    </Tabs>
  );
}

/** Vertical | Up and down arrows move between tabs. | 480 */
export function Vertical() {
  return (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Workspace name and icon.</TabsContent>
      <TabsContent value="members">Four people have access.</TabsContent>
      <TabsContent value="billing">Next invoice on the 1st.</TabsContent>
    </Tabs>
  );
}
