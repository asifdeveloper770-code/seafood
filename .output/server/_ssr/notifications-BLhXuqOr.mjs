import { r as rpc } from "./db-Dmn-gQeR.mjs";
import { d as useData } from "./ui-BVgrBanT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-BLhXuqOr.js
function useNotifications() {
	return useData(["notifications"], async () => {
		await rpc("refresh_notifications");
		return rpc("my_notifications");
	});
}
//#endregion
export { useNotifications as t };
