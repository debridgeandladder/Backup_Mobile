import { log, logMessage } from "@/libs";
import { useLoadingOverlayStore, usePromptOverlayStore } from "@/store";
import { useActiveLeadStore } from "@/store/active-lead-store";
import { useSidebarStore } from "@/store/sidebar-store";
import { useFocusEffect, useSegments } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
    useActiveUserLeads,
    useCloseLeadMutation,
    useGetLeadByPurchases
} from "../hooks";
import { Lead, PostingStatus } from "../types";

export const useActiveLead = (postingStatus: PostingStatus) => {

    const isNewlyPosted = Boolean(postingStatus);
    const { data: activeLeads, isLoading, error, refetch } = useActiveUserLeads();
    const activeLead = activeLeads?.at(0);
    const activeLeadId = activeLead?.id;
    const { data: leadPurchases } = useGetLeadByPurchases(activeLeadId!);

    const visible = isNewlyPosted || Boolean(activeLead);
    const connectingProviders = Boolean(activeLeadId && activeLead?.id === activeLeadId);
    const connectedProviders = leadPurchases?.purchasers.length || 0;

    useEffect(() => {
        refetch();
    }, [postingStatus])

    return {
        activeLeadId,
        activeLead,
        isLoading,
        error,
        leadPurchases,
        visible,
        connectingProviders,
        connectedProviders,
        refreshActiveLead: refetch,
    };
};

export const useLeadMessages = (
    connectingProviders: boolean,
    connectedProviders: number,
    posting_status?: "posting" | "posted" | null,
    activeLead?: any
) => {
    const preRequestHeading = connectingProviders
        ? connectedProviders
            ? "Connected!"
            : "Connecting With Providers"
        : posting_status === "posting"
            ? "Posting Your request"
            : "Your request has been posted";

    const preRequestSubText = activeLead
        ? "You're almost there"
        : "Please be patient";

    return { preRequestHeading, preRequestSubText };
};

export const useLeadClosure = (activeLeadId: string, connectedProviders: number, refreshActiveLead) => {
    const closeLead = useCloseLeadMutation();
    const Alert = usePromptOverlayStore();
    const Loading = useLoadingOverlayStore();
    const queryClient = useQueryClient();

    const handleCancelPressed = async () => {
        try {
            Loading.show("", "Closing Lead");
            if (connectedProviders != 0) throw new Error("Provider already purchased");

            await closeLead.mutateAsync({
                leadId: activeLeadId,
                reason: "Request cancelled by User before provider was assigned",
            });
            await refreshActiveLead();
        } catch (e) {
            console.log('[ CLOSE LEAD ]', JSON.stringify(e));
            Alert.show(
                "Error",
                "Failed to Cancel!",
                [{
                    text: "OK",
                },],
                "error"
            );
        } finally {
            Loading.hide();
        }
    };

    return { handleCancelPressed };
};

export const useBottomSheetVisibility = () => {
    const segments = useSegments();
    const VISIBLE_BOTTOM_SHEET_ROUTES = ["home", "activity", "search"];
    const [visibleOverride, setVisibleOverride] = useState<boolean | undefined>(
        undefined
    );

    const Alert = usePromptOverlayStore();
    const Loading = useLoadingOverlayStore();

    useFocusEffect(
        useCallback(() => {
            log("THIS IS A NEW ROUTE");
            const isVisibleRoute = segments.some((seg) =>
                VISIBLE_BOTTOM_SHEET_ROUTES.includes(seg)
            );
            logMessage("ActiveLeadCard", "Route Change", {
                segments,
                isVisibleRoute,
                currentOverride: visibleOverride,
            });

            if (isVisibleRoute) {
                console.log("VISIBLE BOTTOMSHEET ROUTE");
                setVisibleOverride(undefined);
            } else {
                console.log("IN-VISIBLE BOTTOMSHEET ROUTE");
                setVisibleOverride(false);
            }
        }, [segments, visibleOverride])
    );

    useEffect(() => {
        if (Alert.visible || Loading.visible) setVisibleOverride(false);
        else setVisibleOverride(undefined);
    }, [Alert.visible, Loading.visible, visibleOverride]);

    return { visibleOverride, setVisibleOverride };
};

export const usePostingStatusOverride = (connectedProviders: number) => {
    const [showPostingStatusOverride, setShowPostingStatusOverride] =
        useState(true);

    useEffect(() => {
        if (Number(connectedProviders) > 0) setShowPostingStatusOverride(false);
    }, [connectedProviders]);

    return { showPostingStatusOverride, setShowPostingStatusOverride };
};

export const useBottomSheetVisibilityCalculation = (
    visible: boolean,
    visibleOverride: boolean | undefined,
    activeLeadVisibleExternalOverride: boolean,
    sidebarOpen: boolean
) => {
    return (
        activeLeadVisibleExternalOverride &&
        !sidebarOpen &&
        (visibleOverride !== undefined ? visibleOverride : visible)
    );
};

