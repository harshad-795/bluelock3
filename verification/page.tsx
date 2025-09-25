import { MainNav } from "@/components/main-nav"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"
import { VerificationDashboard } from "@/components/verification-dashboard" // Import the new VerificationDashboard component

export default function VerificationPage() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-6xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Verification Dashboard</h1>
            <p className="text-muted-foreground">Review and manage projects and MRV data awaiting verification.</p>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              As a verifier, you can approve or reject project registrations and MRV data submissions.
            </AlertDescription>
          </Alert>

          <VerificationDashboard />
        </div>
      </main>
    </div>
  )
}
