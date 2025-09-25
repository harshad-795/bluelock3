import { MainNav } from "@/components/main-nav"
import { UserManagementDashboard } from "@/components/user-management-dashboard" // Import the new UserManagementDashboard component

export default function UserManagementPage() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-6xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">User & Contract Management</h1>
            <p className="text-muted-foreground">
              Manage verifiers, reporters, and emergency contract controls (Owner only).
            </p>
          </div>

          <UserManagementDashboard />
        </div>
      </main>
    </div>
  )
}
