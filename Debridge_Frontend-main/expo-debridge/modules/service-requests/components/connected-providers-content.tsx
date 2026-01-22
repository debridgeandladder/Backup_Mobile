import { Card } from "@/components";
import tw from "@/libs/twrnc";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Lead } from "../types";
import MatchedServiceProviderList from "./matched-service-provider-list";

interface ConnectedProvidersContentProps {
    activeLead: Lead;
    activeLeadId: string;
    leadPurchases: any;
    onProviderPressed: (id: string) => void;
}

export const ConnectedProvidersContent: React.FC<ConnectedProvidersContentProps> = ({
    activeLead,
    activeLeadId,
    leadPurchases,
    onProviderPressed,
}) => {
    const [requestOpen, setRequestOpen] = useState(false);

    return (
        <View style={tw` flex-1 `}>
            <TouchableOpacity
                onPress={() => setRequestOpen(o => !o)}
                style={tw`container`}>
                <Card style={tw`p-4 my-4 w-full !bg-primary-light/5 bg-transparent border-primary border-[0.4px]`}>
                    <View style={tw`flex-row items-center justify-between`}>
                        <Text style={tw`text-heading font-bold text-sm mb-0.5`}>
                            Your Request Details
                        </Text>
                        <Ionicons
                            name={requestOpen ? "chevron-up" : "chevron-down"}
                            size={20}
                            color={tw.color("primary")}
                            style={tw`transform rotate-180`}
                        />
                    </View>
                    {requestOpen && <Text
                        style={tw`text-paragraph-light text-heading-light font-bold mt-4 text-sm`}
                    >
                        {activeLead?.description?.at(0)}
                    </Text>}
                </Card>
            </TouchableOpacity>

            <MatchedServiceProviderList
                activeLeadId={activeLeadId}
                leadPurchasers={leadPurchases?.purchasers!}
                onProviderPressed={onProviderPressed}
            />


        </View>
    );
};

