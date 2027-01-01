import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { ChartNoAxesCombined, ShoppingBag, HandCoins, Store, Plus, PanelLeft, Wallet, ReceiptText } from "lucide-react";
import { Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { NavUser } from "@/components/NavUser";
import { Toaster } from "@/components/ui/toast";
import { useUser } from "@/hooks/useUser";
import logo from "@/assets/cascaio-logo.svg";
import LoadingScreen from "@/components/loading/LoadingScreen";

const linkStyle = "my-1.5 flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-[550] text-[#c0c6dd] capitalize transition-colors hover:bg-muted hover:text-white aria-[current=page]:bg-[#20477b] aria-[current=page]:text-[#dcefff]";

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
                <nav className="[&_svg]:size-[19px] [&_svg]:stroke-[1.8]" aria-label="Navegação principal" onClick={() => setOpenMobile(false)}>
                    <h2 className="mx-3.5 mt-7 mb-3.5 text-[11px] font-[650] tracking-[1.7px] text-[#99a5c1] uppercase">Menu</h2>
                    {pages.map(({ path, label, icon: Icon }) => (
                        <NavLink className={linkStyle} key={path} to={path}><Icon />{label}</NavLink>
                    ))}
                    <h2 className="mx-3.5 mt-8.5 mb-3.5 border-t pt-7 text-[11px] font-[650] tracking-[1.7px] text-[#99a5c1] uppercase">Atalhos</h2>
                    <Link to="/gastos/adicionar" className={linkStyle}><ShoppingBag className="text-[#ff8195]" />Incluir gasto<Plus className="ml-auto w-4! opacity-60" /></Link>
                    <Link to="/ganhos/adicionar" className={linkStyle}><HandCoins className="text-[#4fe0ae]" />Incluir ganho<Plus className="ml-auto w-4! opacity-60" /></Link>
                </nav>
            </SidebarContent>
            <SidebarFooter className="border-t p-4">
                <NavUser user={user} />
            </SidebarFooter>
        </Sidebar>
    );
}

function Header() {
    const { toggleSidebar } = useSidebar();
    const { pathname } = useLocation();
    const page = pages.find(({ path }) => pathname === path || pathname.startsWith(path + "/"));
    return (
        <header className="flex h-[66px] items-center gap-3.5 border-b px-[clamp(18px,3.5vw,64px)] text-sm text-muted-foreground sm:h-21">
            <button className="hover:text-primary" onClick={toggleSidebar} aria-label="Alternar menu"><PanelLeft size={19} /></button>
            <span className="hidden sm:inline">Dashboard</span>
            <span className="hidden opacity-40 sm:inline">/</span>
            <strong className="font-[550] text-foreground">{page?.label}</strong>
        </header>
    );
}

function DashboardLayout() {
    const { data: user, isPending } = useUser();
    const { pathname } = useLocation();
    const page = pathname.split("/")[1];
    if (isPending || !user) return <LoadingScreen />;

    return (
        <SidebarProvider>
            <Navigation user={user} />
            <main className="min-w-0 flex-1">
                <Header />
                <section key={page} className="mx-auto max-w-[1510px] px-[clamp(18px,3.5vw,64px)] pt-6 pb-15 sm:pt-9 motion-safe:animate-fade-slide-in"><Outlet /></section>
            </main>
            <Toaster />
        </SidebarProvider>
    );
}

export default DashboardLayout;
