export type Breadcrumb = { label: string; href?: string };

export type VideoConfig = {
  platform: 'youtube';
  videoId: string;
};

export type SidebarItem = { label: string; href?: string; active?: boolean };
export type SidebarGroup = { title: string; countLabel?: string; items: SidebarItem[] };

export type CourseContent = {
  itemId: string;
  slug: string;
  secaoId: string;
  title: string;
  breadcrumbs: Breadcrumb[];
  video: VideoConfig;
  article: Array<string | { html: string }>; // paragraphs or raw HTML
  sidebar: SidebarGroup[];
};



export type Lesson = {
  itemId: string; // last segment of href
  title: string;
  video: VideoConfig;
  article: Array<string | { html: string }>; // content blocks
};

export type CourseDef = {
  courseTitle: string; // e.g., INTRODUÇÃO TÉCNICA
  lessons: Lesson[];
};
