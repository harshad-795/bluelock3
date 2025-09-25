import { MainNav } from "@/components/main-nav"
import { CarbonCreditsDashboard } from "@/components/carbon-credits-dashboard" // Import the new CarbonCreditsDashboard component

export default function CarbonCreditsPage() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-6xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Your Carbon Credits</h1>
            <p className="text-muted-foreground">Manage your minted and retired blue carbon credits.</p>
          </div>

          <CarbonCreditsDashboard />
        </div>
      </main>
    </div>
  )
}
