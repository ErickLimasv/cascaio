import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SignIn from "../../components/auth/SignIn"
import SignUp from "../../components/auth/SignUp"
import { Card, CardHeader } from "@/components/ui/card"
import logo from "@/assets/cascaio-logo.svg"
import { Marker, MarkerContent } from "@/components/ui/marker"

function Auth() {
    return (
        <div className="flex my-20 justify-center p-3">
            <Card className="w-full max-w-sm px-4">
                <CardHeader className="flex flex-row gap-4 items-center justify-center">
                    <img src={logo} className="size-10 shrink-0" />
                    <span className="text-lg font-medium">Cascaio</span>
                </CardHeader>

                <Marker variant="separator">
                    <MarkerContent className="capitalize">Faça Login para continuar</MarkerContent>
                </Marker>

                <Tabs defaultValue="login">
                    <TabsList className="w-full justify-between">
                        <TabsTrigger value="login">Login</TabsTrigger>
                        <TabsTrigger value="cadastro">Cadastrar-se</TabsTrigger>
                    </TabsList>
                    <div className="p-1 mt-4 mb-3">
                        <TabsContent value="login">
                            <SignIn />
                        </TabsContent>
                        <TabsContent value="cadastro">
                            <SignUp />
                        </TabsContent>
                    </div>
                </Tabs>
            </Card>
        </div>
    )
}

export default Auth