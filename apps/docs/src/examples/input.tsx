'use client';

import { IconButton, Input } from '@heyomyui/ui';
import { Eye, EyeOff, Search, X } from 'lucide-react';
import { useState } from 'react';

/** Label, help and error | All three are linked to the input, and an error never steals focus. | 360 */
export function Validation() {
  const [email, setEmail] = useState('ada@');
  const valid = /^\S+@\S+\.\S+$/.test(email);

  return (
    <Input
      label="Email"
      type="email"
      required
      description="We only use it to sign you in."
      error={email && !valid ? 'Enter a full address, like ada@site.com.' : undefined}
      value={email}
      onChange={(event) => setEmail(event.target.value)}
    />
  );
}

/** Clear button | Controls can go inside the input. | 360 */
export function Clearable() {
  const [query, setQuery] = useState('agent plan');

  return (
    <Input
      aria-label="Search components"
      placeholder="Search components"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      leftElement={<Search size={14} />}
      rightElement={
        query ? (
          <IconButton
            size="xs"
            aria-label="Clear search"
            icon={<X size={14} />}
            onClick={() => setQuery('')}
          />
        ) : null
      }
    />
  );
}

/** Show password | The button says what it will do next. | 360 */
export function Password() {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      label="Password"
      type={visible ? 'text' : 'password'}
      autoComplete="off"
      defaultValue="correct horse"
      rightElement={
        <IconButton
          size="xs"
          aria-label={visible ? 'Hide password' : 'Show password'}
          icon={visible ? <EyeOff size={14} /> : <Eye size={14} />}
          onClick={() => setVisible(!visible)}
        />
      }
    />
  );
}

/** Prefix and suffix | The text makes room for whatever you put beside it. | 360 */
export function PrefixAndSuffix() {
  return (
    <>
      <Input label="Site" leftElement="https://" placeholder="example.com" />
      <Input label="Monthly budget" leftElement="$" rightElement="USD" inputMode="decimal" />
    </>
  );
}
