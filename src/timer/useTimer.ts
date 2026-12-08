import { useEffect, useRef, useState } from 'react';
import type { TimerMode } from '@/state/useTimerSettings';
import type { Scene } from '@/rooms/rooms';

export type Status = 'idle' | 'running' | 'paused' | 'waiting';
export type Phase = 'focus' | 'break';
export type BreakKind = 'short' | 'long';

export type FinishResult = { mode: TimerMode; focusedSec: number; rounds: number };

type Options = {
    mode: TimerMode;
    /** Timer mode length, or Pomodoro focus length (minutes) */
    focusMin: number;
    shortBreakMin: number;
    longBreakMin: number;
    /** Pomodoro: a long break after every N focus rounds */
    longEvery: number;
    askBeforeNext: boolean;
    onFinish?: (result: FinishResult) => void;
    onGiveUp?: (focusedSec: number) => void;
    onPhaseEnd?: (ended: Phase, next: Phase, nextBreak: BreakKind) => void;
};

/**
 * One timer for all three modes.
 * Uses timestamps (endAt / startAt) instead of counting ticks,
 * so it stays correct when the app is in the background.
 */
export function useTimer(opts: Options) {
    const { mode, focusMin, shortBreakMin, longBreakMin, longEvery, askBeforeNext } = opts;
    const isUp = mode === 'countup';

    const [status, setStatus] = useState<Status>('idle');
    const [phase, setPhase] = useState<Phase>('focus');
    const [breakKind, setBreakKind] = useState<BreakKind>('short');
    const [seconds, setSeconds] = useState(focusMin * 60); // remaining (down) or elapsed (up)
    const [rounds, setRounds] = useState(0); // finished focus rounds (pomodoro)

    const endAt = useRef(0); // countdown + pomodoro: when the current phase ends
    const pausedLeftMs = useRef(0); // countdown + pomodoro: time left when paused
    const startAt = useRef(0); // countup: when the current run started
    const bankedMs = useRef(0); // countup: elapsed time from earlier runs

    // always call the latest callbacks without restarting the interval
    const cb = useRef(opts);
    cb.current = opts;

    /** length of a phase in SECONDS */
    const lengthOf = (p: Phase, kind: BreakKind = breakKind) =>
        (p === 'focus' ? focusMin : kind === 'long' ? longBreakMin : shortBreakMin) * 60;

    // while idle, the display follows the chosen settings
    useEffect(() => {
        if (status !== 'idle') return;
        setPhase('focus');
        setSeconds(isUp ? 0 : focusMin * 60);
    }, [status, isUp, focusMin]);

    // the tick
    useEffect(() => {
        if (status !== 'running') return;
        const id = setInterval(() => {
            const now = Date.now();

            if (isUp) {
                setSeconds(Math.floor((bankedMs.current + now - startAt.current) / 1000));
                return;
            }

            const left = Math.max(0, Math.ceil((endAt.current - now) / 1000));
            setSeconds(left);
            if (left > 0) return;
            clearInterval(id);

            if (mode === 'countdown') {
                setStatus('idle');
                cb.current.onFinish?.({ mode, focusedSec: focusMin * 60, rounds: 1 });
                return;
            }

            // pomodoro: phase is over
            let next: Phase = 'focus';
            let kind: BreakKind = breakKind;
            if (phase === 'focus') {
                const done = rounds + 1;
                setRounds(done);
                next = 'break';
                kind = done % longEvery === 0 ? 'long' : 'short'; // every Nth break is long
                setBreakKind(kind);
            }
            setPhase(next);
            setSeconds(lengthOf(next, kind));
            cb.current.onPhaseEnd?.(phase, next, kind);

            if (askBeforeNext) setStatus('waiting');
            else endAt.current = now + lengthOf(next, kind) * 1000;
        }, 250);
        return () => clearInterval(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status, phase, rounds, breakKind, mode, isUp, focusMin, shortBreakMin, longBreakMin, longEvery, askBeforeNext]);

    const focusedSoFar = () => {
        if (isUp) {
            const running = status === 'running' ? Date.now() - startAt.current : 0;
            return Math.floor((bankedMs.current + running) / 1000);
        }
        if (mode === 'countdown') return focusMin * 60 - seconds;
        const current = phase === 'focus' ? focusMin * 60 - seconds : 0;
        return rounds * focusMin * 60 + current;
    };

    const reset = () => {
        bankedMs.current = 0;
        setRounds(0);
        setBreakKind('short');
        setStatus('idle');
    };

    /** start from idle, or continue after a pomodoro phase ('waiting') */
    const start = () => {
        const now = Date.now();
        if (status === 'idle') {
            setRounds(0);
            setPhase('focus');
            if (isUp) {
                bankedMs.current = 0;
                startAt.current = now;
            } else {
                endAt.current = now + focusMin * 60 * 1000;
            }
        } else if (status === 'waiting') {
            endAt.current = now + lengthOf(phase) * 1000;
        }
        setStatus('running');
    };

    const pause = () => {
        if (status !== 'running') return;
        const now = Date.now();
        if (isUp) bankedMs.current += now - startAt.current;
        else pausedLeftMs.current = Math.max(0, endAt.current - now);
        setStatus('paused');
    };

    const resume = () => {
        if (status !== 'paused') return;
        const now = Date.now();
        if (isUp) startAt.current = now;
        else endAt.current = now + pausedLeftMs.current;
        setStatus('running');
    };

    const finish = () => {
        const result: FinishResult = { mode, focusedSec: focusedSoFar(), rounds };
        reset();
        cb.current.onFinish?.(result);
    };

    const giveUp = () => {
        const focused = focusedSoFar();
        reset();
        cb.current.onGiveUp?.(focused);
    };

    // countdown can't be finished early (that's giving up)
    const canFinish =
        (status === 'paused' || status === 'waiting') &&
        (isUp || (mode === 'pomodoro' && (rounds > 0 || phase === 'break')));

    return { status, phase, breakKind, seconds, rounds, canFinish, start, pause, resume, finish, giveUp };
}

/** Which room animation fits the timer right now. */
export function sceneFor(status: Status, phase: Phase): Scene {
    if (status === 'running') return phase === 'focus' ? 'focus' : 'rest';
    return 'pause'; // idle, paused, waiting -> playing with props
}