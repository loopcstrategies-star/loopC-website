import { Icon } from "@/components/ui/icon";
import { bcsModules } from "@/lib/bcs";

type View = {
  kpis: { label: string; value: string; note: string }[];
  chartTitle: string;
  bars: number[];
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
};

const salesRows: View["rows"] = [
  ["INV-1042", "Sample Traders", "Paid", "₹48,200"],
  ["PO-0318", "Sample Supplier", "Received", "₹1,12,500"],
  ["INV-1043", "Sample Retail", "Due", "₹27,900"],
];

/* All figures are invented sample data for illustration. */
const views: Record<string, View> = {
  overview: {
    kpis: [
      { label: "Revenue (sample)", value: "₹18.4L", note: "+6.2%" },
      { label: "Receivables", value: "₹4.1L", note: "32 open" },
      { label: "Payables", value: "₹2.7L", note: "18 open" },
      { label: "Stock value", value: "₹42.9L", note: "6 low" },
    ],
    chartTitle: "Monthly sales vs. last year",
    bars: [42, 55, 48, 62, 58, 71, 66, 78, 73, 84, 80, 90],
    columns: ["Document", "Party", "Status", "Amount"],
    rows: salesRows,
  },
  erp: {
    kpis: [
      { label: "Open tasks", value: "46", note: "8 overdue" },
      { label: "Approvals", value: "12", note: "pending" },
      { label: "Branches", value: "3", note: "active" },
      { label: "Users", value: "24", note: "6 roles" },
    ],
    chartTitle: "Records processed per week",
    bars: [50, 62, 58, 70, 66, 74, 69, 81, 77, 85, 79, 88],
    columns: ["Record", "Department", "Owner", "Status"],
    rows: [
      ["REQ-221", "Purchase", "Sample user", "Approved"],
      ["REQ-222", "Stores", "Sample user", "Pending"],
      ["REQ-223", "Accounts", "Sample user", "In review"],
    ],
  },
  accounting: {
    kpis: [
      { label: "Cash & bank", value: "₹9.6L", note: "4 accounts" },
      { label: "Receivables", value: "₹4.1L", note: "32 open" },
      { label: "Payables", value: "₹2.7L", note: "18 open" },
      { label: "Net (month)", value: "₹3.2L", note: "sample" },
    ],
    chartTitle: "Income vs. expenses by month",
    bars: [60, 48, 66, 52, 70, 58, 74, 61, 79, 63, 83, 68],
    columns: ["Voucher", "Ledger", "Type", "Amount"],
    rows: [
      ["JV-0091", "Sales account", "Credit", "₹48,200"],
      ["PV-0144", "Rent", "Debit", "₹35,000"],
      ["RV-0207", "Sample Traders", "Receipt", "₹27,900"],
    ],
  },
  "sales-purchase": {
    kpis: [
      { label: "Sales orders", value: "38", note: "this month" },
      { label: "Quotations", value: "14", note: "open" },
      { label: "Purchase orders", value: "21", note: "this month" },
      { label: "Bills due", value: "₹2.7L", note: "18 bills" },
    ],
    chartTitle: "Sales and purchases by month",
    bars: [44, 52, 49, 60, 57, 66, 63, 72, 70, 79, 76, 86],
    columns: ["Document", "Party", "Status", "Amount"],
    rows: salesRows,
  },
  inventory: {
    kpis: [
      { label: "Stock value", value: "₹42.9L", note: "all locations" },
      { label: "Items", value: "1,284", note: "active" },
      { label: "Low stock", value: "6", note: "below reorder" },
      { label: "Transfers", value: "9", note: "in transit" },
    ],
    chartTitle: "Stock movement by week",
    bars: [70, 64, 72, 61, 75, 68, 77, 66, 80, 71, 82, 74],
    columns: ["Item", "Location", "Qty", "Value"],
    rows: [
      ["Sample item A", "Main store", "240", "₹1,20,000"],
      ["Sample item B", "Branch 2", "18", "₹54,000"],
      ["Sample item C", "Warehouse", "6", "₹9,600"],
    ],
  },
  jewellery: {
    kpis: [
      { label: "Gold stock", value: "1.84 kg", note: "22K & 18K" },
      { label: "Silver stock", value: "12.6 kg", note: "925" },
      { label: "Customer orders", value: "17", note: "in progress" },
      { label: "Sales (month)", value: "₹22.5L", note: "sample" },
    ],
    chartTitle: "Jewellery sales by month",
    bars: [55, 50, 62, 58, 66, 73, 64, 70, 85, 92, 78, 88],
    columns: ["Item", "Weight", "Purity", "Making"],
    rows: [
      ["Gold chain 22K", "12.40 g", "916", "₹6,200"],
      ["Ring 18K", "4.85 g", "750", "₹2,450"],
      ["Silver anklet", "38.20 g", "925", "₹1,100"],
    ],
  },
  analytics: {
    kpis: [
      { label: "Revenue (sample)", value: "₹18.4L", note: "+6.2% vs. last period" },
      { label: "Gross margin", value: "24%", note: "sample" },
      { label: "Top branch", value: "Main", note: "41% of sales" },
      { label: "Reports saved", value: "12", note: "shared" },
    ],
    chartTitle: "This period vs. last period",
    bars: [42, 55, 48, 62, 58, 71, 66, 78, 73, 84, 80, 90],
    columns: ["Report", "Period", "Branch", "Change"],
    rows: [
      ["Sales summary", "Q2", "All", "+6.2%"],
      ["Expense summary", "Q2", "All", "+2.1%"],
      ["Stock ageing", "Jun", "Main", "−4.0%"],
    ],
  },
};

export function BcsPreview({
  active = "overview",
  compact = false,
  className = "",
}: {
  active?: string;
  compact?: boolean;
  className?: string;
}) {
  const view = views[active] ?? views.overview;
  const title =
    active === "overview" ? "Business overview" : (bcsModules.find((m) => m.slug === active)?.name ?? "Overview");

  return (
    <figure className={`overflow-hidden rounded-xl border border-white/10 bg-[#0d1424] text-left shadow-2xl shadow-black/40 ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a101d] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[11px] font-medium text-slate-400">LoopC BCS · {title}</span>
        <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-400">
          Illustration
        </span>
      </div>
      <div className="flex">
        {!compact ? (
          <nav aria-hidden className="hidden w-40 shrink-0 border-r border-white/10 p-3 sm:block">
            <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Modules</p>
            <ul className="space-y-0.5">
              <li
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${
                  active === "overview" ? "bg-[#087bff]/15 text-white" : "text-slate-400"
                }`}
              >
                <Icon name="analytics" className="h-3.5 w-3.5" /> Dashboard
              </li>
              {bcsModules.map((item) => (
                <li
                  key={item.slug}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${
                    active === item.slug ? "bg-[#087bff]/15 text-white" : "text-slate-400"
                  }`}
                >
                  <Icon name={item.icon} className="h-3.5 w-3.5" /> {item.shortName}
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="min-w-0 flex-1 space-y-3 p-3 sm:p-4" aria-hidden>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {view.kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <p className="truncate text-[10px] text-slate-400">{kpi.label}</p>
                <p className="mt-1 text-sm font-semibold text-white">{kpi.value}</p>
                <p className="truncate text-[10px] text-[#5cc8ff]">{kpi.note}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-slate-300">{view.chartTitle}</p>
              <p className="text-[10px] text-slate-500">Sample data</p>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1.5">
              {view.bars.map((height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-sm bg-gradient-to-t from-[#087bff] to-[#00b9f1]"
                  style={{ height: `${height}%`, opacity: 0.55 + index * 0.035 }}
                />
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/10">
            <table className="w-full text-left text-[10px] sm:text-[11px]">
              <thead className="bg-white/[0.04] text-slate-400">
                <tr>
                  {view.columns.map((column, index) => (
                    <th key={column} className={`px-2.5 py-1.5 font-medium ${index === 3 ? "text-right" : ""}`}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {view.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-white/5">
                    {row.map((cell, index) => (
                      <td key={index} className={`truncate px-2.5 py-1.5 ${index === 3 ? "text-right" : ""}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Illustrative preview of the LoopC BCS {title} screen with sample data.
      </figcaption>
    </figure>
  );
}
