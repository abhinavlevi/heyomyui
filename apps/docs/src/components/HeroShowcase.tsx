'use client';

import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Switch,
  toast,
} from '@heyomyui/ui';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function HeroShowcase() {
  const [livePreview, setLivePreview] = useState(true);
  const [name, setName] = useState('heyomyui-app');

  return (
    <div className="hy-hero__showcase">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Badge variant="accent" dot>
            Live Preview
          </Badge>
          <Badge variant="success">Accessible</Badge>
        </div>
        <Switch
          label="Interactive"
          size="sm"
          checked={livePreview}
          onCheckedChange={setLivePreview}
        />
      </div>

      <Card variant="elevated">
        <CardHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Avatar size="sm">
              <AvatarFallback>HY</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle style={{ fontSize: '1rem' }}>Deploy Workspace</CardTitle>
              <CardDescription>Zero Tailwind required · React 18 &amp; 19</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent style={{ display: 'grid', gap: '0.75rem' }}>
          <Input
            size="sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            leftElement={<Search size={14} />}
            aria-label="Project name"
            disabled={!livePreview}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <Button
              size="sm"
              disabled={!livePreview}
              leftIcon={<Sparkles size={14} />}
              onClick={() =>
                toast({
                  title: `Deployed ${name || 'project'}`,
                  description: 'All 20 components are ready for production.',
                  variant: 'success',
                })
              }
            >
              Deploy
            </Button>
            <Button size="sm" variant="secondary" disabled={!livePreview}>
              Preview
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={!livePreview}
              rightIcon={<ArrowRight size={14} />}
            >
              Inspect
            </Button>
          </div>
        </CardContent>
        <CardFooter
          style={{
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: 'var(--hy-fg-muted)',
          }}
        >
          <span>20+ components</span>
          <span>Light &amp; Dark</span>
        </CardFooter>
      </Card>
    </div>
  );
}
