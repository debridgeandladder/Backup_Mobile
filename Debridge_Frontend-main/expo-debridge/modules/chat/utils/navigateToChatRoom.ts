import { router } from "expo-router"

export const navigateToChatRoom = ({
	leadId,
	providerId,
	userId,
	roomId,
}: {
	leadId: string;
	providerId: string;
	userId: string;
	roomId: string;
}) => {
	console.log("NAVIGATE TO CHAT ROOM", { leadId, providerId, userId, roomId });
	if (!Boolean(leadId) && Boolean(providerId) && Boolean(userId) && Boolean(roomId)) {
		throw new Error("Missing required parameters");
	}
	router.push(`/chat?lead_id=${leadId}&su=${userId}&sp=${providerId}&room_id=${roomId}`);
}
