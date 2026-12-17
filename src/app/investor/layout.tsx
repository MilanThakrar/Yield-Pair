import { PortalShell } from "@/components/portal";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortalShell area="investor">{children}</PortalShell>;
}
