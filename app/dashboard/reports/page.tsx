import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
    FileText,
    Download,
    Calendar,
    TrendingUp,
    TrendingDown,
    Building2,
    Pill,
    Clock,
    CheckCircle,
    XCircle,
    AlertTriangle,
    ArrowLeft,
    PieChart,
    Activity,
} from "lucide-react"
import Link from "next/link"

const monthlyData = {
    december2024: {
        totalClaims: 2139,
        totalValue: 2847000,
        hospitalClaims: 1247,
        pharmacyClaims: 892,
        approvedClaims: 1847,
        rejectedClaims: 158,
        pendingClaims: 134,
        avgProcessingTime: 2.1,
        complianceScore: 94.2,
    },
}

const topHospitals = [
    { name: "St. Mary's Medical Center", claims: 156, value: 425000, approvalRate: 92 },
    { name: "General Hospital", claims: 142, value: 380000, approvalRate: 89 },
    { name: "City Medical Center", claims: 134, value: 356000, approvalRate: 91 },
    { name: "Regional Health System", claims: 128, value: 298000, approvalRate: 88 },
    { name: "University Hospital", claims: 119, value: 267000, approvalRate: 85 },
]

const topPharmacies = [
    { name: "MedPlus Pharmacy", claims: 89, value: 45000, approvalRate: 96 },
    { name: "HealthFirst Pharmacy", claims: 76, value: 38000, approvalRate: 94 },
    { name: "City Drug Store", claims: 68, value: 42000, approvalRate: 91 },
    { name: "Corner Pharmacy", claims: 62, value: 31000, approvalRate: 93 },
    { name: "Express Pharmacy", claims: 58, value: 35000, approvalRate: 89 },
]

export default function ReportsPage() {
    const data = monthlyData.december2024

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
                                <FileText className="w-6 h-6 text-primary" />
                                <h1 className="text-xl font-semibold">Monthly Reports</h1>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Select defaultValue="december2024">
                                <SelectTrigger className="w-48">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="december2024">December 2024</SelectItem>
                                    <SelectItem value="november2024">November 2024</SelectItem>
                                    <SelectItem value="october2024">October 2024</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button size="sm">
                                <Download className="w-4 h-4 mr-2" />
                                Export Report
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Executive Summary */}
                <Card className="mb-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-2xl">December 2024 Executive Summary</CardTitle>
                        <CardDescription>Comprehensive overview of claim processing performance</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-primary">{data.totalClaims.toLocaleString()}</div>
                                <div className="text-sm text-muted-foreground">Total Claims Processed</div>
                                <div className="flex items-center justify-center gap-1 mt-1">
                                    <TrendingUp className="w-3 h-3 text-green-500" />
                                    <span className="text-xs text-green-500">+12.5%</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-accent">${(data.totalValue / 1000000).toFixed(1)}M</div>
                                <div className="text-sm text-muted-foreground">Total Claim Value</div>
                                <div className="flex items-center justify-center gap-1 mt-1">
                                    <TrendingUp className="w-3 h-3 text-green-500" />
                                    <span className="text-xs text-green-500">+8.2%</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-500">
                                    {((data.approvedClaims / data.totalClaims) * 100).toFixed(1)}%
                                </div>
                                <div className="text-sm text-muted-foreground">Approval Rate</div>
                                <div className="flex items-center justify-center gap-1 mt-1">
                                    <TrendingUp className="w-3 h-3 text-green-500" />
                                    <span className="text-xs text-green-500">+2.1%</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-500">{data.avgProcessingTime}</div>
                                <div className="text-sm text-muted-foreground">Avg. Processing Days</div>
                                <div className="flex items-center justify-center gap-1 mt-1">
                                    <TrendingDown className="w-3 h-3 text-green-500" />
                                    <span className="text-xs text-green-500">-0.3 days</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Main Report Tabs */}
                <Tabs defaultValue="overview" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="hospitals">Hospitals</TabsTrigger>
                        <TabsTrigger value="pharmacies">Pharmacies</TabsTrigger>
                        <TabsTrigger value="compliance">Compliance</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-6">
                        <div className="grid lg:grid-cols-2 gap-6">
                            {/* Claim Volume Breakdown */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <PieChart className="w-5 h-5 text-primary" />
                                        Claim Volume Breakdown
                                    </CardTitle>
                                    <CardDescription>Distribution of claims by provider type</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Building2 className="w-4 h-4 text-primary" />
                                                <span className="text-sm">Hospital Claims</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary rounded-full"
                                                        style={{ width: `${(data.hospitalClaims / data.totalClaims) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium">{data.hospitalClaims}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Pill className="w-4 h-4 text-accent" />
                                                <span className="text-sm">Pharmacy Claims</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-accent rounded-full"
                                                        style={{ width: `${(data.pharmacyClaims / data.totalClaims) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium">{data.pharmacyClaims}</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Processing Status */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Activity className="w-5 h-5 text-primary" />
                                        Processing Status
                                    </CardTitle>
                                    <CardDescription>Current status of all claims</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                                <span className="text-sm">Approved</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Progress value={(data.approvedClaims / data.totalClaims) * 100} className="w-24 h-2" />
                                                <span className="text-sm font-medium">{data.approvedClaims}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <XCircle className="w-4 h-4 text-red-500" />
                                                <span className="text-sm">Rejected</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Progress value={(data.rejectedClaims / data.totalClaims) * 100} className="w-24 h-2" />
                                                <span className="text-sm font-medium">{data.rejectedClaims}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-orange-500" />
                                                <span className="text-sm">Pending</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Progress value={(data.pendingClaims / data.totalClaims) * 100} className="w-24 h-2" />
                                                <span className="text-sm font-medium">{data.pendingClaims}</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Key Metrics */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Processing Efficiency</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-primary">{data.avgProcessingTime} days</div>
                                    <p className="text-sm text-muted-foreground">Average processing time</p>
                                    <div className="mt-2 flex items-center gap-1">
                                        <TrendingDown className="w-4 h-4 text-green-500" />
                                        <span className="text-sm text-green-500">Improved by 0.3 days</span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Compliance Score</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-accent">{data.complianceScore}%</div>
                                    <p className="text-sm text-muted-foreground">Regulatory compliance</p>
                                    <div className="mt-2">
                                        <Progress value={data.complianceScore} className="h-2" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">Cost Savings</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-green-500">$127K</div>
                                    <p className="text-sm text-muted-foreground">Identified through reviews</p>
                                    <div className="mt-2 flex items-center gap-1">
                                        <TrendingUp className="w-4 h-4 text-green-500" />
                                        <span className="text-sm text-green-500">+15% vs last month</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="hospitals" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-primary" />
                                    Hospital Performance Report
                                </CardTitle>
                                <CardDescription>Top performing hospitals by claim volume and approval rates</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {topHospitals.map((hospital, index) => (
                                        <div
                                            key={hospital.name}
                                            className="flex items-center justify-between p-4 border border-border rounded-lg"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                                    <span className="text-sm font-medium text-primary">#{index + 1}</span>
                                                </div>
                                                <div>
                                                    <h4 className="font-medium">{hospital.name}</h4>
                                                    <p className="text-sm text-muted-foreground">
                                                        {hospital.claims} claims • ${hospital.value.toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-bold text-primary">{hospital.approvalRate}%</div>
                                                <p className="text-xs text-muted-foreground">Approval Rate</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="pharmacies" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Pill className="w-5 h-5 text-accent" />
                                    Pharmacy Performance Report
                                </CardTitle>
                                <CardDescription>Top performing pharmacies by claim volume and approval rates</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {topPharmacies.map((pharmacy, index) => (
                                        <div
                                            key={pharmacy.name}
                                            className="flex items-center justify-between p-4 border border-border rounded-lg"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                                                    <span className="text-sm font-medium text-accent">#{index + 1}</span>
                                                </div>
                                                <div>
                                                    <h4 className="font-medium">{pharmacy.name}</h4>
                                                    <p className="text-sm text-muted-foreground">
                                                        {pharmacy.claims} claims • ${pharmacy.value.toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-bold text-accent">{pharmacy.approvalRate}%</div>
                                                <p className="text-xs text-muted-foreground">Approval Rate</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="compliance" className="space-y-6">
                        <div className="grid lg:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                        Compliance Metrics
                                    </CardTitle>
                                    <CardDescription>Regulatory compliance tracking</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm">Documentation Completeness</span>
                                            <div className="flex items-center gap-2">
                                                <Progress value={96} className="w-24 h-2" />
                                                <span className="text-sm font-medium">96%</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm">Timely Processing</span>
                                            <div className="flex items-center gap-2">
                                                <Progress value={92} className="w-24 h-2" />
                                                <span className="text-sm font-medium">92%</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm">Audit Trail Integrity</span>
                                            <div className="flex items-center gap-2">
                                                <Progress value={98} className="w-24 h-2" />
                                                <span className="text-sm font-medium">98%</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm">Fraud Detection</span>
                                            <div className="flex items-center gap-2">
                                                <Progress value={89} className="w-24 h-2" />
                                                <span className="text-sm font-medium">89%</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <AlertTriangle className="w-5 h-5 text-orange-500" />
                                        Risk Indicators
                                    </CardTitle>
                                    <CardDescription>Areas requiring attention</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        <div className="p-3 bg-orange-500/5 border border-orange-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-1">
                                                <AlertTriangle className="w-4 h-4 text-orange-500" />
                                                <span className="text-sm font-medium">High-Value Claims</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">12 claims over $50K require additional review</p>
                                        </div>
                                        <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Clock className="w-4 h-4 text-blue-500" />
                                                <span className="text-sm font-medium">Processing Delays</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">8 claims exceeding standard processing time</p>
                                        </div>
                                        <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-1">
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                                <span className="text-sm font-medium">Quality Score</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">Overall quality metrics within acceptable range</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
