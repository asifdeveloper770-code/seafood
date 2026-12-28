import { describe, expect, it, vi } from 'vitest';
vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));
import { allRows } from '@/lib/db';

describe('Complete report datasets', () => {
  it('continues from the actual returned count even when the service returns less than requested', async () => {
    const records = Array.from({length:7}, (_,i)=>({id:i+1}));
    const offsets: number[] = [];
    const query = {range: (from:number,_to:number) => {offsets.push(from);return Promise.resolve({data:records.slice(from,from+2),error:null});}};
    const out = await allRows(query);
    expect(out).toEqual(records);
    expect(offsets).toEqual([0,2,4,6,7]);
  });
  it('rejects a failed page rather than exporting an incomplete report', async () => {
    const query = {range:(from:number,_to:number)=>Promise.resolve(from===0?{data:[{id:1}],error:null}:{data:null,error:{message:'Connection interrupted'}})};
    await expect(allRows(query)).rejects.toThrow('Connection interrupted');
  });
});
