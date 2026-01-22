import { RoleSelectScreen } from "@/modules/auth/components/role-select-screen";
import { useTempTokenNavigation } from "@/modules/auth/hooks/";

export default function RoleSelect() {
	useTempTokenNavigation();

	return <RoleSelectScreen />;
}
