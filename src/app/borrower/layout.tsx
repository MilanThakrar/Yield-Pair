import { PortalShell } from "@/components/portal";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortalShell area="borrower">{children}</PortalShell>;
}
