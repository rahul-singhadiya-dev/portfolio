import Link from "next/link";
import { RSMonogram } from "@/components/rs-monogram";
import { ThemeToggle } from "@/components/theme-toggle";
import { AdminSignOutButton } from "@/app/(admin)/_components/admin-shell/session-banner";

export function AdminShell({
  children,
  showSettingsLink = false,
  topSlot,
}: {
  children: React.ReactNode;
  showSettingsLink?: boolean;
  topSlot?: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[960px] px-6 py-6 sm:px-8 sm:py-8">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <RSMonogram size="sm" href="/admin" />
          <span className="t-h4 text-text-primary">Admin</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="t-button hidden text-text-secondary transition-colors hover:text-text-primary sm:inline-flex"
          >
            View site
          </a>

          {showSettingsLink ? (
            <Link
              href="/admin/settings"
              className="t-button hidden text-text-secondary transition-colors hover:text-text-primary sm:inline-flex"
            >
              Settings
            </Link>
          ) : null}

          <ThemeToggle />
          <AdminSignOutButton />
        </div>
      </header>

      {topSlot ? <div className="mt-6">{topSlot}</div> : null}

      <div className="mt-4 flex items-center gap-4 sm:hidden">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="t-button text-text-secondary hover:text-text-primary"
        >
          View site
        </a>
        {showSettingsLink ? (
          <Link
            href="/admin/settings"
            className="t-button text-text-secondary hover:text-text-primary"
          >
            Settings
          </Link>
        ) : null}
      </div>

      <main className="mt-8">{children}</main>
    </div>
  );
}
