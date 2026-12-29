import { c as useData } from "./ui-DD0MRfP-.js";
import { r as rpc } from "./db-CTt_lIus.js";
//#region src/components/erp/notifications.ts
function useNotifications() {
	return useData(["notifications"], async () => {
		await rpc("refresh_notifications");
		return rpc("my_notifications");
	});
}
//#endregion
export { useNotifications as t };
