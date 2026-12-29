'use client';

import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@heyomyui/ui';

/** Header, content and footer | Use the parts you need, in any combination. | 380 */
export function Basic() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nightly evaluation</CardTitle>
        <CardDescription>Runs every day at 02:00</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge variant="success" dot>
          212 of 214 passed
        </Badge>
      </CardContent>
      <CardFooter>
        <Button size="sm">Run now</Button>
        <Button size="sm" variant="ghost">
          View history
        </Button>
      </CardFooter>
    </Card>
  );
}

/** A card that is a link | asChild makes the whole card one real link. | 380 */
export function AsLink() {
  return (
    <Card asChild interactive variant="outlined">
      <a href="/components/avatar">
        <CardHeader>
          <Avatar name="Scout" />
          <CardTitle>Scout</CardTitle>
          <CardDescription>Finds the cause of failing builds.</CardDescription>
        </CardHeader>
        <CardContent />
      </a>
    </Card>
  );
}
