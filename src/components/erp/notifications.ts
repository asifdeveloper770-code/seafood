import { rpc } from "@/lib/db";
import { useData } from "./data";

export type NotificationRow = { id: string; type: string; module: string; severity: string; title: string; message: string; link: string; created_at: string; is_read: boolean };

export function useNotifications() {
  return useData<NotificationRow[]>(["notifications"], async () => {
    await rpc("refresh_notifications");
    return rpc<NotificationRow[]>("my_notifications");
  });
}

