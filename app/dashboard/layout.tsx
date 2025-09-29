"use client"

import type React from "react"

import {
    SidebarProvider,
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarInset,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, Building2, Pill, Users, FileText, Calendar, TrendingUp, Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigationItems = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: Home,
        description: "Overview and statistics",
    },
    {
        title: "PHC Claims",
        url: "/dashboard/phc",
        icon: Users,
        description: "Primary Health Care",
    },
    {
        title: "Hospital Claims",
        url: "/dashboard/hospitals",
        icon: Building2,
        description: "Referral/Specialized",
    },
    {
        title: "Pharmacy Claims",
        url: "/dashboard/pharmacies",
        icon: Pill,
        description: "Medicine claims",
    },
    {
        title: "Monthly Reports",
        url: "/dashboard/reports",
        icon: FileText,
        description: "Analytics & compliance",
    },
    {
        title: "Sampling",
        url: "/dashboard/sampling",
        icon: TrendingUp,
        description: "Quality assurance",
    },
]

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
                <Sidebar>
                    <SidebarHeader className="border-b border-border/50 p-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <BarChart3 className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-semibold">ClaimReview</span>
                                <span className="text-xs text-muted-foreground">Healthcare Claims</span>
                            </div>
                        </Link>
                    </SidebarHeader>

                    <SidebarContent className="p-2">
                        <SidebarMenu>
                            {navigationItems.map((item) => {
                                const isActive = pathname === item.url
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild isActive={isActive}>
                                            <Link href={item.url} className="flex items-center gap-3">
                                                <item.icon className="w-4 h-4" />
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium">{item.title}</span>
                                                    <span className="text-xs text-muted-foreground">{item.description}</span>
                                                </div>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            })}
                        </SidebarMenu>
                    </SidebarContent>
                </Sidebar>

                <SidebarInset className="flex-1">
                    {/* Header */}
                    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                        <div className="flex items-center justify-between px-4 py-4">
                            <div className="flex items-center gap-4">
                                <SidebarTrigger />
                                <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                                    {navigationItems.find((item) => item.url === pathname)?.title || "Dashboard"}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-3">
                                <Button variant="outline" size="sm">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    December 2024
                                </Button>
                                <Button size="sm">
                                    <FileText className="w-4 h-4 mr-2" />
                                    Export Report
                                </Button>
                            </div>
                        </div>
                    </header>

                    {/* Main Content */}
                    <main className="flex-1">{children}</main>
                </SidebarInset>
            </div>
        </SidebarProvider>
    )
}
