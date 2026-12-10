"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import {
  Clapperboard,
  Home,
  MessageCircle,
  Plus,
  ShoppingBag,
  Target,
  Ticket,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { APP_NAV, NEW_GAME_HREF, TAB_HREFS } from "@/lib/nav";
import { buttonClasses } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import { signOut } from "@/lib/session-actions";

type HeaderUser = { displayName: string; avatarColor: string } | null;

const ICONS: Record<(typeof APP_NAV)[number]["href"], LucideIcon> = {
  "/": Home,
  "/games": Trophy,
  "/predictions": Target,
  "/marketplace": ShoppingBag,
  "/clips": Clapperboard,
  "/chat": MessageCircle,
  "/tickets": Ticket,
};

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function sectionTitle(pathname: string) {
  const hit = APP_NAV.find((item) => isActive(item.href, pathname));
  return hit?.label ?? "TuFulbo";
}

function UserMenu({ user }: { user: NonNullable<HeaderUser> }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = "flex h-11 w-full items-center gap-2 rounded-lg px-3 text-left text-sm font-medium text-gray-800 hover:bg-gray-100";
  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Account menu for ${user.displayName}`}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100"
      >
        <Avatar user={user} size="sm" />
      </button>
      {open ? (
        <div className="absolute right-0 z-50 mt-2 w-52 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-lg">
          <p className="truncate px-3 py-2 text-sm font-semibold text-gray-900">{user.displayName}</p>
          <Link href="/marketplace" className={item} onClick={() => setOpen(false)}>
            <ShoppingBag className="size-4 text-gray-500" aria-hidden="true" /> Gear
          </Link>
          <Link href="/tickets" className={item} onClick={() => setOpen(false)}>
            <Ticket className="size-4 text-gray-500" aria-hidden="true" /> Tickets
          </Link>
          <Link href={NEW_GAME_HREF} className={`${item} lg:hidden`} onClick={() => setOpen(false)}>
            <Plus className="size-4 text-gray-500" aria-hidden="true" /> Armar un Fulbo
          </Link>
          <form action={signOut}>
            <button type="submit" className={item}>
              Sign out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}

function RailLink({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const Icon = ICONS[href as keyof typeof ICONS];
  const active = isActive(href, pathname);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={clsx(
        "flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors",
        active ? "bg-green-50 text-brand-dark" : "text-gray-800 hover:bg-gray-100",
      )}
    >
      <Icon className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </Link>
  );
}

export function AppChrome({ user, children }: { user: HeaderUser; children: ReactNode }) {
  const pathname = usePathname();
  const tabs = APP_NAV.filter((item) => (TAB_HREFS as readonly string[]).includes(item.href));

  return (
    <div className="flex min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gray-900 focus:shadow-lg"
      >
        Skip to content
      </a>

      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-gray-200 bg-white px-3 py-4 lg:flex">
        <Link href="/" aria-label="TuFulbo home" className="px-2 pb-4">
          <Logo className="text-2xl" />
        </Link>
        <nav className="flex flex-1 flex-col gap-1" aria-label="Main">
          {APP_NAV.map((item) => (
            <RailLink key={item.href} href={item.href} label={item.label} pathname={pathname} />
          ))}
        </nav>
        <Link href={NEW_GAME_HREF} className={buttonClasses("primary", "lg", "mt-3")}>
          <Plus className="size-5" /> Armar un Fulbo
        </Link>
        <p className="px-3 pt-4 text-xs text-gray-500">Soccer for Texas.</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-gray-200 bg-white/95 px-3 backdrop-blur sm:px-5">
          <Link href="/" aria-label="TuFulbo home" className="lg:hidden">
            <Logo className="text-xl [&_svg]:size-7" />
          </Link>
          <p className="hidden text-base font-semibold text-gray-900 lg:block">{sectionTitle(pathname)}</p>
          <div className="ml-auto flex items-center gap-1">
            <Link href={NEW_GAME_HREF} aria-label="Armar un Fulbo" className={buttonClasses("primary", "md", "size-10 !px-0 lg:hidden")}>
              <Plus className="size-5" />
            </Link>
            {user ? (
              <UserMenu user={user} />
            ) : (
              <Link href="/signin" className={buttonClasses("secondary", "md")}>
                Sign in
              </Link>
            )}
          </div>
        </header>

        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-3 py-4 pb-24 outline-none sm:px-5 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="App"
      >
        <ul className="grid grid-cols-5">
          {tabs.map((item) => {
            const Icon = ICONS[item.href];
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "flex h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
                    active ? "text-brand-dark" : "text-gray-500",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
