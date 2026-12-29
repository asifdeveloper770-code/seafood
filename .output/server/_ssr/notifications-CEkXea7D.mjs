import { r as rpc } from "./db-Bfzbu74W.mjs";
import { d as useData } from "./ui-C27RgPSo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-CEkXea7D.js
function useNotifications() {
	return useData(["notifications"], async () => {
		await rpc("refresh_notifications");
		return rpc("my_notifications");
	});
}
//#endregion
export { useNotifications as t };
