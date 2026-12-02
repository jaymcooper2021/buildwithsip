// Approved articles can be added here. An empty collection emits no public routes.
export interface Insight {
  slug: string;
  title: string;
  description: string;
  published: string;
  paragraphs: string[];
}

export const insights: Insight[] = [];
