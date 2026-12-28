import type { ComponentType } from 'react'
import catalogData from './catalog.json'

/**
 * University Library catalog. `catalog.json` is generated from the private
 * production manifest (registry ids, volumes, honest per-resource status) —
 * never edit it by hand. Only resources whose textbook actually exists carry
 * `chapters`; blocked or not-yet-written resources are listed with their real
 * status and no route, so the library never shows a placeholder as finished.
 */

export type ResourceStatus = 'available' | 'in_production' | 'queued' | 'source_blocked' | 'source_insufficient'

export interface LibraryChapter {
  n: number
  slug: string
  title: string
  summary: string
}

export interface LibrarySource {
  label: string
  url?: string
  note?: string
}

export interface LibraryResource {
  id: string
  type: 'university_course' | 'laboratory'
  volumeId: string | null
  courseCode: string | null
  institution: string | null
  title: string
  subtitle?: string
  slug: string
  status: ResourceStatus
  statusNote?: string
  description?: string
  chapters?: LibraryChapter[]
  sources?: LibrarySource[]
  updatedAt?: string
}

export interface LibraryVolume {
  id: string
  name: string
}

export interface LibraryCatalog {
  volumes: LibraryVolume[]
  resources: LibraryResource[]
}

export const LIBRARY: LibraryCatalog = catalogData as LibraryCatalog

export function findResource(slug: string | undefined): LibraryResource | undefined {
  return LIBRARY.resources.find((r) => r.slug === slug)
}

export function resourcesInVolume(volumeId: string): LibraryResource[] {
  return LIBRARY.resources.filter((r) => r.volumeId === volumeId)
}

export function laboratories(): LibraryResource[] {
  return LIBRARY.resources.filter((r) => r.type === 'laboratory')
}

export const STATUS_LABEL: Record<ResourceStatus, string> = {
  available: 'Available',
  in_production: 'In production',
  queued: 'Queued',
  source_blocked: 'Source unavailable',
  source_insufficient: 'Source insufficient',
}

// Chapter markdown and per-course figure modules are code-split: each chapter
// file and each course's visuals become their own chunk, loaded only when a
// reader opens that chapter, so the library can grow without slowing the site.
const chapterFiles = import.meta.glob('/src/content/library/*/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>

export function chapterKey(resource: LibraryResource, chapter: LibraryChapter): string {
  return `/src/content/library/${resource.id.toLowerCase()}/${String(chapter.n).padStart(2, '0')}-${chapter.slug}.md`
}

export function loadChapterMarkdown(resource: LibraryResource, chapter: LibraryChapter): Promise<string> | null {
  const loader = chapterFiles[chapterKey(resource, chapter)]
  return loader ? loader() : null
}

export type VisualRenderer = ComponentType<{ id: string }>

const visualModules = import.meta.glob('/src/components/library/visuals/*.tsx') as Record<
  string,
  () => Promise<{ default: VisualRenderer }>
>

export function loadVisuals(resource: LibraryResource): (() => Promise<{ default: VisualRenderer }>) | null {
  return visualModules[`/src/components/library/visuals/${resource.id.toLowerCase()}.tsx`] ?? null
}
