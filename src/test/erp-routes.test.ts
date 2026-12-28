import { QueryClient } from '@tanstack/react-query';
import { createRouter, rootRouteId } from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import { routeTree } from '@/routeTree.gen';

describe('SeaTrade module navigation', () => {
  const paths = ['/auth','/reset-password','/dashboard','/commodities','/procurement','/procurement/po/test-id','/procurement/suppliers/test-id','/inventory','/processing','/exports','/exports/test-id','/crm','/crm/customers/test-id','/accounting','/hr','/payroll','/payroll/test-id','/logistics','/reports','/notifications','/settings','/audit'];
  for (const path of paths) it(`resolves ${path}`, () => {
    const router = createRouter({routeTree,context:{queryClient:new QueryClient()}});
    const match = router.matchRoutes(path).at(-1);
    expect(match?.routeId).not.toBe(rootRouteId);
    expect(match?.routeId).toBeDefined();
  });
});
