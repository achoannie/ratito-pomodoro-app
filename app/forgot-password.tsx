import ComingSoon from '@/components/ratito/ComingSoon';
import { useTranslate } from '@/i18n';

export default function ForgotPassword() {
    const translate = useTranslate();
    return <ComingSoon message={translate('soon.password')} backHref="/login" />;
}