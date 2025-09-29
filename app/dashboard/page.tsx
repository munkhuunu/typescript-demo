import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Pill, TrendingUp, FileText, Users, Eye, ClipboardCheck, CreditCard } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
    const organizationStats = {
        phc: {
            total: 1247,
            submitted: 89,
            underReview: 156,
            reviewed: 234,
            approved: 768,
            totalValue: 342000,
            samplesReceived: 45,
            samplesReviewed: 38,
            samplesUnreviewed: 7,
        },
        hospitals: {
            total: 892,
            submitted: 67,
            underReview: 123,
            reviewed: 189,
            approved: 513,
            totalValue: 1250000,
            samplesReceived: 32,
            samplesReviewed: 28,
            samplesUnreviewed: 4,
        },
        pharmacies: {
            total: 1456,
            submitted: 134,
            underReview: 201,
            reviewed: 298,
            approved: 823,
            totalValue: 156000,
            samplesReceived: 58,
            samplesReviewed: 51,
            samplesUnreviewed: 7,
        },
    }

    const totalClaims =
        organizationStats.phc.total + organizationStats.hospitals.total + organizationStats.pharmacies.total
    const totalSubmitted =
        organizationStats.phc.submitted + organizationStats.hospitals.submitted + organizationStats.pharmacies.submitted
    const totalUnderReview =
        organizationStats.phc.underReview +
        organizationStats.hospitals.underReview +
        organizationStats.pharmacies.underReview
    const totalReviewed =
        organizationStats.phc.reviewed + organizationStats.hospitals.reviewed + organizationStats.pharmacies.reviewed
    const totalApproved =
        organizationStats.phc.approved + organizationStats.hospitals.approved + organizationStats.pharmacies.approved
    const totalValue =
        organizationStats.phc.totalValue + organizationStats.hospitals.totalValue + organizationStats.pharmacies.totalValue

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="border-border/50 bg-gradient-to-br from-blue-500/5 to-blue-500/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Submitted</CardTitle>
                        <FileText className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-500">{totalSubmitted}</div>
                        <p className="text-xs text-muted-foreground">Awaiting initial review</p>
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-gradient-to-br from-orange-500/5 to-orange-500/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Under Review</CardTitle>
                        <Eye className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-500">{totalUnderReview}</div>
                        <p className="text-xs text-muted-foreground">Currently being processed</p>
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-gradient-to-br from-purple-500/5 to-purple-500/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Reviewed</CardTitle>
                        <ClipboardCheck className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-500">{totalReviewed}</div>
                        <p className="text-xs text-muted-foreground">Review completed</p>
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-gradient-to-br from-green-500/5 to-green-500/10">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Approved for Payment</CardTitle>
                        <CreditCard className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">{totalApproved}</div>
                        <p className="text-xs text-muted-foreground">${(totalValue / 1000).toFixed(0)}K total value</p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 lg:w-[500px]">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="phc">PHC</TabsTrigger>
                    <TabsTrigger value="hospitals">Hospitals</TabsTrigger>
                    <TabsTrigger value="pharmacies">Pharmacies</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid lg:grid-cols-3 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-blue-500" />
                                    Primary Health Care (PHC)
                                </CardTitle>
                                <CardDescription>Individual services, day treatments, rehabilitation</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Total Claims</span>
                                    <span className="font-semibold">{organizationStats.phc.total}</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span>Submitted: {organizationStats.phc.submitted}</span>
                                        <span>Under Review: {organizationStats.phc.underReview}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span>Reviewed: {organizationStats.phc.reviewed}</span>
                                        <span className="text-green-600">Approved: {organizationStats.phc.approved}</span>
                                    </div>
                                </div>
                                <Progress
                                    value={(organizationStats.phc.approved / organizationStats.phc.total) * 100}
                                    className="h-2"
                                />
                                <Link href="/dashboard/phc">
                                    <Button variant="outline" className="w-full bg-transparent">
                                        Manage PHC Claims
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-primary" />
                                    Referral/Specialized Hospitals
                                </CardTitle>
                                <CardDescription>Surgeries, outpatient service packages</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Total Claims</span>
                                    <span className="font-semibold">{organizationStats.hospitals.total}</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span>Submitted: {organizationStats.hospitals.submitted}</span>
                                        <span>Under Review: {organizationStats.hospitals.underReview}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span>Reviewed: {organizationStats.hospitals.reviewed}</span>
                                        <span className="text-green-600">Approved: {organizationStats.hospitals.approved}</span>
                                    </div>
                                </div>
                                <Progress
                                    value={(organizationStats.hospitals.approved / organizationStats.hospitals.total) * 100}
                                    className="h-2"
                                />
                                <Link href="/dashboard/hospitals">
                                    <Button variant="outline" className="w-full bg-transparent">
                                        Manage Hospital Claims
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Pill className="w-5 h-5 text-accent" />
                                    Pharmacies
                                </CardTitle>
                                <CardDescription>Reimbursed/discounted medicines</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">Total Claims</span>
                                    <span className="font-semibold">{organizationStats.pharmacies.total}</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span>Submitted: {organizationStats.pharmacies.submitted}</span>
                                        <span>Under Review: {organizationStats.pharmacies.underReview}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span>Reviewed: {organizationStats.pharmacies.reviewed}</span>
                                        <span className="text-green-600">Approved: {organizationStats.pharmacies.approved}</span>
                                    </div>
                                </div>
                                <Progress
                                    value={(organizationStats.pharmacies.approved / organizationStats.pharmacies.total) * 100}
                                    className="h-2"
                                />
                                <Link href="/dashboard/pharmacies">
                                    <Button variant="outline" className="w-full bg-transparent">
                                        Manage Pharmacy Claims
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                Monthly Sampling Overview
                            </CardTitle>
                            <CardDescription>Random sample reviews for quality assurance</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">PHC Samples</span>
                                        <Badge variant="outline">{organizationStats.phc.samplesReceived} received</Badge>
                                    </div>
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Reviewed: {organizationStats.phc.samplesReviewed}</span>
                                        <span>Pending: {organizationStats.phc.samplesUnreviewed}</span>
                                    </div>
                                    <Progress
                                        value={(organizationStats.phc.samplesReviewed / organizationStats.phc.samplesReceived) * 100}
                                        className="h-1"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Hospital Samples</span>
                                        <Badge variant="outline">{organizationStats.hospitals.samplesReceived} received</Badge>
                                    </div>
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Reviewed: {organizationStats.hospitals.samplesReviewed}</span>
                                        <span>Pending: {organizationStats.hospitals.samplesUnreviewed}</span>
                                    </div>
                                    <Progress
                                        value={
                                            (organizationStats.hospitals.samplesReviewed / organizationStats.hospitals.samplesReceived) * 100
                                        }
                                        className="h-1"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Pharmacy Samples</span>
                                        <Badge variant="outline">{organizationStats.pharmacies.samplesReceived} received</Badge>
                                    </div>
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Reviewed: {organizationStats.pharmacies.samplesReviewed}</span>
                                        <span>Pending: {organizationStats.pharmacies.samplesUnreviewed}</span>
                                    </div>
                                    <Progress
                                        value={
                                            (organizationStats.pharmacies.samplesReviewed / organizationStats.pharmacies.samplesReceived) *
                                            100
                                        }
                                        className="h-1"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="phc" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-blue-500" />
                                Primary Health Care Claims
                            </CardTitle>
                            <CardDescription>Individual patient services, day treatments, rehabilitation therapy</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-8">
                                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-lg font-semibold mb-2">PHC Claims Management</h3>
                                <p className="text-muted-foreground mb-4">Detailed PHC claim review interface will be available here</p>
                                <Link href="/dashboard/phc">
                                    <Button>Access PHC Claims</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="hospitals" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-primary" />
                                Hospital Claims Overview
                            </CardTitle>
                            <CardDescription>
                                Surgeries, outpatient service packages from referral/specialized hospitals
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-8">
                                <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Hospital Claims Management</h3>
                                <p className="text-muted-foreground mb-4">
                                    Detailed hospital claim review interface will be available here
                                </p>
                                <Link href="/dashboard/hospitals">
                                    <Button>Access Hospital Claims</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="pharmacies" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Pill className="w-5 h-5 text-accent" />
                                Pharmacy Claims Overview
                            </CardTitle>
                            <CardDescription>Reimbursed and discounted medicines from contracted pharmacies</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-8">
                                <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Pharmacy Claims Management</h3>
                                <p className="text-muted-foreground mb-4">
                                    Detailed pharmacy claim review interface will be available here
                                </p>
                                <Link href="/dashboard/pharmacies">
                                    <Button>Access Pharmacy Claims</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
