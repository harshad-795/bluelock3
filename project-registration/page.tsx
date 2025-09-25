import { MainNav } from "@/components/main-nav"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"
import { ProjectRegistrationForm } from "@/components/project-registration-form" // Import the new ProjectRegistrationForm component

export default function ProjectRegistrationPage() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Register New Blue Carbon Project</h1>
            <p className="text-muted-foreground">
              Submit your coastal ecosystem conservation project for verification and carbon credit tokenization
            </p>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              All fields marked with * are required. Your project will undergo verification before carbon credits can be
              minted.
            </AlertDescription>
          </Alert>

          <ProjectRegistrationForm />
        </div>
      </main>
    </div>
  )
}
