import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
    TrendingUp,
    Eye,
    CheckCircle,
    Clock,
    FileText,
    Calendar,
    ArrowLeft,
    Download,
    Users,
    Building2,
    Pill,
    BarChart3,
} from "lucide-react"
import Link from "next/link"

export default function SamplingSystemPage() {
    // Sample data for monthly sampling
    const samplingData = {
        phc: {
            totalSamples: 45,
            reviewed: 38,
            unreviewed: 7,
            completionRate: 84,
            samples: [
                {
                    id: "PHC-SAMPLE-001",
                    provider: "City Health Center",
                    originalClaimId: "PHC-2024-1001",
                    serviceType: "Individual Patient Service",
                    amount: 150,
                    assignedDate: "2024-12-01",
                    status: "reviewed",
                    reviewDate: "2024-12-03",
                    reviewer: "Dr. Anderson",
                    findings: "Compliant",
                },
                {
                    id: "PHC-SAMPLE-002",
                    provider: "Wellness Clinic",
                    originalClaimId: "PHC-2024-1045",
                    serviceType: "Rehabilitation Therapy",
                    amount: 850,
                    assignedDate: "2024-12-02",
                    status: "unreviewed",
                    reviewDate: null,
                    reviewer: "Dr. Martinez",
                    findings: null,
                },
                {
                    id: "PHC-SAMPLE-003",
                    provider: "Community Health",
                    originalClaimId: "PHC-2024-1078",
                    serviceType: "Day Treatment",
                    amount: 1200,
                    assignedDate: "2024-12-01",
                    status: "reviewed",
                    reviewDate: "2024-12-04",
                    reviewer: "Dr. Thompson",
                    findings: "Minor Issues",
                },
            ],
        },
        hospitals: {
            totalSamples: 32,
            reviewed: 28,
            unreviewed: 4,
            completionRate: 88,
            samples: [
                {
                    id: "HSP-SAMPLE-001",
                    provider: "St. Mary's Medical Center",
                    originalClaimId: "HSP-2024-1001",
                    serviceType: "Surgery",
                    amount: 45000,
                    assignedDate: "2024-12-01",
                    status: "reviewed",
                    reviewDate: "2024-12-05",
                    reviewer: "Dr. Wilson",
                    findings: "Compliant",
                },
                {
                    id: "HSP-SAMPLE-002",
                    provider: "General Hospital",
                    originalClaimId: "HSP-2024-1023",
                    serviceType: "Outpatient Service Package",
                    amount: 3200,
                    assignedDate: "2024-12-02",
                    status: "unreviewed",
                    reviewDate: null,
                    reviewer: "Dr. Davis",
                    findings: null,
                },
            ],
        },
        pharmacies: {
            totalSamples: 58,
            reviewed: 51,
            unreviewed: 7,
            completionRate: 88,
            samples: [
                {
                    id: "PHM-SAMPLE-001",
                    provider: "MedPlus Pharmacy",
                    originalClaimId: "PHM-2024-1001",
                    serviceType: "Reimbursed Medicine",
                    amount: 340,
                    assignedDate: "2024-12-01",
                    status: "reviewed",
                    reviewDate: "2024-12-03",
                    reviewer: "Dr. Johnson",
                    findings: "Compliant",
                },
                {
                    id: "PHM-SAMPLE-002",
                    provider: "HealthFirst Pharmacy",
                    originalClaimId: "PHM-2024-1034",
                    serviceType: "Discounted Medicine",
                    amount: 125,
                    assignedDate: "2024-12-02",
                    status: "unreviewed",
                    reviewDate: null,
                    reviewer: "Dr. Brown",
                    findings: null,
                },
            ],
        },
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "reviewed":
                return "bg-green-500/10 text-green-500 border-green-500/20"
            case "unreviewed":
                return "bg-orange-500/10 text-orange-500 border-orange-500/20"
            default:
                return "bg-gray-500/10 text-gray-500 border-gray-500/20"
        }
    }

    const getFindingsColor = (findings: string | null) => {
        switch (findings) {
            case "Compliant":
                return "bg-green-500/10 text-green-500 border-green-500/20"
            case "Minor Issues":
                return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
            case "Major Issues":
                return "bg-red-500/10 text-red-500 border-red-500/20"
            default:
                return "bg-gray-500/10 text-gray-500 border-gray-500/20"
        }
    }

    const totalSamples =
        samplingData.phc.totalSamples + samplingData.hospitals.totalSamples + samplingData.pharmacies.totalSamples
    const totalReviewed = samplingData.phc.reviewed + samplingData.hospitals.reviewed + samplingData.pharmacies.reviewed
    const totalUnreviewed =
        samplingData.phc.unreviewed + samplingData.hospitals.unreviewed + samplingData.pharmacies.unreviewed
    const overallCompletionRate = Math.round((totalReviewed / totalSamples) * 100)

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
                                <TrendingUp className="w-6 h-6 text-primary" />
                                <span className="text-xl font-semibold">Monthly Sampling System</span>
                            </div>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                Quality Assurance
                            </Badge>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button variant="outline" size="sm">
                                <Calendar className="w-4 h-4 mr-2" />
                                December 2024
                            </Button>
                            <Button size="sm">
                                <Download className="w-4 h-4 mr-2" />
                                Export Report
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-primary/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Samples</CardTitle>
                            <BarChart3 className="h-4 w-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-primary">{totalSamples}</div>
                            <p className="text-xs text-muted-foreground">This month</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-gradient-to-br from-green-500/5 to-green-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Reviewed</CardTitle>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-500">{totalReviewed}</div>
                            <p className="text-xs text-muted-foreground">{overallCompletionRate}% completion rate</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-gradient-to-br from-orange-500/5 to-orange-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Unreviewed</CardTitle>
                            <Clock className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-500">{totalUnreviewed}</div>
                            <p className="text-xs text-muted-foreground">Pending review</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-gradient-to-br from-blue-500/5 to-blue-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
                            <FileText className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-500">92%</div>
                            <p className="text-xs text-muted-foreground">Overall compliance</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Organization Progress */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Sampling Progress by Organization Type</CardTitle>
                        <CardDescription>Monthly sampling review progress across all organization types</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-5 h-5 text-blue-500" />
                                        <span className="font-medium">PHC Samples</span>
                                    </div>
                                    <Badge variant="outline">{samplingData.phc.totalSamples} total</Badge>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Reviewed: {samplingData.phc.reviewed}</span>
                                        <span>Pending: {samplingData.phc.unreviewed}</span>
                                    </div>
                                    <Progress value={samplingData.phc.completionRate} className="h-2" />
                                    <div className="text-xs text-muted-foreground">{samplingData.phc.completionRate}% Complete</div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Building2 className="w-5 h-5 text-primary" />
                                        <span className="font-medium">Hospital Samples</span>
                                    </div>
                                    <Badge variant="outline">{samplingData.hospitals.totalSamples} total</Badge>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Reviewed: {samplingData.hospitals.reviewed}</span>
                                        <span>Pending: {samplingData.hospitals.unreviewed}</span>
                                    </div>
                                    <Progress value={samplingData.hospitals.completionRate} className="h-2" />
                                    <div className="text-xs text-muted-foreground">{samplingData.hospitals.completionRate}% Complete</div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Pill className="w-5 h-5 text-accent" />
                                        <span className="font-medium">Pharmacy Samples</span>
                                    </div>
                                    <Badge variant="outline">{samplingData.pharmacies.totalSamples} total</Badge>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Reviewed: {samplingData.pharmacies.reviewed}</span>
                                        <span>Pending: {samplingData.pharmacies.unreviewed}</span>
                                    </div>
                                    <Progress value={samplingData.pharmacies.completionRate} className="h-2" />
                                    <div className="text-xs text-muted-foreground">
                                        {samplingData.pharmacies.completionRate}% Complete
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Sampling Details */}
                <Tabs defaultValue="phc" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                        <TabsTrigger value="phc">PHC Samples</TabsTrigger>
                        <TabsTrigger value="hospitals">Hospital Samples</TabsTrigger>
                        <TabsTrigger value="pharmacies">Pharmacy Samples</TabsTrigger>
                    </TabsList>

                    <TabsContent value="phc" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-blue-500" />
                                    PHC Sample Reviews
                                </CardTitle>
                                <CardDescription>Random samples from Primary Health Care providers</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Sample ID</TableHead>
                                            <TableHead>Provider</TableHead>
                                            <TableHead>Service Type</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Assigned</TableHead>
                                            <TableHead>Reviewer</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Findings</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {samplingData.phc.samples.map((sample) => (
                                            <TableRow key={sample.id}>
                                                <TableCell className="font-medium">{sample.id}</TableCell>
                                                <TableCell>{sample.provider}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="text-xs">
                                                        {sample.serviceType}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>${sample.amount.toLocaleString()}</TableCell>
                                                <TableCell>{sample.assignedDate}</TableCell>
                                                <TableCell>{sample.reviewer}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={getStatusColor(sample.status)}>
                                                        {sample.status === "reviewed" ? "Reviewed" : "Unreviewed"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {sample.findings ? (
                                                        <Badge variant="outline" className={getFindingsColor(sample.findings)}>
                                                            {sample.findings}
                                                        </Badge>
                                                    ) : (
                                                        <span className="text-muted-foreground text-sm">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Button size="sm" variant="outline">
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                        {sample.status === "unreviewed" && (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="text-green-600 hover:text-green-700 bg-transparent"
                                                            >
                                                                <CheckCircle className="w-4 h-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="hospitals" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-primary" />
                                    Hospital Sample Reviews
                                </CardTitle>
                                <CardDescription>Random samples from referral/specialized hospitals</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Sample ID</TableHead>
                                            <TableHead>Hospital</TableHead>
                                            <TableHead>Service Type</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Assigned</TableHead>
                                            <TableHead>Reviewer</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Findings</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {samplingData.hospitals.samples.map((sample) => (
                                            <TableRow key={sample.id}>
                                                <TableCell className="font-medium">{sample.id}</TableCell>
                                                <TableCell>{sample.provider}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="text-xs">
                                                        {sample.serviceType}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>${sample.amount.toLocaleString()}</TableCell>
                                                <TableCell>{sample.assignedDate}</TableCell>
                                                <TableCell>{sample.reviewer}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={getStatusColor(sample.status)}>
                                                        {sample.status === "reviewed" ? "Reviewed" : "Unreviewed"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {sample.findings ? (
                                                        <Badge variant="outline" className={getFindingsColor(sample.findings)}>
                                                            {sample.findings}
                                                        </Badge>
                                                    ) : (
                                                        <span className="text-muted-foreground text-sm">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Button size="sm" variant="outline">
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                        {sample.status === "unreviewed" && (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="text-green-600 hover:text-green-700 bg-transparent"
                                                            >
                                                                <CheckCircle className="w-4 h-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="pharmacies" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Pill className="w-5 h-5 text-accent" />
                                    Pharmacy Sample Reviews
                                </CardTitle>
                                <CardDescription>Random samples from contracted pharmacies</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Sample ID</TableHead>
                                            <TableHead>Pharmacy</TableHead>
                                            <TableHead>Service Type</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Assigned</TableHead>
                                            <TableHead>Reviewer</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Findings</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {samplingData.pharmacies.samples.map((sample) => (
                                            <TableRow key={sample.id}>
                                                <TableCell className="font-medium">{sample.id}</TableCell>
                                                <TableCell>{sample.provider}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="text-xs">
                                                        {sample.serviceType}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>${sample.amount.toLocaleString()}</TableCell>
                                                <TableCell>{sample.assignedDate}</TableCell>
                                                <TableCell>{sample.reviewer}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={getStatusColor(sample.status)}>
                                                        {sample.status === "reviewed" ? "Reviewed" : "Unreviewed"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {sample.findings ? (
                                                        <Badge variant="outline" className={getFindingsColor(sample.findings)}>
                                                            {sample.findings}
                                                        </Badge>
                                                    ) : (
                                                        <span className="text-muted-foreground text-sm">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Button size="sm" variant="outline">
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                        {sample.status === "unreviewed" && (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="text-green-600 hover:text-green-700 bg-transparent"
                                                            >
                                                                <CheckCircle className="w-4 h-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
