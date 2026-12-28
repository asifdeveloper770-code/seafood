import { supabase } from "@/integrations/supabase/client";

export { supabase };

type PgResult<T> = { data: T; error: { message: string } | null };

/** Unwraps a Supabase response, turning database errors into readable exceptions. */
export async function unwrap<T>(p: PromiseLike<PgResult<T>>): Promise<NonNullable<T>> {
  const { data, error } = await p;
  if (error) throw new Error(cleanError(error.message));
  return (data ?? []) as NonNullable<T>;
}

export function cleanError(msg: string): string {
  if (msg.includes("row-level security") || msg.includes("permission denied"))
    return "You do not have permission to perform this action.";
  if (msg.includes("duplicate key")) return "A record with the same code or number already exists.";
  if (msg.includes("violates foreign key") && msg.includes("delete"))
    return "This record is used elsewhere and cannot be deleted.";
  if (msg.includes("violates foreign key")) return "This record is linked to other records and cannot be removed.";
  if (msg.includes("reserved_not_above_stock")) return "That would leave less stock than is already reserved.";
  return msg;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyArgs = Record<string, any>;

/** Calls a workflow function; every stock and money movement goes through these. */
export async function rpc<T = unknown>(fn: string, args: AnyArgs = {}): Promise<T> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase.rpc as any)(fn, args);
  if (error) throw new Error(cleanError(error.message));
  return data as T;
}

export async function uploadDocument(folder: string, file: File): Promise<string> {
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${folder}/${Date.now()}-${safe}`;
  const { error } = await supabase.storage.from("documents").upload(path, file);
  if (error) throw new Error(cleanError(error.message));
  return path;
}

export async function openDocument(path: string) {
  const { data, error } = await supabase.storage.from("documents").createSignedUrl(path, 120);
  if (error || !data) throw new Error("Could not open the file.");
  window.open(data.signedUrl, "_blank", "noopener");
}

/** Reads complete report datasets, even when the data API returns fewer rows than requested. */
export async function allRows<T>(query: { range: (from: number, to: number) => PromiseLike<PgResult<T[] | null>> }): Promise<T[]> {
  const rows: T[] = [];
  let offset = 0;
  for (;;) {
    const page = await unwrap(query.range(offset, offset + 499));
    if (!page.length) break;
    rows.push(...page);
    offset += page.length;
  }
  return rows;
}
