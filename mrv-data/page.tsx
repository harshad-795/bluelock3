import { MainNav } from "@/components/main-nav"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"
import { MrvDataForm } from "@/components/mrv-data-form" // Import the new MrvDataForm component

export default function MRVDataPage() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Submit MRV Data</h1>
            <p className="text-muted-foreground">
              Provide new monitoring, reporting, and verification data for your blue carbon projects.
            </p>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              All fields marked with * are required. Submitted MRV data will be reviewed by verifiers.
            </AlertDescription>
          </Alert>

          <MrvDataForm />
        </div>
      </main>
    </div>
  )
}
