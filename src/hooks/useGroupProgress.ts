import { useMemo } from 'react';
import { SidebarGroup } from '../pages/Courses/types';

export const useGroupProgress = (group: SidebarGroup, viewedLessons: Record<string, boolean>) => {
  return useMemo(() => {
    const totalLessons = group.items.length;
    const watchedLessons = group.items
      .map(item => item.href?.split('/').pop()?.split('?')[0])
      .filter((id): id is string => !!id)
      .filter(id => viewedLessons[id])
      .length;

    const progressPercentage = totalLessons > 0 
      ? (watchedLessons / totalLessons) * 100 
      : 0;

    return {
      totalLessons,
      watchedLessons,
      progressPercentage
    };
  }, [group, viewedLessons]);
};
