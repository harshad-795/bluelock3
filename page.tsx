import { MainNav } from "@/components/main-nav"
import { DashboardCards, RecentProjects, VerificationQueue } from "@/components/dashboard-cards"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Waves, Leaf, Shield, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 space-y-8">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-background border">
          <div className="absolute inset-0 bg-[url('/ocean-waves-pattern.jpg')] opacity-5" />
          <div className="relative p-8 md:p-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Waves className="h-8 w-8 text-primary" />
                <Badge variant="secondary" className="text-xs">
                  MRV Platform v2.0
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Blue Carbon MRV Platform</h1>
              <p className="text-lg text-muted-foreground mb-6 text-pretty">
                Monitor, report, and verify blue carbon projects while tokenizing environmental impact. Transform
                coastal ecosystem conservation into tradeable carbon credits.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/project-registration">
                  <Button size="lg" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Register New Project
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  View Documentation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <DashboardCards />

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <RecentProjects />

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks for project management and verification</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <Link href="/mrv-data">
                  <Button variant="outline" className="h-auto p-4 justify-start gap-3 bg-transparent">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Plus className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">Add MRV Data</div>
                      <div className="text-sm text-muted-foreground">Submit monitoring data</div>
                    </div>
                  </Button>
                </Link>

                <Link href="/verification">
                  <Button variant="outline" className="h-auto p-4 justify-start gap-3 bg-transparent">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Shield className="h-4 w-4 text-accent" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">Verify Projects</div>
                      <div className="text-sm text-muted-foreground">Review pending verifications</div>
                    </div>
                  </Button>
                </Link>

                <Link href="/carbon-credits">
                  <Button variant="outline" className="h-auto p-4 justify-start gap-3 bg-transparent">
                    <div className="p-2 bg-chart-3/10 rounded-lg">
                      <Leaf className="h-4 w-4 text-chart-3" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">Mint Credits</div>
                      <div className="text-sm text-muted-foreground">Generate carbon tokens</div>
                    </div>
                  </Button>
                </Link>

                <Link href="/">
                  <Button variant="outline" className="h-auto p-4 justify-start gap-3 bg-transparent">
                    <div className="p-2 bg-chart-4/10 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-chart-4" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">View Analytics</div>
                      <div className="text-sm text-muted-foreground">Project performance metrics</div>
                    </div>
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <VerificationQueue />

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
                <CardDescription>Blockchain and platform health</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Blockchain Network</span>
                  <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Online</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Smart Contract</span>
                  <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Active</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Last Block</span>
                  <span className="text-sm text-muted-foreground">2 min ago</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Gas Price</span>
                  <span className="text-sm text-muted-foreground">12 gwei</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
