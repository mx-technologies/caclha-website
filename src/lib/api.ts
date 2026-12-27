const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4002';

export interface SermonItem {
  id: string;
  tenantId: string;
  title: string;
  preacher: string;
  date: string;
  series?: string;
  duration: string;
  link?: string;
  views: number;
  status: 'published' | 'draft';
}

export interface EventItem {
  id: string;
  tenantId: string;
  title: string;
  type: string;
  date: string;
  location: string;
  registrantIds: string[];
}

export interface CellGroupItem {
  id: string;
  tenantId: string;
  name: string;
  location?: string;
  meetingDay?: string;
  memberIds: string[];
}

export interface DepartmentItem {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  memberIds: string[];
}

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      cache: 'no-store',
    });
    if (!res.ok) return fallback;
    const json = await res.json();
    return (json?.data as T) ?? fallback;
  } catch {
    return fallback;
  }
}

export async function getSermons(): Promise<SermonItem[]> {
  const all = await fetchJson<SermonItem[]>('/v1/organization/sermons?tenantCode=caclha', []);
  return all.filter((s) => s.status === 'published');
}

export async function getEvents(): Promise<EventItem[]> {
  return fetchJson<EventItem[]>('/v1/organization/events?tenantCode=caclha', []);
}

export async function getCellGroups(): Promise<CellGroupItem[]> {
  return fetchJson<CellGroupItem[]>('/v1/organization/cells?tenantCode=caclha', []);
}

export async function getDepartments(): Promise<DepartmentItem[]> {
  return fetchJson<DepartmentItem[]>('/v1/organization/departments?tenantCode=caclha', []);
}

export async function submitGiving(payload: {
  contributorName: string;
  category: 'tithe' | 'offering' | 'donation';
  amount: number;
  notes?: string;
}) {
  const res = await fetch(`${API_BASE}/v1/organization/finances`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, tenantCode: 'caclha' }),
  });
  if (!res.ok) {
    throw new Error('Unable to record giving at this time.');
  }
  return res.json();
}

export async function submitContact(payload: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  const res = await fetch(`${API_BASE}/v1/organization/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, tenantCode: 'caclha' }),
  });
  if (!res.ok) {
    throw new Error('Unable to submit your message right now.');
  }
  return res.json();
}

