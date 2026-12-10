'use client';

import { AiAssist, type AiAssistProps } from '@chirag127/ai-settings';
import type { AiClient } from '@chirag127/oz-ai';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { getAiClient } from '@/lib/ai-client';

const ASSIST_CLASS =
  'inline-flex h-8 items-center gap-1 rounded-md border bg-background px-3 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-50';

/** The kit AiAssist button with the shared settings client. The client is created after mount (no SSR storage). */
export function Assist(props: Omit<AiAssistProps, 'client'>) {
  const [client, setClient] = useState<AiClient | null>(null);
  useEffect(() => {
    setClient(getAiClient());
  }, []);
  if (!client) {
    return (
      <Button type="button" variant="outline" size="sm" disabled>
        {props.label ?? 'AI assist'}
      </Button>
    );
  }
  return <AiAssist client={client} className={ASSIST_CLASS} {...props} />;
}
