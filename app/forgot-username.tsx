import ComingSoon from '@/components/ratito/ComingSoon';
import { useTranslate } from '@/i18n';

export default function ForgotUsername() {
    const translate = useTranslate();
    return <ComingSoon message={translate('soon.username')} backHref="/login" />;
}