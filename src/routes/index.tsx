import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SeaTrade ERP — Seafood Export Management" },
      { name: "description", content: "Procurement, inventory, processing, exports, accounting, HR and payroll for seafood exporters." },
      { property: "og:title", content: "SeaTrade ERP — Seafood Export Management" },
      { property: "og:description", content: "Procurement, inventory, processing, exports, accounting, HR and payroll for seafood exporters." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
});
