import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSounds } from '@/sound/useSound';
import { PETS, type Mood, type PetId } from '@/pets/pets';
import { randomMessage, type MessageKind } from '@/pets/messages';
import { DEFAULT_SESSION_NAME, useTimerSettings } from '@/state/useTimerSettings';
import { MIN_REWARD_MIN, useBond, useProgress, useShownStreak, type FinishReward } from '@/state/useProgress';
import { useSessionStore } from '@/state/useSessionStore';
import { sceneFor, useTimer, type FinishResult } from '@/timer/useTimer';
import { StrawberryCounter } from '@/components/ratito/StrawberryCounter';
import { Hearts } from '@/components/ratito/Hearts';
import { RoomScene } from '@/components/RoomScene';
import { TimerPanel } from '@/components/ratito/TimerPanel';
import { NameSheet } from '@/components/ratito/NameSheet';
import { TimerSettingsSheet } from '@/components/ratito/TimerSettingsSheet';
import { ConfirmDialog } from '@/components/ratito/ConfirmDialog';
import { PetAlert, type AlertButton } from '@/components/ratito/PetAlert';
import { PetPicker } from '@/components/ratito/PetPicker';
import { usePetStore } from '@/state/usePetStore';
import { askNotificationPermission, useFocusNotifications } from '@/notifications/useFocusNotifications';
import { Icon } from '@/components/ratito/Icon';
import { MenuRow } from '@/components/ratito/MenuButton';
import { useTranslate, type Key } from '@/i18n';
import { useLanguageStore } from '@/state/useLanguageStore';

type AlertState = { kind: MessageKind; message: ReactNode } | null;

const ALERT_LOOK: Record<MessageKind, { title: Key; mood: Mood }> = {
    finished: { title: 'home.alert.finished', mood: 'happy' },
    gaveUp: { title: 'home.alert.gaveUp', mood: 'sad' },
    focusDone: { title: 'home.alert.focusDone', mood: 'idle' },
    breakDone: { title: 'home.alert.breakDone', mood: 'idle' },
};

export default function HomeScreen() {
    const play = useSounds();
    const translate = useTranslate();
    const lang = useLanguageStore((s) => s.lang);
    const settings = useTimerSettings();
    const recordFinish = useProgress((s) => s.recordFinish);
    const recordGiveUp = useProgress((s) => s.recordGiveUp);
    const streak = useShownStreak();
    const setFocusing = useSessionStore((s) => s.setFocusing);

    const petId = usePetStore((s) => s.petId);
    const setPetId = usePetStore((s) => s.setPetId);
    const [alert, setAlert] = useState<AlertState>(null);
    const [confirmGiveUp, setConfirmGiveUp] = useState(false);
    const [pickerOpen, setPickerOpen] = useState(false);
    const [nameOpen, setNameOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const pet = PETS[petId];
    const bond = useBond(petId);

    const showAlert = (kind: MessageKind, extra?: ReactNode) => {
        const message = randomMessage(kind, pet.name, lang);
        setAlert({ kind, message: extra ? <>{message}{'\n'}{extra}</> : message });
    };

    const rewardLine = (r: FinishReward): ReactNode => {
        if (!r.counted) return translate('home.noReward', { min: MIN_REWARD_MIN });
        const heal = r.healed ? ` ${translate('home.healed', { name: pet.name })}` : '';
        return <>{translate('home.reward', { minutes: r.minutes })} <Icon name="strawberry" size={14} label="strawberry" /> {translate('home.streakDays', { streak: r.streak })}{heal}</>;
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
            showAlert('gaveUp', sulked ? translate('home.sulked', { name: pet.name }) : undefined);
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
        sessionName: settings.sessionName === DEFAULT_SESSION_NAME ? translate('timer.defaultName') : settings.sessionName,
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
                { label: translate(alert.kind === 'focusDone' ? 'home.startBreak' : 'home.backToFocus'), onPress: start },
            ];
            if (timer.canFinish) buttons.push({ label: translate('timer.finish'), onPress: timer.finish, quiet: true });
            return buttons;
        }
        return [{ label: translate('common.ok'), onPress: closeAlert }];
    };

    return (
        <View style={styles.root}>
            {/* top: menu button left, streak right (same spot on every page) */}
            <MenuRow>
                <StrawberryCounter amount={streak} />
            </MenuRow>

            {/* room */}
            <View style={styles.roomArea}>
                <Hearts bond={bond} />
                <Pressable
                    onPress={openPicker}
                    disabled={!isIdle}
                    accessibilityRole="button"
                    accessibilityLabel={translate('home.room', { name: pet.name })}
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
                title={translate('home.giveUpTitle')}
                message={translate('home.giveUpText', { name: pet.name })}
                confirmLabel={translate('timer.giveUp')}
                onConfirm={giveUp}
                onCancel={() => setConfirmGiveUp(false)}
            />

            {alert && (
                <PetAlert
                    visible
                    petId={petId}
                    mood={ALERT_LOOK[alert.kind].mood}
                    title={translate(ALERT_LOOK[alert.kind].title)}
                    message={alert.message}
                    buttons={alertButtons()}
                    onClose={closeAlert}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1 }, // the theme background comes from (app)/_layout
    // hearts sit right above the room, both centred in the free space
    roomArea: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});