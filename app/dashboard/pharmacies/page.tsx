import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
    Pill,
    Search,
    Filter,
    Eye,
    CheckCircle,
    XCircle,
    FileText,
    Calendar,
    User,
    ArrowLeft,
    Package,
    Download,
    ClipboardCheck,
    CreditCard,
} from "lucide-react"
import Link from "next/link"

export default function PharmacyClaimsPage() {
    const pharmacyClaims = [
        {
            id: "PHM-2024-1001",
            pharmacy: "MedPlus Pharmacy",
            patient: "Alice Cooper",
            medicationType: "Reimbursed Medicine",
            medication: "Lisinopril 10mg",
            amount: 340,
            submittedDate: "2024-12-01",
            status: "approved",
            reviewDate: "2024-12-03",
            priority: "normal",
            quantity: 30,
            daysSupply: 30,
            prescriber: "Dr. Smith",
        },
        {
            id: "PHM-2024-1002",
            pharmacy: "HealthFirst Pharmacy",
            patient: "Bob Wilson",
            medicationType: "Discounted Medicine",
            medication: "Metformin 500mg",
            amount: 125,
            submittedDate: "2024-12-02",
            status: "under_review",
            reviewDate: null,
            priority: "normal",
            quantity: 60,
            daysSupply: 30,
            prescriber: "Dr. Johnson",
        },
        {
            id: "PHM-2024-1003",
            pharmacy: "City Drug Store",
            patient: "Carol Davis",
            medicationType: "Reimbursed Medicine",
            medication: "Insulin Glargine",
            amount: 850,
            submittedDate: "2024-12-01",
            status: "reviewed",
            reviewDate: "2024-12-04",
            priority: "high",
            quantity: 5,
            daysSupply: 30,
            prescriber: "Dr. Brown",
        },
        {
            id: "PHM-2024-1004",
            pharmacy: "Corner Pharmacy",
            patient: "David Lee",
            medicationType: "Discounted Medicine",
            medication: "Atorvastatin 20mg",
            amount: 75,
            submittedDate: "2024-12-03",
            status: "submitted",
            reviewDate: null,
            priority: "normal",
            quantity: 30,
            daysSupply: 30,
            prescriber: "Dr. Wilson",
        },
        {
            id: "PHM-2024-1005",
            pharmacy: "Express Pharmacy",
            patient: "Eva Martinez",
            medicationType: "Reimbursed Medicine",
            medication: "Specialty Oncology Drug",
            amount: 1200,
            submittedDate: "2024-12-02",
            status: "under_review",
            reviewDate: null,
            priority: "urgent",
            quantity: 1,
            daysSupply: 30,
            prescriber: "Dr. Garcia",
        },
    ]

    const getStatusColor = (status: string) => {
        switch (status) {
            case "submitted":
                return "bg-blue-500/10 text-blue-500 border-blue-500/20"
            case "under_review":
                return "bg-orange-500/10 text-orange-500 border-orange-500/20"
            case "reviewed":
                return "bg-purple-500/10 text-purple-500 border-purple-500/20"
            case "approved":
                return "bg-green-500/10 text-green-500 border-green-500/20"
            default:
                return "bg-gray-500/10 text-gray-500 border-gray-500/20"
        }
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "urgent":
                return "bg-red-500/10 text-red-500 border-red-500/20"
            case "high":
                return "bg-orange-500/10 text-orange-500 border-orange-500/20"
            case "normal":
                return "bg-blue-500/10 text-blue-500 border-blue-500/20"
            default:
                return "bg-gray-500/10 text-gray-500 border-gray-500/20"
        }
    }

    const formatStatus = (status: string) => {
        return status
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
    }

    const statusCounts = {
        submitted: pharmacyClaims.filter((c) => c.status === "submitted").length,
        under_review: pharmacyClaims.filter((c) => c.status === "under_review").length,
        reviewed: pharmacyClaims.filter((c) => c.status === "reviewed").length,
        approved: pharmacyClaims.filter((c) => c.status === "approved").length,
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                                <ArrowLeft className="w-4 h-4" />
                                <span>Back to Dashboard</span>
                            </Link>
                            <div className="flex items-center gap-2">
                                <Pill className="w-6 h-6 text-accent" />
                                <span className="text-xl font-semibold">Pharmacy Claims Management</span>
                            </div>
                            <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                                Pharmacies
                            </Badge>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button variant="outline" size="sm">
                                <Calendar className="w-4 h-4 mr-2" />
                                December 2024
                            </Button>
                            <Button size="sm">
                                <Download className="w-4 h-4 mr-2" />
                                Export Claims
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Status Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="border-border/50 bg-gradient-to-br from-blue-500/5 to-blue-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Submitted</CardTitle>
                            <FileText className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-500">{statusCounts.submitted}</div>
                            <p className="text-xs text-muted-foreground">Awaiting review</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-gradient-to-br from-orange-500/5 to-orange-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Under Review</CardTitle>
                            <Eye className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-500">{statusCounts.under_review}</div>
                            <p className="text-xs text-muted-foreground">Being processed</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-gradient-to-br from-purple-500/5 to-purple-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Reviewed</CardTitle>
                            <ClipboardCheck className="h-4 w-4 text-purple-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-purple-500">{statusCounts.reviewed}</div>
                            <p className="text-xs text-muted-foreground">Review completed</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-gradient-to-br from-green-500/5 to-green-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Approved</CardTitle>
                            <CreditCard className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-500">{statusCounts.approved}</div>
                            <p className="text-xs text-muted-foreground">Ready for payment</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters and Search */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Filter className="w-5 h-5" />
                            Filters & Search
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Search Claims</label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                    <Input placeholder="Search by ID, pharmacy, patient..." className="pl-10" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Status</label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All statuses" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Statuses</SelectItem>
                                        <SelectItem value="submitted">Submitted</SelectItem>
                                        <SelectItem value="under_review">Under Review</SelectItem>
                                        <SelectItem value="reviewed">Reviewed</SelectItem>
                                        <SelectItem value="approved">Approved</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Medicine Type</label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All medicine types" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Medicine Types</SelectItem>
                                        <SelectItem value="reimbursed">Reimbursed Medicine</SelectItem>
                                        <SelectItem value="discounted">Discounted Medicine</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Priority</label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All priorities" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Priorities</SelectItem>
                                        <SelectItem value="urgent">Urgent</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                        <SelectItem value="normal">Normal</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Claims Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Pharmacy Claims</CardTitle>
                        <CardDescription>Reimbursed and discounted medicines from contracted pharmacies</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Claim ID</TableHead>
                                    <TableHead>Pharmacy</TableHead>
                                    <TableHead>Medicine Type</TableHead>
                                    <TableHead>Patient</TableHead>
                                    <TableHead>Medication</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Priority</TableHead>
                                    <TableHead>Submitted</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pharmacyClaims.map((claim) => (
                                    <TableRow key={claim.id}>
                                        <TableCell className="font-medium">{claim.id}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Pill className="w-4 h-4 text-accent" />
                                                {claim.pharmacy}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="text-xs">
                                                {claim.medicationType}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" />
                                                {claim.patient}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <div className="font-medium text-sm">{claim.medication}</div>
                                                <div className="text-xs text-muted-foreground">by {claim.prescriber}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Package className="w-4 h-4 text-muted-foreground" />
                                                <span className="text-sm">
                          {claim.quantity} ({claim.daysSupply}d)
                        </span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium">${claim.amount.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={getStatusColor(claim.status)}>
                                                {formatStatus(claim.status)}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={getPriorityColor(claim.priority)}>
                                                {claim.priority.charAt(0).toUpperCase() + claim.priority.slice(1)}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{claim.submittedDate}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Button size="sm" variant="outline">
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                                {claim.status === "under_review" && (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="text-green-600 hover:text-green-700 bg-transparent"
                                                        >
                                                            <CheckCircle className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="text-red-600 hover:text-red-700 bg-transparent"
                                                        >
                                                            <XCircle className="w-4 h-4" />
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Drug Utilization Summary */}
                <div className="grid lg:grid-cols-2 gap-6 mt-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Medications by Volume</CardTitle>
                            <CardDescription>Most frequently claimed medications this month</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Lisinopril</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                            <div className="h-full w-4/5 bg-accent rounded-full"></div>
                                        </div>
                                        <span className="text-sm font-medium">156 claims</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Metformin</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                            <div className="h-full w-3/5 bg-accent rounded-full"></div>
                                        </div>
                                        <span className="text-sm font-medium">142 claims</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Atorvastatin</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                            <div className="h-full w-2/5 bg-accent rounded-full"></div>
                                        </div>
                                        <span className="text-sm font-medium">98 claims</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Processing Metrics</CardTitle>
                            <CardDescription>Pharmacy claim processing efficiency</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Average Processing Time</span>
                                    <span className="text-sm font-medium text-accent">1.3 days</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Same-Day Processing</span>
                                    <span className="text-sm font-medium text-green-500">68%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Reimbursed vs Discounted</span>
                                    <span className="text-sm font-medium text-blue-500">60% / 40%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Specialty Drug Claims</span>
                                    <span className="text-sm font-medium text-purple-500">8%</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
