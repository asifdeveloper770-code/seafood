import { c as useData } from "./ui-C1Q-XUYN.js";
import { r as rpc } from "./db-Bn6e-sDw.js";
//#region src/components/erp/notifications.ts
function useNotifications() {
	return useData(["notifications"], async () => {
		await rpc("refresh_notifications");
		return rpc("my_notifications");
	});
}
//#endregion
export { useNotifications as t };
