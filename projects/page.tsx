import { MainNav } from "@/components/main-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Filter, MapPin, Calendar, TreePine, Waves, Eye, Edit, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function ProjectsPage() {
  const projects = [
    {
      id: "PRJ-001",
      name: "Mangrove Restoration - East Coast",
      location: "Sundarban, India",
      area: "2,450 hectares",
      status: "verified",
      co2Sequestered: "12,450",
      creditsIssued: "12,450",
      owner: "Ocean Conservation Inc.",
      registrationDate: "2024-01-15",
      lastVerification: "2024-03-10",
    },
    {
      id: "PRJ-002",
      name: "Seagrass Conservation - Gulf of Mannar",
      location: "Tamil Nadu, India",
      area: "1,850 hectares",
      status: "pending",
      co2Sequestered: "8,920",
      creditsIssued: "0",
      owner: "Inditerranean Blue Foundation",
      registrationDate: "2024-02-20",
      lastVerification: "Pending",
    },
    {
      id: "PRJ-003",
      name: "Salt Marsh Protection - Rann of Kutch",
      location: "Gujarat, India",
      area: "3,200 hectares",
      status: "verified",
      co2Sequestered: "18,750",
      creditsIssued: "18,750",
      owner: "Gujarat Forest Department",
      registrationDate: "2023-11-08",
      lastVerification: "2024-03-05",
    },
    {
      id: "PRJ-004",
      name: "Kelp Forest Restoration - Lagoons & atolls",
      location: "Lakshadweep Islands, India",
      area: "5,100 hectares",
      status: "active",
      co2Sequestered: "25,600",
      creditsIssued: "20,100",
      owner: "National Centre for Sustainable Coastal Management",
      registrationDate: "2023-09-12",
      lastVerification: "2024-02-28",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-500/10 text-green-600 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
      case "active":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20"
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <MainNav />

      <main className="container py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Blue Carbon Projects</h1>
            <p className="text-muted-foreground">Manage and monitor coastal ecosystem conservation projects</p>
          </div>
          <Link href="/project-registration">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Register New Project
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search projects..." className="pl-10" />
              </div>
              <div className="flex gap-2">
                <Select>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="usa">Gujarat</SelectItem>
                    <SelectItem value="europe">Kerala</SelectItem>
                    <SelectItem value="asia">Goa</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {project.location}
                    </CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <Link href={`/projects/${project.id}`}>
                        <DropdownMenuItem className="gap-2">
                          <Eye className="h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem className="gap-2">
                        <Edit className="h-4 w-4" />
                        Edit Project
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Project ID</div>
                    <div className="font-mono">{project.id}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Area</div>
                    <div className="flex items-center gap-1">
                      <TreePine className="h-3 w-3" />
                      {project.area}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">CO2 Sequestered</div>
                    <div className="font-medium">{project.co2Sequestered} tons</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Credits Issued</div>
                    <div className="flex items-center gap-1">
                      <Waves className="h-3 w-3" />
                      {project.creditsIssued}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="text-sm text-muted-foreground mb-1">Owner</div>
                  <div className="text-sm font-medium">{project.owner}</div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Registered {project.registrationDate}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center">
          <Button variant="outline">Load More Projects</Button>
        </div>
      </main>
    </div>
  )
}
