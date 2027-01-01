import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignIn from "@/components/auth/SignIn";
import SignUp from "@/components/auth/SignUp";
import logo from "@/assets/cascaio-logo.svg";
import { Nfc } from "lucide-react";
import { useState } from "react";

function Auth() {
    const [tab, setTab] = useState("login");
    return (
        <main className="auth">
            <section className="auth-panel motion-safe:animate-fade-slide-in">
                <div className="auth-art">
                    <div className="brand"><img src={logo} alt="" />Cascaio</div>
                    <div className="cards-art" aria-hidden="true">
                        <div className="bank-card back-card" />
                        <div className="bank-card front-card">
                            <div><img src={logo} alt="" />Cascaio<Nfc /></div>
                            <i />
                            <span>••••　••••　••••　{new Date().getFullYear()}</span>
                        </div>
                    </div>
                    <h2>Suas finanças,<br /><em>em um só lugar.</em></h2>
                </div>
                <div className="auth-form">
                    <div className="brand"><img src={logo} alt="" />Cascaio</div>
                    <h1>{tab === "login" ? "Boas-vindas" : "Crie sua conta"}</h1>
                    <Tabs value={tab} onValueChange={setTab}>
                        <TabsList className="w-full">
                            <TabsTrigger value="login">Login</TabsTrigger>
                            <TabsTrigger value="cadastro">Cadastrar-se</TabsTrigger>
                        </TabsList>
                        <TabsContent value="login" className="motion-safe:data-active:animate-fade-slide-in"><SignIn /></TabsContent>
                        <TabsContent value="cadastro" className="motion-safe:data-active:animate-fade-slide-in"><SignUp /></TabsContent>
                    </Tabs>
                </div>
            </section>
        </main>
    );
}

export default Auth;
