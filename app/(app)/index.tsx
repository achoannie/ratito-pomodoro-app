import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSounds } from '@/sound/useSound';
import { PETS, type Mood, type PetId } from '@/pets/pets';
import { randomMessage, type MessageKind } from '@/pets/messages';
import { useTimerSettings } from '@/state/useTimerSettings';
import { MIN_REWARD_MIN, useBond, useProgress, useShownStreak, type FinishReward } from '@/state/useProgress';
import { useSessionStore } from '@/state/useSessionStore';
import { sceneFor, useTimer, type FinishResult } from '@/timer/useTimer';
import { StrawberryCounter } from '@/components/ratito/StrawberryCounter';
import { Hearts } from '@/components/ratito/Hearts';
import { RoomScene } from '@/components/RoomScene';
import { Image } from 'expo-image';
import { TimerPanel } from '@/components/ratito/TimerPanel';
import { NameSheet } from '@/components/ratito/NameSheet';
import { TimerSettingsSheet } from '@/components/ratito/TimerSettingsSheet';
import { ConfirmDialog } from '@/components/ratito/ConfirmDialog';
import { PetAlert, type AlertButton } from '@/components/ratito/PetAlert';
import { PetPicker } from '@/components/ratito/PetPicker';
import { askNotificationPermission, useFocusNotifications } from '@/notifications/useFocusNotifications';
import { Icon } from '@/components/ratito/Icon';

type AlertState = { kind: MessageKind; message: ReactNode } | null;

const ALERT_LOOK: Record<MessageKind, { title: string; mood: Mood }> = {
    finished: { title: 'Yay!', mood: 'happy' },
    gaveUp: { title: 'Aw...', mood: 'sad' },
    focusDone: { title: 'Focus done', mood: 'idle' },
    breakDone: { title: 'Break over', mood: 'idle' },
};

export default function HomeScreen() {
    const insets = useSafeAreaInsets();
    const play = useSounds();
    const settings = useTimerSettings();
    const recordFinish = useProgress((s) => s.recordFinish);
    const recordGiveUp = useProgress((s) => s.recordGiveUp);
    const streak = useShownStreak();
    const setFocusing = useSessionStore((s) => s.setFocusing);

    const [petId, setPetId] = useState<PetId>('michi');
    const [alert, setAlert] = useState<AlertState>(null);
    const [confirmGiveUp, setConfirmGiveUp] = useState(false);
    const [pickerOpen, setPickerOpen] = useState(false);
    const [nameOpen, setNameOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const pet = PETS[petId];
    const bond = useBond(petId);

    const showAlert = (kind: MessageKind, extra?: ReactNode) => {
        const message = randomMessage(kind, pet.name);
        setAlert({ kind, message: extra ? <>{message}{'\n'}{extra}</> : message });
    };

    const rewardLine = (r: FinishReward): ReactNode => {
        if (!r.counted) return `Under ${MIN_REWARD_MIN} minutes, so no rewards this time.`;
        const heal = r.healed ? ` ${pet.name} isn't sulking anymore!` : '';
        return <>+{r.minutes} Ratitude · <Icon name="strawberry" size={14} label="strawberry" /> {r.streak}-day streak.{heal}</>;
    };

    const timer = useTimer({
        mode: settings.mode,
        focusMin: settings.mode === 'countdown' ? settings.timerMin : settings.focusMin,
        shortBreakMin: settings.shortBreakMin,
        longBreakMin: settings.longBreakMin,
        longEvery: settings.longEvery,
        askBeforeNext: settings.askBeforeNext,
        onFinish: (result: FinishResult) => {
            play('finish');
            showAlert('finished', rewardLine(recordFinish(petId, { focusedSec: result.focusedSec, mode: settings.mode, name: settings.sessionName })));
        },
        onGiveUp: (focusedSec) => {
            play('giveUp');
            const { sulked } = recordGiveUp(petId, { focusedSec, mode: settings.mode, name: settings.sessionName });
            showAlert('gaveUp', sulked ? `One heart is sulking. Finish a session to cheer ${pet.name} up.` : undefined);
        },
        onPhaseEnd: (ended) => {
            play('switchPet');
            if (settings.askBeforeNext) showAlert(ended === 'focus' ? 'focusDone' : 'breakDone');
        },
    });

    // RAT-03: "focusing until ..." on the lock screen + "time's up" in the background
    useFocusNotifications({
        status: timer.status,
        phase: timer.phase,
        mode: settings.mode,
        seconds: timer.seconds,
        petName: pet.name,
        sessionName: settings.sessionName,
    });

    const isIdle = timer.status === 'idle';

    // focus lock: hide the menu while a session is going on
    useEffect(() => {
        setFocusing(!isIdle);
    }, [isIdle, setFocusing]);

    const closeAlert = () => setAlert(null);
    // tap the room (only while idle) -> choose your companion
    const openPicker = () => {
        if (isIdle) setPickerOpen(true);
    };
    const pickPet = (id: PetId) => {
        if (id !== petId) play('switchPet');
        setPetId(id);
        setPickerOpen(false);
    };
    const start = () => {
        askNotificationPermission(); // right in the button press: browsers need that
        play('start');
        closeAlert();
        setNameOpen(false);
        timer.start();
    };
    const pause = () => {
        play('pause');
        timer.pause();
    };
    const resume = () => {
        play('start');
        timer.resume();
    };
    const giveUp = () => {
        setConfirmGiveUp(false);
        timer.giveUp();
    };

    // built during render (not stored in state) so they always use the latest timer
    const alertButtons = (): AlertButton[] => {
        if (alert?.kind === 'focusDone' || alert?.kind === 'breakDone') {
            const buttons: AlertButton[] = [
                { label: alert.kind === 'focusDone' ? 'Start break' : 'Back to focus', onPress: start },
            ];
            if (timer.canFinish) buttons.push({ label: 'Finish', onPress: timer.finish, quiet: true });
            return buttons;
        }
        return [{ label: 'OK', onPress: closeAlert }];
    };

    return (
        <View style={styles.root}>
            <Image
                source={require('../../assets/backgrounds/mint-gradient-polka.jpg')}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                pointerEvents="none"
            />

            {/* top: streak on the right (the menu button sits on the left, from _layout) */}
            <View style={[styles.top, { paddingTop: insets.top + 16 }]}>
                <StrawberryCounter amount={streak} />
            </View>

            {/* room */}
            <View style={styles.roomArea}>
                <Hearts bond={bond} />
                <Pressable
                    onPress={openPicker}
                    disabled={!isIdle}
                    accessibilityRole="button"
                    accessibilityLabel={`${pet.name}'s room. Tap to choose your companion`}
                >
                    <RoomScene petId={petId} scene={sceneFor(timer.status, timer.phase)} />
                </Pressable>
            </View>

            {/* big digits + buttons (Forest-style) */}
            <TimerPanel
                timer={timer}
                onOpenSettings={() => setSettingsOpen(true)}
                onFocus={() => setNameOpen(true)}
                onStart={start}
                onPause={pause}
                onResume={resume}
                onFinish={timer.finish}
                onAskGiveUp={() => setConfirmGiveUp(true)}
            />

            <NameSheet visible={nameOpen} onClose={() => setNameOpen(false)} onSave={start} />
            <TimerSettingsSheet visible={settingsOpen} onClose={() => setSettingsOpen(false)} />

            <PetPicker visible={pickerOpen} current={petId} onPick={pickPet} onClose={() => setPickerOpen(false)} />

            <ConfirmDialog
                visible={confirmGiveUp}
                title="Give up this session?"
                message={`You'll earn no rewards, and one of ${pet.name}'s hearts will start sulking.`}
                confirmLabel="Give Up"
                onConfirm={giveUp}
                onCancel={() => setConfirmGiveUp(false)}
            />

            {alert && (
                <PetAlert
                    visible
                    petId={petId}
                    mood={ALERT_LOOK[alert.kind].mood}
                    title={ALERT_LOOK[alert.kind].title}
                    message={alert.message}
                    buttons={alertButtons()}
                    onClose={closeAlert}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#FFFFFF' },
    top: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 16 },
    // hearts sit right above the room, both centred in the free space
    roomArea: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});