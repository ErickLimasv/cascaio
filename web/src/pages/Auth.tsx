import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignIn from "@/components/auth/SignIn";
import SignUp from "@/components/auth/SignUp";
import logo from "@/assets/cascaio-logo.svg";
import { Nfc } from "lucide-react";
import { useState } from "react";

function Auth() {
    const [tab, setTab] = useState("login");
    return (
        <main className="grid min-h-svh place-items-center bg-[#111621] bg-[radial-gradient(ellipse_at_12%_18%,#193454,transparent_65%)] p-4.5 min-[850px]:p-8">
            <section className="w-full max-w-[460px] overflow-hidden rounded-[28px] border border-white/7 bg-[#1e2332] shadow-[0_28px_100px_#060b0b66] min-[850px]:grid min-[850px]:min-h-[650px] min-[850px]:max-w-[1040px] min-[850px]:grid-cols-[1fr_1.08fr] motion-safe:animate-fade-slide-in">
                <div className="relative isolate hidden flex-col justify-between overflow-hidden bg-[#151e34] bg-[radial-gradient(ellipse_at_80%_48%,#195a93,transparent_64%)] p-11 min-[850px]:flex before:absolute before:-inset-x-[80%] before:-inset-y-[70%] before:-z-10 before:-rotate-32 before:bg-[repeating-radial-gradient(ellipse_53%_22%_at_25%_50%,transparent_0_12px,#83c7ff25_13px,transparent_14px)]">
                    <div className="flex items-center gap-2.5 text-2xl font-[750] tracking-[-1px] [&_img]:w-[39px]"><img src={logo} alt="" />Cascaio</div>
                    <div className="relative mx-auto my-12 aspect-[1.6] w-[78%] -rotate-12 [&>div]:absolute [&>div]:inset-0 [&>div]:border [&>div]:border-white/22 [&>div]:shadow-[0_24px_38px_#02161670] [&>div]:[border-radius:7%/11%]" aria-hidden="true">
                        <div className="translate-x-[5%] -translate-y-[15%] rotate-[23deg] bg-[linear-gradient(115deg,#6dbaff,#225cb4_74%)] after:absolute after:inset-x-0 after:top-[16%] after:bottom-[62%] after:bg-[#0e1717]" />
                        <div className="flex flex-col items-start justify-between bg-[repeating-radial-gradient(ellipse_90%_150%_at_118%_105%,transparent_0_6px,#07553933_7px,transparent_8px),linear-gradient(120deg,#a0f7ce,#3fdaa2_52%,#0fa779)] p-[7%] text-[#064534]">
                            <div className="flex w-full items-center gap-1.5 text-lg font-[750] tracking-tight"><img className="w-7.5 brightness-37" src={logo} alt="" />Cascaio<Nfc className="ml-auto" /></div>
                            <i className="aspect-[1.3] w-[15%] rounded-[18%] bg-[linear-gradient(100deg,#ddc599,#fff1c3,#caa974)] inset-ring inset-ring-black/20" />
                            <span className="text-[clamp(10px,1.2vw,16px)] font-[650] tracking-[.09em]">••••&emsp;••••&emsp;••••&emsp;{new Date().getFullYear()}</span>
                        </div>
                    </div>
                    <h2 className="text-[clamp(32px,3.1vw,47px)] leading-[1.1] font-[630] tracking-tighter">Suas finanças,<br /><em className="text-[#62e0b5] not-italic">em um só lugar.</em></h2>
                </div>
                <div className="m-auto w-[85%] max-w-[370px] self-center py-8 min-[850px]:w-[78%] min-[850px]:py-11 [&_[data-slot=input]]:h-11.5 [&_[data-slot=input-group]]:h-11.5">
                    <div className="mb-8.5 min-[850px]:hidden flex items-center gap-2.5 text-2xl font-[750] tracking-[-1px] [&_img]:w-[39px]"><img src={logo} alt="" />Cascaio</div>
                    <h1 className="mb-7 text-[26px] leading-tight font-[660] tracking-tight min-[850px]:text-[32px]">{tab === "login" ? "Boas-vindas" : "Crie sua conta"}</h1>
                    <Tabs value={tab} onValueChange={setTab}>
                        <TabsList className="mb-5 h-11.5 w-full rounded-xl bg-[#141826] p-1">
                            <TabsTrigger className="rounded-[9px] border-0 text-[#a4b5b1] data-active:bg-[#224778] data-active:text-[#d9edff] dark:data-active:bg-[#224778] dark:data-active:text-[#d9edff]" value="login">Login</TabsTrigger>
                            <TabsTrigger className="rounded-[9px] border-0 text-[#a4b5b1] data-active:bg-[#224778] data-active:text-[#d9edff] dark:data-active:bg-[#224778] dark:data-active:text-[#d9edff]" value="cadastro">Cadastrar-se</TabsTrigger>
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
