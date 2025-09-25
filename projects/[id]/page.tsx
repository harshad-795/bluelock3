import { MainNav } from "@/components/main-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { MapPin, TreePine, Calendar, DollarSign, XCircle, User, Waves, ShieldCheck, Activity } from "lucide-react"
import Link from "next/link"

// Placeholder data for a single project
const project = {
  id: "BCP-001",
  name: "Mangrove Restoration - East Coast",
  owner: "Ocean Conservancy Inc.",
  type: "Mangrove Restoration",
  description:
    "This project aims to restore 2,450 hectares of degraded mangrove forests along the Gulf Coast, enhancing biodiversity, coastal protection, and carbon sequestration. The restoration efforts include planting native mangrove species, removing invasive vegetation, and monitoring ecological recovery.",
  startDate: "2023-01-15",
  duration: 10, // years
  area: 2450, // hectares
  country: "India",
  region: "Sundarban",
  specificLocation: "Sundarban National Park, Sundarban",
  latitude: 25.3018,
  longitude: -80.6326,
  estimatedCO2: 12450, // tons/year
  methodology: "VCS (Verified Carbon Standard)",
  baseline:
    "Baseline assessment conducted in 2022 indicated significant mangrove degradation due to historical land use and storm events, resulting in low carbon stock and biodiversity.",
  status: "Verified", // Registered, In Review, Verified, Deactivated
  mrvData: [
    {
      id: "MRV-001",
      timestamp: "2024-01-20",
      co2Sequestered: 1200,
      verifier: "EcoVerify Solutions",
      status: "Verified",
    },
    {
      id: "MRV-002",
      timestamp: "2025-01-25",
      co2Sequestered: 1300,
      verifier: "EcoVerify Solutions",
      status: "In Review",
    },
  ],
  carbonCredits: {
    minted: 2500,
    retired: 500,
    available: 2000,
  },
}

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const { id } = params

  // In a real application, you would fetch project data based on the ID
  // For now, we use the placeholder 'project' object

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Verified":
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">Verified</Badge>
      case "In Review":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white">In Review</Badge>
      case "Registered":
        return <Badge className="bg-blue-500 hover:bg-blue-600 text-white">Registered</Badge>
      case "Deactivated":
        return <Badge className="bg-red-500 hover:bg-red-600 text-white">Deactivated</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 max-w-6xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Waves className="h-7 w-7 text-primary" />
                {project.name}
              </h1>
              <p className="text-muted-foreground text-lg">Project ID: {project.id}</p>
            </div>
            <div className="flex items-center gap-4">
              {getStatusBadge(project.status)}
              {project.status === "Registered" && (
                <Button variant="outline" className="gap-2 bg-transparent">
                  <ShieldCheck className="h-4 w-4" />
                  Verify Project
                </Button>
              )}
              {project.status === "Verified" && (
                <Link href={`/mrv-data?projectId=${project.id}`}>
                  <Button className="gap-2">
                    <Activity className="h-4 w-4" />
                    Add MRV Data
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <Separator />

          {/* Project Overview */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Project Owner</CardTitle>
                <User className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{project.owner}</div>
                <p className="text-xs text-muted-foreground">{project.type}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Location</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {project.region}, {project.country}
                </div>
                <p className="text-xs text-muted-foreground">{project.specificLocation}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Area</CardTitle>
                <TreePine className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{project.area} ha</div>
                <p className="text-xs text-muted-foreground">Estimated CO2: {project.estimatedCO2} tons/year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Project Duration</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{project.duration} years</div>
                <p className="text-xs text-muted-foreground">Start Date: {project.startDate}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Carbon Credits Minted</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{project.carbonCredits.minted}</div>
                <p className="text-xs text-muted-foreground">Available: {project.carbonCredits.available}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Carbon Credits Retired</CardTitle>
                <XCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{project.carbonCredits.retired}</div>
                <p className="text-xs text-muted-foreground">Total retired</p>
              </CardContent>
            </Card>
          </div>

          {/* Project Description */}
          <Card>
            <CardHeader>
              <CardTitle>Project Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{project.description}</p>
              <p className="text-muted-foreground leading-relaxed mt-4">**Methodology:** {project.methodology}</p>
              <p className="text-muted-foreground leading-relaxed mt-2">**Baseline Assessment:** {project.baseline}</p>
            </CardContent>
          </Card>

          {/* MRV Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                MRV Data
              </CardTitle>
              <CardDescription>Monitoring, Reporting, and Verification data for this project</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>MRV ID</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>CO2 Sequestered (tons)</TableHead>
                    <TableHead>Verifier</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {project.mrvData.map((data) => (
                    <TableRow key={data.id}>
                      <TableCell className="font-medium">{data.id}</TableCell>
                      <TableCell>{data.timestamp}</TableCell>
                      <TableCell>{data.co2Sequestered}</TableCell>
                      <TableCell>{data.verifier}</TableCell>
                      <TableCell>
                        {data.status === "Verified" ? (
                          <Badge className="bg-green-500 hover:bg-green-600 text-white">Verified</Badge>
                        ) : (
                          <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white">In Review</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {data.status === "In Review" && (
                          <Button variant="outline" size="sm">
                            Verify
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
