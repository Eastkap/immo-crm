import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Kanban,
  Users,
  Home as HomeIcon,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Building2,
  TrendingUp,
  Shield,
} from "lucide-react";
import Link from "next/link";
import {
  DEMO_DEALS,
  DEMO_CLIENTS,
  DEMO_LISTINGS,
  PIPELINE_STAGES,
  type Deal,
  type DealStage,
  type JinkaStatus,
} from "@/lib/data";

function JinkaBadge({ status }: { status: JinkaStatus }) {
  if (status === "synced") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
        <CheckCircle2 className="h-3 w-3" />
        Jinka ✓
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-yellow-400">
        <Clock className="h-3 w-3" />
        En cours
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-red-400">
      <AlertCircle className="h-3 w-3" />
      Erreur
    </span>
  );
}

function DealCard({ deal }: { deal: Deal }) {
  return (
    <div className="rounded-lg border border-[#1f2937] bg-[#111827] p-3 hover:border-blue-500/40 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs text-gray-400 font-medium">{deal.type}</span>
        <JinkaBadge status={deal.jinkaStatus} />
      </div>
      <p className="text-sm font-medium text-gray-100 leading-tight mb-1">{deal.property}</p>
      <p className="text-xs text-gray-400 mb-2">{deal.client}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-blue-400">{deal.price}</span>
        <span className="text-xs text-gray-500">{deal.agent}</span>
      </div>
    </div>
  );
}

function KanbanColumn({
  stage,
  deals,
}: {
  stage: { id: DealStage; label: string };
  deals: Deal[];
}) {
  const stageDeals = deals.filter((d) => d.stage === stage.id);
  return (
    <div className="flex flex-col gap-2 min-w-[220px]">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {stage.label}
        </span>
        <span className="text-xs bg-[#1f2937] text-gray-400 rounded-full px-2 py-0.5">
          {stageDeals.length}
        </span>
      </div>
      <div className="flex flex-col gap-2 min-h-[100px]">
        {stageDeals.length === 0 ? (
          <div className="border border-dashed border-[#1f2937] rounded-lg p-4 flex items-center justify-center">
            <span className="text-xs text-gray-600">Aucune affaire</span>
          </div>
        ) : (
          stageDeals.map((deal) => <DealCard key={deal.id} deal={deal} />)
        )}
      </div>
    </div>
  );
}

const FEATURES = [
  {
    icon: Kanban,
    title: "Pipeline visuel",
    description:
      "Glissez vos affaires de «Nouveau contact» à «Acte signé» en un coup d'œil. Cinq étapes, zéro friction.",
  },
  {
    icon: Users,
    title: "Fiches clients",
    description:
      "Centralisez les informations de vos acheteurs et vendeurs — budget, préférences, historique complet.",
  },
  {
    icon: HomeIcon,
    title: "Gestion des biens",
    description:
      "Liez vos annonces Jinka à vos affaires et suivez le statut de publication en temps réel.",
  },
  {
    icon: RefreshCw,
    title: "Sync Jinka native",
    description:
      "Vos annonces se synchronisent automatiquement avec Jinka — plus jamais de double saisie.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* NAV */}
      <nav className="border-b border-[#1f2937] sticky top-0 z-50 bg-[#0a0f1e]/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-500" />
            <span className="font-bold text-lg text-white">ImmoCRM</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Fonctionnalités</a>
            <a href="#pipeline" className="hover:text-white transition-colors">Pipeline</a>
            <a href="#clients" className="hover:text-white transition-colors">Clients</a>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
            Essayer gratuitement
          </Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 mb-8">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs text-blue-300 font-medium">Synchronisation Jinka native · Aucune formation requise</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 max-w-4xl">
            Le CRM que vos clients{" "}
            <span className="text-blue-500">méritent vraiment.</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            Gérez vos clients, biens et pipeline de vente dans une interface moderne —
            avec synchronisation Jinka native. L&apos;alternative à La Boite Immo qui ne vous
            coûte pas un bras.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
              Essayer gratuitement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-[#1f2937] text-gray-300 hover:text-white hover:border-gray-600">
              Voir la démo
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Jinka sync automatique</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Pipeline en 5 étapes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Aucune formation requise</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>14 jours gratuits</span>
            </div>
          </div>
        </div>
      </section>

      <Separator className="border-[#1f2937]" />

      {/* FEATURES */}
      <section id="features" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="border-blue-500/30 text-blue-400 mb-4">
              Fonctionnalités
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Tout ce dont votre agence a besoin
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Conçu pour les agences immobilières françaises. Pas de fonctionnalités superflues,
              pas de courbe d&apos;apprentissage abrupte.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <Card
                key={f.title}
                className="bg-[#111827] border-[#1f2937] hover:border-blue-500/40 transition-colors"
              >
                <CardHeader>
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-2">
                    <f.icon className="h-5 w-5 text-blue-500" />
                  </div>
                  <CardTitle className="text-white text-base">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="border-[#1f2937]" />

      {/* STATS BAR */}
      <section className="py-12 px-4 bg-[#0d1426]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Agences actives", value: "240+", icon: Building2 },
            { label: "Transactions gérées", value: "12 000+", icon: TrendingUp },
            { label: "Synchronisations Jinka/mois", value: "85 000+", icon: RefreshCw },
            { label: "Satisfaction client", value: "4.9/5", icon: Shield },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <stat.icon className="h-6 w-6 text-blue-500 mb-1" />
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <Separator className="border-[#1f2937]" />

      {/* PIPELINE KANBAN */}
      <section id="pipeline" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge variant="outline" className="border-blue-500/30 text-blue-400 mb-3">
                Pipeline
              </Badge>
              <h2 className="text-3xl font-bold text-white">Votre pipeline en temps réel</h2>
              <p className="text-gray-400 mt-2">5 affaires actives · Mise à jour en direct</p>
            </div>
            <Button variant="outline" className="border-[#1f2937] text-gray-300 hidden md:flex">
              + Nouvelle affaire
            </Button>
          </div>
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max">
              {PIPELINE_STAGES.map((stage) => (
                <KanbanColumn key={stage.id} stage={stage} deals={DEMO_DEALS} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator className="border-[#1f2937]" />

      {/* CLIENT TABLE */}
      <section id="clients" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge variant="outline" className="border-blue-500/30 text-blue-400 mb-3">
                Clients
              </Badge>
              <h2 className="text-3xl font-bold text-white">Vos contacts</h2>
              <p className="text-gray-400 mt-2">{DEMO_CLIENTS.length} clients actifs</p>
            </div>
            <Button variant="outline" className="border-[#1f2937] text-gray-300 hidden md:flex">
              + Nouveau client
            </Button>
          </div>
          <Card className="bg-[#111827] border-[#1f2937]">
            <Table>
              <TableHeader>
                <TableRow className="border-[#1f2937] hover:bg-transparent">
                  <TableHead className="text-gray-400">Nom</TableHead>
                  <TableHead className="text-gray-400 hidden md:table-cell">Téléphone</TableHead>
                  <TableHead className="text-gray-400 hidden lg:table-cell">Email</TableHead>
                  <TableHead className="text-gray-400">Budget</TableHead>
                  <TableHead className="text-gray-400">Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DEMO_CLIENTS.map((client) => (
                  <TableRow key={client.id} className="border-[#1f2937] hover:bg-[#1a2332]">
                    <TableCell className="font-medium text-white">{client.name}</TableCell>
                    <TableCell className="text-gray-400 hidden md:table-cell text-sm">{client.phone}</TableCell>
                    <TableCell className="text-gray-400 hidden lg:table-cell text-sm">{client.email}</TableCell>
                    <TableCell className="text-gray-300 text-sm font-medium">{client.budget}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          client.statusColor === "green"
                            ? "border-emerald-500/30 text-emerald-400"
                            : client.statusColor === "yellow"
                            ? "border-yellow-500/30 text-yellow-400"
                            : "border-blue-500/30 text-blue-400"
                        }
                      >
                        {client.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </section>

      <Separator className="border-[#1f2937]" />

      {/* LISTINGS */}
      <section className="py-16 px-4 bg-[#0d1426]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge variant="outline" className="border-blue-500/30 text-blue-400 mb-3">
                Annonces
              </Badge>
              <h2 className="text-3xl font-bold text-white">Biens en portefeuille</h2>
              <p className="text-gray-400 mt-2">Synchronisation Jinka en temps réel</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DEMO_LISTINGS.map((listing) => (
              <Card key={listing.id} className="bg-[#111827] border-[#1f2937] hover:border-blue-500/40 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="outline" className="border-[#1f2937] text-gray-400 text-xs mb-2">
                        {listing.type}
                      </Badge>
                      <CardTitle className="text-white text-base leading-tight">{listing.address}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">{listing.size}</p>
                      <p className="text-lg font-bold text-blue-400 mt-0.5">{listing.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-1">Jinka</p>
                      <JinkaBadge status={listing.jinkaStatus} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="border-[#1f2937]" />

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à quitter La Boite Immo?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Rejoignez 240+ agences qui ont choisi un CRM conçu pour 2024 — pas 2008.
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10">
            Commencer gratuitement
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <p className="text-sm text-gray-500 mt-4">14 jours gratuits · Aucune carte requise</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1f2937] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="h-5 w-5 text-blue-500" />
                <span className="font-bold text-white text-lg">ImmoCRM</span>
              </div>
              <p className="text-sm text-gray-500 max-w-xs">
                Le CRM qui parle Jinka. Conçu pour les agences immobilières françaises modernes.
              </p>
            </div>
            <div className="flex gap-12 text-sm">
              <div>
                <p className="text-gray-400 font-medium mb-3">Produit</p>
                <div className="flex flex-col gap-2 text-gray-500">
                  <a href="#features" className="hover:text-white transition-colors">Fonctionnalités</a>
                  <a href="#pipeline" className="hover:text-white transition-colors">Pipeline</a>
                  <a href="#" className="hover:text-white transition-colors">Tarifs</a>
                </div>
              </div>
              <div>
                <p className="text-gray-400 font-medium mb-3">Ressources</p>
                <div className="flex flex-col gap-2 text-gray-500">
                  <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
                  <a href="#" className="hover:text-white transition-colors">Documentation</a>
                  <a href="#" className="hover:text-white transition-colors">Support</a>
                </div>
              </div>
            </div>
          </div>
          <Separator className="border-[#1f2937] my-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            <p>© 2024 ImmoCRM · Le CRM qui parle Jinka</p>
            <p>Made by Jacobo with love 💙</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
