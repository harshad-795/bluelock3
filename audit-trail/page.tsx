import { MainNav } from "@/components/main-nav"
import { AuditTrailTable } from "@/components/audit-trail-table" // Import the new AuditTrailTable component

export default function AuditTrailPage() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-6xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Audit Trail</h1>
            <p className="text-muted-foreground">
              A chronological log of all significant smart contract events and user actions.
            </p>
          </div>

          <AuditTrailTable />
        </div>
      </main>
    </div>
  )
}
