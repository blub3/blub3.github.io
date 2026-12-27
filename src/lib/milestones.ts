import { getCollection } from 'astro:content';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatMilestoneDate(date: string) {
  return dateFormat.format(new Date(date));
}

export async function getProjectMilestones(project: 'huehuecoyotl' | 'osx360' | 'vblub') {
  const entries = await getCollection('milestones', ({ id, data }) => (
    id.startsWith(`${project}/`) && !data.draft
  ));
  if (project !== 'vblub' && entries.some(({ data }) => !data.source)) {
    throw new Error(`Missing public milestone source for ${project}`);
  }
  return entries.sort((a, b) => (
    b.data.date.localeCompare(a.data.date) || a.data.order - b.data.order || a.id.localeCompare(b.id)
  ));
}
