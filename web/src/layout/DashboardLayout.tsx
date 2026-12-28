import { NavUser } from "@/components/NavUser";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarContent, SidebarFooter, SidebarHeader, SidebarProvider, Sidebar, SidebarTrigger, SidebarMenuItem, SidebarGroup, SidebarMenuButton, SidebarMenu, SidebarGroupContent, SidebarGroupLabel } from "@/components/ui/sidebar";
import logo from "@/assets/cascaio-logo-white.svg"
import { Link, Outlet, useLocation } from "react-router-dom";
import { useUser } from "@/hooks/useUser";
import { ChartNoAxesCombined, ChevronRight, CircleDollarSign, HandCoins, Receipt, Sheet, SquarePlus, Store, WalletMinimal } from "lucide-react";
import LoadingPage from "@/components/LoadingPage";
import { Toaster } from "@/components/ui/toast";

function DashboardLayout() {
    const { data: user, isPending } = useUser();

    const { pathname } = useLocation();

    if (isPending || !user) return (
        <div className="p-10">
            <LoadingPage />
        </div>
    );

    return (
        <SidebarProvider className="flex w-full">
            <Sidebar variant="floating">
                <SidebarHeader>
                    <SidebarMenuItem className="flex flex-row gap-4 items-center p-2">
                        <img src={logo} className="size-8 shrink-0" />
                        <span className="text-md font-medium">Cascaio</span>
                    </SidebarMenuItem>
                </SidebarHeader>

                <SidebarContent className="gap-0">
                    <SidebarGroupLabel className="px-4 mt-4">Navegação</SidebarGroupLabel>
                    <SidebarGroup>
                        <SidebarGroupContent>
                            <SidebarMenu className="flex flex-col flex-nowrap">
                                <SidebarMenuItem>
                                    <Link to="/">
                                        <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                            <CircleDollarSign className="size-5!" />
                                            <span className="flex-1">Resumo</span>
                                            <ChevronRight />
                                        </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <Link to="/graficos" >
                                        <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                            <ChartNoAxesCombined className="size-5!" />
                                            <span className="flex-1">Gráficos</span>
                                            <ChevronRight />
                                        </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <Link to="/gastos" >
                                        <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                            <Sheet className="size-5!" />
                                            <span className="flex-1">Gastos</span>
                                            <ChevronRight />
                                        </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <Link to="/ganhos">
                                        <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                            <WalletMinimal className="size-5!" />
                                            <span className="flex-1">Ganhos</span>
                                            <ChevronRight />
                                        </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <Link to="/estabelecimentos">
                                    <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                        <Store className="size-5!" />
                                        <span className="flex-1">Estabelecimentos</span>
                                        <ChevronRight />
                                    </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>

                    <SidebarGroupLabel className="px-4 mt-4">Atalhos</SidebarGroupLabel>
                    <SidebarGroup>
                        <SidebarGroupContent>
                            <SidebarMenu className="flex flex-col flex-nowrap">
                                <SidebarMenuItem>
                                    <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                        <Receipt className="size-5!" />
                                        <span className="flex-1">Incluir Gasto</span>
                                        <SquarePlus />
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton className="flex flex-row items-center w-full gap-3">
                                        <HandCoins className="size-5!" />
                                        <span className="flex-1">Incluir Ganho</span>
                                        <SquarePlus />
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <NavUser user={user} />
                </SidebarFooter>
            </Sidebar>

            <div className="flex flex-col flex-nowrap gap-4 w-full">
                <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:self-center data-[orientation=vertical]:h-4" />
                        <Breadcrumb>
                            <BreadcrumbList className="capitalize">
                                <BreadcrumbItem>
                                    <BreadcrumbLink render={<Link to="/">Dashboard</Link>} />
                                </BreadcrumbItem>

                                {pathname.length > 1 && <BreadcrumbSeparator />}

                                <BreadcrumbItem>
                                    <BreadcrumbPage>{pathname.replace("/", "")}</BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <section className="px-4">
                    <Outlet />
                </section>
            </div>
            <Toaster />
        </SidebarProvider >
    )
}

export default DashboardLayout