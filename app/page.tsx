import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Shield, FileText, BarChart3, Clock, CheckCircle, Building2, Pill } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
            {/* Header */}
            <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <span className="text-xl font-semibold text-foreground">ClaimReview</span>
                        </div>
                        <nav className="hidden md:flex items-center gap-6">
                            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                                Features
                            </Link>
                            <Link href="#dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                                Dashboard
                            </Link>
                            <Link href="#reports" className="text-muted-foreground hover:text-foreground transition-colors">
                                Reports
                            </Link>
                        </nav>
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="sm">
                                Sign In
                            </Button>
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                                Get Started
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto text-center max-w-4xl">
                    <Badge variant="secondary" className="mb-6 bg-accent/10 text-accent border-accent/20">
                        Trusted by Healthcare Professionals
                    </Badge>
                    <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Streamline Healthcare Claim Reviews
                    </h1>
                    <p className="text-xl text-muted-foreground text-balance mb-8 leading-relaxed">
                        Efficiently review and process claims from contracted hospitals and pharmacies. Get comprehensive monthly
                        insights and maintain compliance with automated workflows.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            Access Dashboard
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button size="lg" variant="outline">
                            View Demo
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-20 px-4 bg-muted/30">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                            Everything You Need for Claim Management
                        </h2>
                        <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
                            Comprehensive tools designed specifically for healthcare claim reviewers
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <Building2 className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle>Hospital Claims</CardTitle>
                                <CardDescription>
                                    Review and process hospital claims with detailed analysis and automated validation
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                                    <Pill className="w-6 h-6 text-accent" />
                                </div>
                                <CardTitle>Pharmacy Claims</CardTitle>
                                <CardDescription>
                                    Streamline pharmacy claim reviews with prescription validation and cost analysis
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <BarChart3 className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle>Monthly Reports</CardTitle>
                                <CardDescription>
                                    Generate comprehensive monthly reports with insights and compliance metrics
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                                    <Clock className="w-6 h-6 text-accent" />
                                </div>
                                <CardTitle>Real-time Processing</CardTitle>
                                <CardDescription>
                                    Process claims in real-time with instant notifications and status updates
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <CheckCircle className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle>Compliance Tracking</CardTitle>
                                <CardDescription>Ensure regulatory compliance with automated checks and audit trails</CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                                    <FileText className="w-6 h-6 text-accent" />
                                </div>
                                <CardTitle>Document Management</CardTitle>
                                <CardDescription>Organize and manage all claim documents with secure cloud storage</CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Dashboard Preview */}
            <section id="dashboard" className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Powerful Dashboard Interface</h2>
                        <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
                            Get a complete overview of your claim review process with intuitive analytics
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-border/50">
                        <div className="grid lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl font-semibold mb-4">Comprehensive Analytics</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary" />
                                        <span>Monthly claim volume tracking</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary" />
                                        <span>Hospital vs pharmacy claim breakdown</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary" />
                                        <span>Processing time optimization</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary" />
                                        <span>Compliance score monitoring</span>
                                    </li>
                                </ul>
                                <Button className="mt-6 bg-primary hover:bg-primary/90">
                                    View Dashboard
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                            <div className="bg-card rounded-xl p-6 border border-border/50 shadow-lg">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">This Month</span>
                                        <Badge variant="secondary">December 2024</Badge>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-primary/5 rounded-lg">
                                            <div className="text-2xl font-bold text-primary">1,247</div>
                                            <div className="text-sm text-muted-foreground">Hospital Claims</div>
                                        </div>
                                        <div className="text-center p-4 bg-accent/5 rounded-lg">
                                            <div className="text-2xl font-bold text-accent">892</div>
                                            <div className="text-sm text-muted-foreground">Pharmacy Claims</div>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                                    </div>
                                    <div className="text-sm text-muted-foreground text-center">Processing Progress: 75% Complete</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-primary to-accent">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance">
                        Ready to Transform Your Claim Review Process?
                    </h2>
                    <p className="text-lg text-primary-foreground/80 mb-8 text-balance max-w-2xl mx-auto">
                        Join healthcare professionals who trust ClaimReview for efficient, compliant claim management
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                            Start Free Trial
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                        >
                            Schedule Demo
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-4 border-t border-border/50 bg-muted/30">
                <div className="container mx-auto">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                                    <Shield className="w-4 h-4 text-primary-foreground" />
                                </div>
                                <span className="font-semibold">ClaimReview</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Streamlining healthcare claim reviews with professional-grade tools and analytics.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3">Product</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Dashboard
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Analytics
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Reports
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3">Support</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Documentation
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Help Center
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3">Company</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Privacy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:text-foreground transition-colors">
                                        Terms
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-muted-foreground">
                        <p>&copy; 2025 ClaimReview. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
