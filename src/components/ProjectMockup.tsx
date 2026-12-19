import { BrandLogo } from './BrandLogos';

interface ProjectMockupProps {
  type: string;
}

/**
 * Rich visual UI previews for project showcase cards so every project feels tactile & visual.
 */
export function ProjectMockup({ type }: ProjectMockupProps) {
  if (type === 'gym') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-emerald-950/50 p-4">
        {/* Mini Window Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            CAPJ356 • GymOS
          </span>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5">
            <p className="text-[10px] text-zinc-500">Active Members</p>
            <p className="mt-0.5 text-base font-bold text-white">248</p>
            <span className="text-[10px] text-emerald-400">+18% mo</span>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5">
            <p className="text-[10px] text-zinc-500">Expiring (5d)</p>
            <p className="mt-0.5 text-base font-bold text-amber-300">9</p>
            <span className="text-[10px] text-amber-400/80">Auto-alert</span>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5">
            <p className="text-[10px] text-zinc-500">Payments</p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-300">eSewa / Khalti</p>
            <span className="text-[10px] text-zinc-400">Fonepay • Cash</span>
          </div>
        </div>

        {/* Macro & BMR Bar */}
        <div className="mt-2.5 rounded-xl border border-zinc-800/80 bg-zinc-950/75 p-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-zinc-400">BMR / TDEE Macro Engine</span>
            <span className="font-mono text-emerald-300">2,450 kcal</span>
          </div>
          <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-zinc-800">
            <div className="w-[40%] bg-emerald-400" />
            <div className="w-[35%] bg-sky-400" />
            <div className="w-[25%] bg-amber-400" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'crm') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-sky-950/45 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrandLogo id="ghl" className="h-4 w-4" />
            <span className="font-mono text-[10px] text-sky-300">
              GHL Pipeline • Live Automation
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Active
          </span>
        </div>

        {/* Kanban Pipeline Stages */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { stage: 'New Leads', count: '42', color: 'border-sky-500/30 text-sky-300', bar: 'bg-sky-400' },
            { stage: 'SMS Nurture', count: '29', color: 'border-violet-500/30 text-violet-300', bar: 'bg-violet-400' },
            { stage: 'Booked Call', count: '14', color: 'border-emerald-500/30 text-emerald-300', bar: 'bg-emerald-400' },
          ].map((col) => (
            <div
              key={col.stage}
              className={`rounded-xl border bg-zinc-950/85 p-2.5 ${col.color}`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="truncate text-zinc-300">{col.stage}</span>
                <span className="font-mono font-bold">{col.count}</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-zinc-800">
                  <div className={`h-full w-4/5 rounded ${col.bar}`} />
                </div>
                <div className="h-1.5 w-3/4 rounded bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>

        {/* Automation Trigger Strip */}
        <div className="mt-2.5 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-[10px]">
          <span className="text-zinc-400">Webhook → Instant SMS → Calendar Sync</span>
          <span className="font-mono text-emerald-400">99.8%</span>
        </div>
      </div>
    );
  }

  if (type === 'wordpress') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-950/35 p-4">
        <div className="mb-3 flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950/90 px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <BrandLogo id="wordpress" className="h-3.5 w-3.5" />
            <span className="font-mono text-[10px] text-zinc-400">
              https://client-landing.com
            </span>
          </div>
          <BrandLogo id="cloudflare" className="h-3.5 w-3.5" />
        </div>

        {/* Mini Landing Page Wireframe */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 space-y-2 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-3">
            <div className="h-2 w-16 rounded-full bg-amber-400/70" />
            <div className="h-3 w-full rounded bg-zinc-200/90" />
            <div className="h-3 w-4/5 rounded bg-zinc-400/60" />
            <div className="pt-1 flex gap-1.5">
              <div className="h-5 w-16 rounded-md bg-emerald-500/80" />
              <div className="h-5 w-14 rounded-md border border-zinc-700" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-3">
            <span className="text-[10px] text-zinc-400">Speed Score</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-emerald-400">98</span>
              <span className="text-[10px] text-zinc-500">/100</span>
            </div>
            <span className="font-mono text-[10px] text-amber-300">CDN Cached</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-zinc-950 via-zinc-900 to-violet-950/45 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrandLogo id="ai" className="h-4 w-4" />
          <span className="font-mono text-[10px] text-violet-300">
            AI Agent Workflow • Modular JSON
          </span>
        </div>
        <span className="font-mono text-[10px] text-zinc-500">v2.0</span>
      </div>

      {/* Connected Agent Nodes */}
      <div className="flex items-center justify-between gap-2 pt-3">
        {[
          { label: 'Design Ref', sub: '1:1 Layout', logo: 'figma' },
          { label: 'AI Agent', sub: 'Code & Motion', logo: 'ai' },
          { label: 'Cloudflare', sub: 'Live Edge', logo: 'cloudflare' },
        ].map((node, i) => (
          <div key={node.label} className="flex flex-1 items-center gap-1.5">
            <div className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950/90 p-2.5 text-center">
              <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 ring-1 ring-zinc-800">
                <BrandLogo id={node.logo} className="h-4 w-4" />
              </div>
              <p className="text-[11px] font-semibold text-white">{node.label}</p>
              <p className="text-[9px] text-zinc-500">{node.sub}</p>
            </div>
            {i < 2 && <span className="text-xs text-violet-400">→</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
