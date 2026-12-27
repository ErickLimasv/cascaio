import { NavUser } from "@/components/NavUser";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarContent, SidebarFooter, SidebarHeader, SidebarProvider, Sidebar, SidebarTrigger, SidebarMenuItem, SidebarGroup } from "@/components/ui/sidebar";
import { useUser } from "@/hooks/UseUser";
import logo from "@/assets/cascaio-logo.svg"


function Dashboard() {
    const { data: user, isPending } = useUser();

    if (isPending || !user) return <p>Carregando...</p>;

    return (
        <>
            <SidebarProvider>
                <Sidebar>
                    <SidebarHeader>
                        <SidebarMenuItem className="flex flex-row gap-4 items-center p-2">
                            <img src={logo} className="size-10 shrink-0" />
                            <span className="text-lg font-medium">Cascaio</span>
                        </SidebarMenuItem>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                        </SidebarGroup>
                    </SidebarContent>
                    <SidebarFooter>
                        <NavUser user={user} />
                    </SidebarFooter>
                </Sidebar>

                <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:self-center data-[orientation=vertical]:h-4" />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem>
                                    <BreadcrumbPage>Dashboard</BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
            </SidebarProvider >
        </>
    )
}

export default Dashboard