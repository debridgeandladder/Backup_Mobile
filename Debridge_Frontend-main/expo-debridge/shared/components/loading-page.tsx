import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store';
import { useLoadingOverlay } from '@/store/loading-overlay-store';
import React, { useEffect } from 'react';
import { ActivityIndicator, View, Modal } from 'react-native';
import BgGradient from './bg-gradient';
import { usePrimaryColor } from '@/hooks/useThemeStyles';
import { BridgeXLogo } from './bridgex-logo';

const LoadingPage = () => {
    const theme = useThemeStr();
    const { showLoading, hideLoading } = useLoadingOverlay();

    useEffect(() => {
        // const t = setTimeout(() => {
        //     showLoading('Please wait...', 'Loading');
        // }, 2000)
        // return () => {
        //     clearTimeout(t);
        //     hideLoading();
        // };
    }, []);
    const primary = usePrimaryColor();
    return (
        <Modal>
            <View style={tw`flex-1 bg-page-${theme} items-center justify-center`}>
                <BgGradient />
                <BridgeXLogo />
                <ActivityIndicator size="large" color={tw.color(primary)} />
            </View>
        </Modal>
    );
};

export default LoadingPage;


