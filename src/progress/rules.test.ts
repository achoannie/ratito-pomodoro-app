import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applySession, dayKey, EMPTY_PROGRESS, heartsView, previousDay, replay, shownStreak, type SessionRecord } from './rules';

let n = 0;
/** small helper: a session on a day, `min` focused minutes */
const s = (day: string, min: number, outcome: SessionRecord['outcome'] = 'finished', petId: SessionRecord['petId'] = 'michi'): SessionRecord => ({
    id: String(++n),
    petId,
    name: 'study',
    mode: 'countdown',
    focusedSec: min * 60,
    outcome,
    endedAt: `${day}T10:00:${String(n % 60).padStart(2, '0')}.000Z`,
    localDay: day,
});

test('dayKey uses the real day number (the old getDate bug)', () => {
    assert.equal(dayKey(new Date(2026, 11, 9)), '2026-12-09');
    assert.notEqual(dayKey(new Date(2026, 11, 9)), dayKey(new Date(2026, 11, 10)));
});

test('previousDay crosses months and years', () => {
    assert.equal(previousDay('2026-03-01'), '2026-02-28');
    assert.equal(previousDay('2027-01-01'), '2026-12-31');
});

test('a session under 5 minutes gives nothing', () => {
    const { next, effect } = applySession(EMPTY_PROGRESS, s('2026-12-06', 4));
    assert.equal(effect.counted, false);
    assert.deepEqual(next, EMPTY_PROGRESS);
});

test('streak grows on following days, stays the same on the same day, resets after a gap', () => {
    assert.equal(replay([s('2026-12-01', 25), s('2026-12-02', 25), s('2026-12-03', 25)]).streak, 3);
    assert.equal(replay([s('2026-12-01', 25), s('2026-12-01', 25)]).streak, 1);
    assert.equal(replay([s('2026-12-01', 25), s('2026-12-02', 25), s('2026-12-05', 25)]).streak, 1);
});

test('shown streak is 0 when the last session was before yesterday', () => {
    const p = { streak: 4, lastFocusDay: '2026-12-04' };
    assert.equal(shownStreak(p, '2026-12-05'), 4);
    assert.equal(shownStreak(p, '2026-12-06'), 0);
});

test('one heart per 15 minutes with the same pet, max 5', () => {
    const p = replay([s('2026-12-01', 25), s('2026-12-01', 25, 'finished', 'perrito'), s('2026-12-02', 10)]);
    assert.deepEqual(heartsView(p.bonds.michi!), { pink: 2, sulk: 0, empty: 3 }); // 25 + 10 = 35 min
    assert.equal(heartsView(p.bonds.perrito!).pink, 1); // 25 min, other pet
    assert.equal(heartsView(replay([s('2026-12-01', 400)]).bonds.michi!).pink, 5);
});

test('giving up makes a heart sulk, the next finished session heals it', () => {
    const sulking = replay([s('2026-12-01', 15), s('2026-12-01', 3, 'gave_up')]);
    assert.deepEqual(heartsView(sulking.bonds.michi!), { pink: 0, sulk: 1, empty: 4 });

    const { next, effect } = applySession(sulking, s('2026-12-02', 5));
    assert.equal(effect.healed, true);
    assert.equal(heartsView(next.bonds.michi!).sulk, 0);
});

test('giving up without pink hearts does nothing (and never breaks the streak)', () => {
    const p = replay([s('2026-12-01', 10), s('2026-12-01', 1, 'gave_up')]);
    assert.equal(p.bonds.michi!.sulk, 0);
    assert.equal(p.streak, 1);
});

test('replay sorts by time, so the order from the server does not matter', () => {
    const a = [s('2026-12-01', 15), s('2026-12-02', 15), s('2026-12-02', 2, 'gave_up')];
    assert.deepEqual(replay([...a].reverse()), replay(a));
});
