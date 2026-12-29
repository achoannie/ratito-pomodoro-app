import { supabase } from '@/lib/supabase';
import type { PetId } from '@/pets/pets';
import type { TimerMode } from '@/state/useTimerSettings';
import type { Outcome, SessionRecord } from '@/progress/rules';

/** The row as Supabase stores it (snake_case). */
type SessionRow = {
    id: string;
    pet_id: PetId;
    name: string;
    mode: TimerMode;
    focused_sec: number;
    outcome: Outcome;
    ended_at: string;
    local_day: string;
};

const toRow = (s: SessionRecord): SessionRow => ({
    id: s.id,
    pet_id: s.petId,
    name: s.name,
    mode: s.mode,
    focused_sec: s.focusedSec,
    outcome: s.outcome,
    ended_at: s.endedAt,
    local_day: s.localDay,
});

const fromRow = (r: SessionRow): SessionRecord => ({
    id: r.id,
    petId: r.pet_id,
    name: r.name,
    mode: r.mode,
    focusedSec: r.focused_sec,
    outcome: r.outcome,
    endedAt: r.ended_at,
    localDay: r.local_day,
});

/**
 * Save sessions. user_id is filled in by the database (default auth.uid()).
 * ignoreDuplicates: saving the same id twice (a retry) is simply skipped.
 */
export async function saveSessions(sessions: SessionRecord[]): Promise<void> {
    if (sessions.length === 0) return;
    const { error } = await supabase
        .from('focus_sessions')
        .upsert(sessions.map(toRow), { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw error;
}

/** All sessions of the logged-in user, oldest first (RLS only returns your own). */
export async function fetchSessions(): Promise<SessionRecord[]> {
    const { data, error } = await supabase
        .from('focus_sessions')
        .select('id, pet_id, name, mode, focused_sec, outcome, ended_at, local_day')
        .order('ended_at', { ascending: true });
    if (error) throw error;
    return (data as SessionRow[]).map(fromRow);
}
