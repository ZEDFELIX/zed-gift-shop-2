"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  Search,
  Menu,
  ChevronDown,
  Phone,
  MessageCircle,
  ShieldCheck,
  User,
  LogIn,
  Download,
} from "lucide-react";
import { NAV_GROUPS, PLAIN_NAV, SITE } from "@/lib/constants";
import { zed, zedClass } from "@/components/ui/design-system";

interface SlideOutMenuProps {
  isOpen: boolean;
  onClose: () => void;
  storeName: string;
  contactPhone: string;
  whatsappNumber: string;
  isAuthed: boolean;
  userRole: "CUSTOMER" | "STAFF" | "ADMIN" | null;
}

export function SlideOutMenu({
  isOpen,
  onClose,
  storeName,
  contactPhone,
  whatsappNumber,
  isAuthed,
  userRole,
}: SlideOutMenuProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isGroupExpanded = (label: string) => Boolean(expandedGroups[label]);

  // Keep the page behind the menu from scrolling while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const accountHref = isAuthed ? "/account" : "/login";
  const telHref = `tel:${contactPhone.replace(/\s+/g, "")}`;
  const waHref = `https://wa.me/${whatsappNumber}`;

  function onMenuSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    window.dispatchEvent(new CustomEvent("zed:close-menu"));
    setTimeout(() => {
      window.location.href = `/shop?q=${encodeURIComponent(q)}`;
    }, 150);
  }

  return (
    <>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-[90] bg-[color-mix(in_srgb,var(--zed-brand-secondary)_50%,transparent)] backdrop-blur-sm animate-fade-in"
            onClick={onClose}
            aria-hidden="true"
          />
          <div
            className="fixed inset-y-0 left-0 z-[91] flex h-dvh max-h-dvh w-[min(92vw,380px)] flex-col overflow-hidden bg-white border-r border-[var(--color-edge)] shadow-[-24px_0_70px_-28px_rgba(42,31,45,.22)] animate-drawer"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-[var(--color-edge)] px-5 pt-4 pb-3 bg-[var(--zed-brand-background)]">
              <Link href="/" className="flex items-center gap-2" aria-label={`${storeName} home`}>
                <Image
                  src="/logo.png"
                  alt={storeName}
                  width={522}
                  height={186}
                  className="block h-10 w-auto object-contain object-center"
                  priority
                />
                <span className="font-display font-bold text-[15px] text-[var(--zed-text-heading)] tracking-tight">
                  {storeName}
                </span>
              </Link>
              <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-9 place-items-center rounded-full text-[var(--zed-text-body)] hover:bg-[var(--zed-milk-white)] transition-colors">
                <X className="size-5" />
              </button>
            </div>

            {/* Search */}
            <form role="search" onSubmit={onMenuSearch} className="mx-5 mt-4 flex items-center gap-2 rounded-[14px] border border-[var(--color-edge)] bg-white px-3">
              <Search className="size-4 shrink-0 text-[var(--zed-text-muted)]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                type="search"
                placeholder="What are you looking for?"
                aria-label="Products search"
                className="w-full min-w-0 bg-transparent py-2.5 text-sm text-[var(--zed-text-heading)] outline-none placeholder:text-[var(--zed-text-muted)]"
              />
            </form>

            {/* Scrollable navigation list */}
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-4 py-3" aria-label="Main menu">
              {NAV_GROUPS.map((group) => (
                <div key={group.label} className="border-b border-[var(--color-edge)]/60 last:border-0 mb-2">
                  <div className="flex items-center justify-between cursor-pointer" onClick={() => toggleGroup(group.label)} role="button" aria-expanded={isGroupExpanded(group.label)} aria-controls={`menu-group-${group.label}`}>
                    <Link href={group.href} onClick={() => { if (!isGroupExpanded(group.label)) { toggleGroup(group.label); } }} className="flex-1 px-0 py-3.5 text-[15px] font-bold text-[var(--zed-text-heading)] hover:text-[var(--zed-brand-primary)] transition-colors" onClickCapture={(e) => { if (isGroupExpanded(group.label)) e.preventDefault(); }}>
                      {group.label}
                    </Link>
                    <ChevronDown className={`size-4 text-[var(--zed-text-muted)] transition-transform duration-200 ${isGroupExpanded(group.label) ? "rotate-180" : ""}`} />
                  </div>
                  {isGroupExpanded(group.label) && (
                    <div id={`menu-group-${group.label}`} className="space-y-1 px-2 pb-2">
                      {group.columns.map((col) => (
                        <div key={col.title}>
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--zed-text-muted)] mb-1 ml-1">{col.title}</p>
                          <div className="grid grid-cols-2 gap-x-1.5">
                            {col.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={onClose}
                                className="block rounded-[8px] px-2 py-1.5 text-[12px] text-[var(--zed-text-body)] hover:bg-[var(--zed-milk-white)] hover:text-[var(--zed-brand-primary)] transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-3 border-t border-[var(--color-edge)]/60 pt-3">
                {PLAIN_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="block rounded-[10px] px-3 py-2.5 text-sm font-medium text-[var(--zed-text-body)] hover:bg-[var(--zed-milk-white)] hover:text-[var(--zed-brand-primary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Footer actions */}
            <div className="shrink-0 border-t border-[var(--color-edge)]/40 bg-[var(--zed-milk-white)] p-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
              <a href={telHref} className="mb-3 flex items-center justify-center gap-2 rounded-[12px] border border-[var(--color-edge)] bg-white px-4 py-3 text-sm font-semibold text-[var(--zed-text-heading)] hover:bg-[color-mix(in_srgb,var(--zed-brand-primary)_4%,white)] transition-colors" aria-label={`Call ${contactPhone}`}>
                <Phone className="size-4 text-[var(--zed-brand-primary)]" /> {contactPhone}
              </a>
              <a href={waHref} target="_blank" rel="noreferrer noopener" className="mb-3 flex w-full items-center justify-center gap-2 rounded-[12px] border border-[var(--zed-brand-primary)] bg-[var(--zed-brand-primary)] px-4 py-3 text-sm font-semibold text-white shadow-md hover:opacity-90 transition-colors" aria-label="WhatsApp us">
                <MessageCircle className="size-4" /> WhatsApp Order
              </a>
              {isAuthed && userRole === "ADMIN" && (
                <Link href="/admin" onClick={onClose} className="mb-3 block rounded-[12px] bg-[var(--zed-brand-secondary)] px-4 py-3 text-center text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-colors">
                  Admin dashboard
                </Link>
              )}
              <Link href={accountHref} onClick={onClose} className="block rounded-[12px] bg-[var(--zed-brand-secondary)] px-4 py-3 text-center text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-colors">
                {isAuthed ? "My Account" : "Sign in / Create account"}
              </Link>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer noopener" className="mt-3 flex w-full items-center justify-center gap-2 rounded-[12px] border border-[var(--color-edge)] bg-white px-4 py-3 text-sm font-semibold text-[var(--zed-text-heading)] hover:bg-[color-mix(in_srgb,var(--zed-brand-primary)_4%,white)] transition-colors">
                <Download className="size-4 text-[var(--zed-brand-primary)]" /> Download App
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
