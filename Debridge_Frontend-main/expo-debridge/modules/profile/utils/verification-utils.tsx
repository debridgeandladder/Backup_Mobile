import { ColorValue } from 'react-native';

export type KycStatus = 'pending' | 'verified' | 'failed';

interface VerificationDisplay {
    color: ColorValue;
    value: string;
    icon: string;
}

export const getVerificationData = (
    verification: boolean | KycStatus
): VerificationDisplay => {
    if (typeof verification === 'boolean') {
        return verification
            ? {
                color: 'green',
                value: 'Verified',
                icon: 'checkmark-circle',
            }
            : {
                color: 'red',
                value: 'Failed',
                icon: 'alert-circle',
            };
    }

    switch (verification) {
        case 'verified':
            return {
                color: 'green',
                value: 'Verified',
                icon: 'checkmark-circle',
            };
        case 'failed':
            return {
                color: 'red',
                value: 'Failed',
                icon: 'alert-circle',
            };
        case 'pending':
        default:
            return {
                color: 'orange',
                value: 'Pending',
                icon: 'time-outline', // ⏱️ good visual indicator for "pending"
            };
    }
};
