import { getCurrentUser } from "@/lib/session";
import { AppChrome } from "@/components/header-nav";

/** App shell: side rail on desktop, top bar and bottom tabs on a phone. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <AppChrome user={user ? { displayName: user.displayName, avatarColor: user.avatarColor } : null}>
      {children}
    </AppChrome>
  );
}
