import { usePromptOverlayStore } from '@/store';
import { exitApp } from '@logicwind/react-native-exit-app';

/**
 * Unified application exit utility
 * Provides a consistent way to exit the app across all platforms
 */
export const quitApplication = (): void => {
    try {
        exitApp();
    } catch (error) {
        console.error('[AppUtils] Error exiting app:', error);
        // Note: For fallback, we'll need to access the prompt overlay store
        // This should be called from a component context where the store is available
        throw new Error('Failed to exit app. Please close manually from app switcher.');
    }
};

/**
 * Create a quit application function that uses the prompt overlay store
 * This should be used within React components that have access to the store
 */
export const createQuitAppWithPrompt = () => {
    const showPrompt = usePromptOverlayStore(s => s.show)
    return {
        /**
         * Direct quit without confirmation
         */
        quit: () => {
            try {
                exitApp();
            } catch (error) {
                console.error('[AppUtils] Error exiting app:', error);
                showPrompt(
                    'Exit App',
                    'Failed to exit app. Please close manually from the app switcher.',
                    [{ text: 'OK', style: 'default' }]
                );
            }
        },

        /**
         * Show confirmation dialog before quitting
         */
        confirmAndQuit: (message: string = 'Are you sure you want to exit the app?') => {
            showPrompt(
                'Exit App',
                message,
                [
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                    {
                        text: 'Exit',
                        style: 'destructive',
                        onPress: () => {
                            try {
                                exitApp();
                            } catch (error) {
                                console.error('[AppUtils] Error exiting app:', error);
                                showPrompt(
                                    'Exit App',
                                    'Failed to exit app. Please close manually from the app switcher.',
                                    [{ text: 'OK', style: 'default' }]
                                );
                            }
                        },
                    },
                ]
            );
        }
    };
};

/**
 * React hook for easy app exit functionality
 * Use this in components that need app exit capabilities
 */
export const useQuitApp = () => {
    // This would need to be imported from the store
    // For now, we'll export the pattern for manual usage
    return {
        createQuitAppWithPrompt,
        quitApplication
    };
};
