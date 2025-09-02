export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
}

export interface TimelineSegment {
  id: string;
  label: string;
  number: number;
  events: TimelineEvent[];
}

export interface TimelineData {
  segments: TimelineSegment[];
}
