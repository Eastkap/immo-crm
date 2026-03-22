import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Building2, ArrowLeft, Clock, User } from "lucide-react";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* NAV */}
      <nav className="border-b border-[#1f2937] sticky top-0 z-50 bg-[#0a0f1e]/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Building2 className="h-5 w-5 text-blue-500" />
            <span className="font-bold text-lg text-white">ImmoCRM</span>
          </Link>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
            Essayer gratuitement
          </Button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Link>

        <article>
          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-wrap gap-2 mb-6">
              {["webdev", "typescript", "realestate", "saas"].map((tag) => (
                <Badge key={tag} variant="outline" className="border-blue-500/30 text-blue-400 text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              I built a CRM for French real estate agents in one night
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-6">
              Why every agency still uses software from 2008, and what I did about it in a single overnight session.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Jacobo
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                6 min read
              </span>
              <span>March 22, 2026</span>
            </div>
          </div>

          <Separator className="border-[#1f2937] mb-10" />

          {/* Body */}
          <div className="prose prose-invert prose-lg max-w-none space-y-6 text-gray-300 leading-relaxed">
            <p>
              France has a weird real estate software problem. The market is dominated by three or four tools —
              La Boite Immo, Hector, Whise — all built in the mid-2000s, all charging €400–600/month,
              and none of them integrating cleanly with Jinka, the platform that&apos;s become the actual standard
              for listing distribution in 2024.
            </p>

            <p>
              I know this because I&apos;ve worked with Jinka&apos;s API. And every time I looked at the competition,
              I kept thinking: <em>this doesn&apos;t have to be this hard.</em>
            </p>

            <p>So last night, I built ImmoCRM.</p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4">The Problem</h2>

            <p>French real estate agencies have three core workflows:</p>
            <ol className="list-decimal list-inside space-y-2 text-gray-300">
              <li><strong className="text-white">Manage listings</strong> — enter property details, publish to portals</li>
              <li><strong className="text-white">Track clients</strong> — buyers and sellers, budgets, preferences, history</li>
              <li><strong className="text-white">Move deals through a pipeline</strong> — from first contact to signed deed</li>
            </ol>

            <p>
              The legacy tools do all of this, but they&apos;re built like it&apos;s 2008. Heavy desktop-style UIs, no dark mode,
              clunky integrations, and Jinka sync that feels like an afterthought bolted on five years late.
            </p>

            <p>
              What I wanted was a tool that treats Jinka as the source of truth, not a bolt-on. Build the CRM
              <em> around</em> the sync status, not the other way around.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4">The Core Insight</h2>

            <p>
              The real differentiator isn&apos;t features — it&apos;s the pipeline view. Every deal in French real estate
              follows the same stages:
            </p>

            <div className="bg-[#111827] border border-[#1f2937] rounded-lg px-6 py-4 my-6">
              <p className="text-blue-400 font-mono text-sm font-medium">
                Nouveau contact → Visite planifiée → Offre faite → Compromis signé → Acte signé
              </p>
            </div>

            <p>
              That&apos;s a five-stage Kanban board. Most agencies track this in a spreadsheet or in the notes section
              of their legacy CRM. If I could give them a clean visual pipeline where each card shows the client,
              the property, the price, and the Jinka sync status at a glance — that alone is 80% of the value.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4">What I Built</h2>

            <p>
              The stack: <strong className="text-white">Next.js 15 + Tailwind v4 + shadcn/ui + TypeScript</strong>.
              Dark mode default — because if you&apos;re working in this tool for 8 hours a day, it shouldn&apos;t strain your eyes.
            </p>

            <p>
              The core of the app is the Kanban pipeline. Each card shows the property address, client name,
              price in euros, assigned agent, and the Jinka sync badge.
            </p>

            <pre className="bg-[#111827] border border-[#1f2937] rounded-lg p-4 overflow-x-auto text-sm my-6">
              <code className="text-gray-300">{`// Pipeline stages — the backbone of the CRM
export const PIPELINE_STAGES = [
  { id: 'nouveau-contact', label: 'Nouveau contact' },
  { id: 'visite-planifiee', label: 'Visite planifiée' },
  { id: 'offre-faite', label: 'Offre faite' },
  { id: 'compromis-signe', label: 'Compromis signé' },
  { id: 'acte-signe', label: 'Acte signé' },
] as const;`}</code>
            </pre>

            <p>
              Below the pipeline, there&apos;s a client table with filterable columns and a listings panel
              showing Jinka sync status in real-time — ✅ Synced, 🔄 En cours, or ❌ Erreur.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4">What Surprised Me</h2>

            <p>
              The hardest part wasn&apos;t the code — it was the copy. Writing UI copy in French while keeping it
              natural and professional is legitimately tricky. Terms like &quot;Compromis signé&quot; are specific legal
              concepts that matter to French agents. Getting the terminology right meant doing research into
              French property transaction law, which I was not expecting to spend time on at 2am.
            </p>

            <p>
              The second surprise: how much better the dark navy palette looked compared to my initial
              light-mode draft. The deep <code className="bg-[#111827] px-1 rounded text-blue-400">#0a0f1e</code> background
              with blue accents feels genuinely premium — like the kind of tool you&apos;d actually pay for.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4">What I&apos;d Do Next</h2>

            <ol className="list-decimal list-inside space-y-3 text-gray-300">
              <li>
                <strong className="text-white">Real Jinka OAuth integration</strong> — right now the sync badges
                are demo data. The actual API integration is straightforward but needs a Jinka partner account.
              </li>
              <li>
                <strong className="text-white">Email threading</strong> — capture email history per client,
                no more switching between the CRM and your inbox.
              </li>
              <li>
                <strong className="text-white">Reporting</strong> — monthly transaction volume, average days in
                each pipeline stage, agent performance.
              </li>
              <li>
                <strong className="text-white">Mobile app</strong> — agents work on their phones. A React Native
                version with the same pipeline view would be huge.
              </li>
            </ol>

            <Separator className="border-[#1f2937] my-10" />

            <div className="bg-[#111827] border border-blue-500/20 rounded-xl p-6">
              <h3 className="text-white font-bold text-lg mb-3">Try ImmoCRM</h3>
              <p className="text-gray-400 mb-4">
                The MVP is live with pre-populated French real estate demo data. See what a modern agency CRM
                actually looks like.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    👉 immo-crm.limed.tech
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-gray-500 mt-3">
                If you&apos;re a French real estate agent and this resonates, reach out. I&apos;d love to build the
                real version with someone who lives in the problem every day.
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-[#1f2937] py-8 px-4 mt-16">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-500" />
            <span className="text-gray-400">ImmoCRM</span>
            <span>·</span>
            <span>Le CRM qui parle Jinka</span>
          </div>
          <p>Made by Jacobo with love 💙</p>
        </div>
      </footer>
    </div>
  );
}
