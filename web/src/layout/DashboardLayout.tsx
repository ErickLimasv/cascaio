import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { ChartNoAxesCombined, ShoppingBag, HandCoins, Store, Plus, PanelLeft, Wallet, ReceiptText } from "lucide-react";
import { Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { NavUser } from "@/components/NavUser";
import { Toaster } from "@/components/ui/toast";
import { useUser } from "@/hooks/useUser";
import logo from "@/assets/cascaio-logo.svg";
import LoadingScreen from "@/components/loading/LoadingScreen";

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
                <Link to="/graficos" className="brand" onClick={() => setOpenMobile(false)}>
                    <img src={logo} alt="" /> Cascaio
                </Link>
            </SidebarHeader>
            <SidebarContent className="navigation">
                <nav aria-label="Navegação principal" onClick={() => setOpenMobile(false)}>
                    <h2>Menu</h2>
                    {pages.map(({ path, label, icon: Icon }) => (
                        <NavLink key={path} to={path}><Icon />{label}</NavLink>
                    ))}
                    <h2>Atalhos</h2>
                    <Link to="/gastos/adicionar" className="capitalize"><ShoppingBag className="outflow" />Incluir gasto<Plus /></Link>
                    <Link to="/ganhos/adicionar" className="capitalize"><HandCoins className="inflow" />Incluir ganho<Plus /></Link>
                </nav>
            </SidebarContent>
            <SidebarFooter className="account-footer">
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
        <header className="workspace-header">
            <button onClick={toggleSidebar} aria-label="Alternar menu"><PanelLeft size={19} /></button>
            <span className="hidden sm:inline">Dashboard</span>
            <span className="hidden opacity-40 sm:inline">/</span>
            <strong>{page?.label}</strong>
        </header>
    );
}

function DashboardLayout() {
    const { data: user, isPending } = useUser();
    const { pathname } = useLocation();
    const page = pathname.split("/")[1];
    if (isPending || !user) return <LoadingScreen />;

    return (
        <SidebarProvider className="workspace">
            <Navigation user={user} />
            <main className="min-w-0 flex-1">
                <Header />
                <section key={page} className="workspace-content motion-safe:animate-fade-slide-in"><Outlet /></section>
            </main>
            <Toaster />
        </SidebarProvider>
    );
}

export default DashboardLayout;
