import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from './ui/index.js';
import { getUrgencyMeta } from '../lib/priority.js';

export function UrgencyBadge({ dueAt, done = false }) {
  const meta = getUrgencyMeta(dueAt, done);

  if (meta.level === 'done') {
    return (
      <Badge variant="accent">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        {meta.label}
      </Badge>
    );
  }
  if (meta.level === 'overdue') {
    return (
      <Badge variant="danger">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        {meta.label}
      </Badge>
    );
  }
  if (meta.level === 'critical' || meta.level === 'urgent' || meta.level === 'soon') {
    return (
      <Badge variant="warning">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        {meta.label}
      </Badge>
    );
  }
  return (
    <Badge variant="neutral">
      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      {meta.label}
    </Badge>
  );
}
