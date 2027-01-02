import { NavLink, Link, Outlet, useLocation, useOutletContext } from "react-router-dom";
import { ChartNoAxesCombined, ChevronRight, ShoppingBag, HandCoins, Store, Plus, PanelLeft, Wallet, ReceiptText, MessageSquareHeart, ExternalLink } from "lucide-react";
import { Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarProvider } from "@/components/ui/sidebar";
import { useSidebar } from "@/hooks/useSidebar";
import { NavUser } from "@/components/NavUser";
import { Toaster } from "@/components/ui/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { User } from "@/services/auth";
import logo from "@/assets/cascaio-logo.svg";
import ChartsSkeleton from "@/components/loading/ChartsSkeleton";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import { Suspense } from "react";

const linkStyle = "my-1.5 flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-[550] text-[#c0c6dd] capitalize transition-colors hover:bg-muted hover:text-white aria-[current=page]:bg-[#20477b] aria-[current=page]:text-[#dcefff]";

const pages = [
    { path: "/graficos", label: "Gráficos", icon: ChartNoAxesCombined },
    { path: "/gastos", label: "Gastos", icon: ReceiptText },
    { path: "/ganhos", label: "Ganhos", icon: Wallet },
    { path: "/estabelecimentos", label: "Estabelecimentos", icon: Store },
];

function Navigation({ user }: { user: { name: string; email: string } }) {
    const { setOpenMobile } = useSidebar();
    return (
        <Sidebar>
            <SidebarHeader className="sticky top-0 z-10 shrink-0 bg-sidebar px-[30px] py-6">
                <Link to="/graficos" className="flex items-center gap-2.5 text-2xl font-[750] tracking-[-1px] [&_img]:w-[39px]" onClick={() => setOpenMobile(false)}>
                    <img src={logo} alt="" /> Cascaio
                </Link>
            </SidebarHeader>
            <SidebarContent className="px-4.5 pb-6">
                <nav className="[&_svg]:size-[19px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8]" aria-label="Navegação principal" onClick={() => setOpenMobile(false)}>
                    <h2 className="mx-3.5 mt-7 mb-3.5 text-[11px] font-[650] tracking-[1.7px] text-[#99a5c1] uppercase">Menu</h2>
                    {pages.map(({ path, label, icon: Icon }) => (
                        <NavLink className={linkStyle} key={path} to={path}><Icon />{label}<ChevronRight aria-hidden="true" className="ml-auto size-4! shrink-0 opacity-60" /></NavLink>
                    ))}
                    <h2 className="mx-3.5 mt-8.5 mb-3.5 border-t pt-7 text-[11px] font-[650] tracking-[1.7px] text-[#99a5c1] uppercase">Atalhos</h2>
                    <Link to="/gastos/adicionar" className={linkStyle}><ShoppingBag className="text-table-negative" />Incluir gasto<Plus className="ml-auto w-4! opacity-60" /></Link>
                    <Link to="/ganhos/adicionar" className={linkStyle}><HandCoins className="text-table-positive" />Incluir ganho<Plus className="ml-auto w-4! opacity-60" /></Link>
                </nav>
                <div className="mt-auto">
                    <a
                        href="https://docs.google.com/forms/d/e/1FAIpQLSdGaNaeihHRjoWQzX9-nRqH1_Tdbng2I_PCzsxNhClyperpzg/viewform?usp=publish-editor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkStyle}
                        onClick={() => setOpenMobile(false)}
                    >
                        <MessageSquareHeart aria-hidden="true" className="size-[19px] text-primary" />
                        Dar Feedback
                        <span className="sr-only"> (Google Forms, abre em nova aba)</span>
                        <ExternalLink aria-hidden="true" className="ml-auto size-4 opacity-60" />
                    </a>
                </div>
            </SidebarContent>
            <SidebarFooter className="border-t p-4">
                <NavUser user={user} />
            </SidebarFooter>
        </Sidebar>
    );
}

function Header({ title }: { title?: string }) {
    const { toggleSidebar } = useSidebar();
    return (
        <header className="sticky top-0 z-20 flex h-[72px] items-center gap-3.5 border-b bg-background px-[clamp(18px,3.5vw,64px)] text-sm text-muted-foreground">
            <Tooltip>
                <TooltipTrigger render={<button type="button" className="hover:text-primary" onClick={toggleSidebar} aria-label="Alternar menu" aria-keyshortcuts="Control+b" />}>
                    <PanelLeft size={19} />
                </TooltipTrigger>
                <TooltipContent side="bottom">Alternar menu · CTRL + B</TooltipContent>
            </Tooltip>
            <span className="hidden sm:inline">Dashboard</span>
            <span className="hidden opacity-40 sm:inline">/</span>
            <strong className="font-[550] text-foreground">{title}</strong>
        </header>
    );
}

function DashboardLayout() {
    const user = useOutletContext<User>();
    const { pathname } = useLocation();
    const page = pages.find(({ path }) => pathname === path || pathname.startsWith(path + "/"));


    return (
        <SidebarProvider>
            <Navigation user={user} />
            <main className="min-w-0 flex-1">
                <Header title={page?.label} />
                <section key={page?.path} className="mx-auto max-w-[1510px] px-[clamp(18px,3.5vw,64px)] pt-6 pb-15 sm:pt-9 motion-safe:animate-fade-slide-in">
                    <Suspense fallback={
                        !page || page.path === "/graficos"
                            ? <ChartsSkeleton />
                            : <LedgerSkeleton title={page.label} />
                    }>
                        <Outlet />
                    </Suspense>
                </section>
            </main>
            <Toaster />
        </SidebarProvider>
    );
}

export default DashboardLayout;
