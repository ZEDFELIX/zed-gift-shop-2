import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { AccountNav } from "@/components/account/AccountNav";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/account");
  const initials = user.name.trim().charAt(0).toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-[var(--zed-brand-background)] pb-16 pt-3 text-[#171717] sm:pb-10 sm:pt-5">
      <div className="mx-auto w-full max-w-7xl px-2.5 min-[380px]:px-3 sm:px-5 lg:px-7">
        <header className="mb-6 overflow-hidden rounded-[16px] border border-[var(--color-edge)] bg-white shadow-sm sm:mb-8">
          <div className="flex min-w-0 items-center gap-3 px-4 py-4 min-[380px]:gap-3 min-[380px]:px-4 sm:gap-4 sm:px-6 sm:py-5">
            <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--color-edge)]/30 bg-[#FAFAF7] text-[#171717] font-semibold text-xl min-[380px]:size-14 sm:size-16 sm:text-2xl">
              {user.avatarUrl ? (
                <Image src={user.avatarUrl} alt="Profile picture" fill sizes="64px" className="object-cover" />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C0266D] sm:text-[11px]">
                Zed Gift Shop · My account
              </p>
              <h1 className="mt-0.5 truncate text-[clamp(16px,4vw,22px)] font-bold leading-tight tracking-tight">
                Welcome back, {user.name.split(" ")[0]}
              </h1>
              <p className="mt-0.5 truncate text-[11px] text-[var(--zed-text-muted)] sm:text-sm">{user.email}</p>
            </div>
            <Link href="/account/settings" aria-label="Edit profile" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-edge)] bg-white text-[#171717] transition hover:border-[#C0266D] hover:text-[#C0266D] min-[380px]:size-11 sm:h-11 sm:w-auto sm:gap-2 sm:px-3 sm:text-[11px]">
              <Pencil className="size-4" />
              <span className="hidden sm:inline">Edit profile</span>
            </Link>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[var(--color-edge)]/30 px-4 py-3 text-[11px] text-[var(--zed-text-muted)] min-[380px]:px-4 sm:px-6 sm:text-[12px]">
            <span className="truncate">Manage your shopping and personal details</span>
            <Link href="/shop" className="shrink-0 font-semibold text-[#C0266D] transition hover:text-[#4A1F42]">
              Visit shop &rarr;
            </Link>
          </div>
        </header>

        <div className="grid min-w-0 items-start gap-4 sm:gap-5 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-5">
          <aside className="min-w-0 lg:sticky lg:top-24">
            <AccountNav isAdmin={user.role === "ADMIN"} />
          </aside>
          <main className="min-w-0 rounded-[16px] border border-[var(--color-edge)] bg-white p-5 sm:p-6 lg:p-8 shadow-sm">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
