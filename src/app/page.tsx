import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { GamesHomeMap, GamesHomeWidget } from "@/components/games/home-widget";
import { PredictionsHomeWidget } from "@/components/predictions/home-widget";
import { TicketsHomeWidget } from "@/components/tickets/home-widget";
import { GearAndClipsHomeWidget } from "@/components/marketplace/gear-and-clips-widget";
import { buttonClasses } from "@/components/ui/button";
import { NEW_GAME_HREF } from "@/lib/nav";

export const dynamic = "force-dynamic";

function Skeleton() {
  return <div className="min-h-48 animate-pulse rounded-2xl border border-gray-200 bg-white shadow-card" aria-hidden="true" />;
}

function Cell({ children }: { children: ReactNode }) {
  return (
    <div className="min-w-0">
      <Suspense fallback={<Skeleton />}>{children}</Suspense>
    </div>
  );
}

function Composer() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-card">
      <p className="text-base font-semibold text-gray-900">What’s the game?</p>
      <p className="mt-1 text-sm text-gray-600">Post a pickup game. Texas sees it on the map.</p>
      <Link href={NEW_GAME_HREF} className={buttonClasses("primary", "md", "mt-3")}>
        <Plus className="size-5" /> Armar un Fulbo
      </Link>
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <div className="order-1 flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
        <Composer />
        <Cell>
          <GamesHomeMap />
        </Cell>
        <Cell>
          <GamesHomeWidget />
        </Cell>
      </div>
      <aside className="order-2 flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1">
        <Cell>
          <PredictionsHomeWidget />
        </Cell>
        <Cell>
          <TicketsHomeWidget />
        </Cell>
      </aside>
      <div className="order-3 min-w-0 lg:col-start-1">
        <Cell>
          <GearAndClipsHomeWidget />
        </Cell>
      </div>
    </div>
  );
}
