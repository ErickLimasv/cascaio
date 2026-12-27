import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SignIn from "../../components/SignIn"
import SignUp from "../../components/SignUp"

function Auth() {
    return (
        <div className="flex mt-20 justify-center">
            <div className="w-full max-w-sm">
                <Tabs defaultValue="login">
                    <TabsList className="w-full justify-between" variant="line">
                        <TabsTrigger value="login">Login</TabsTrigger>
                        <TabsTrigger value="cadastro">Cadastro</TabsTrigger>
                    </TabsList>
                    <div className="p-[3px] my-6 ">
                        <TabsContent value="login">
                            <SignIn />
                        </TabsContent>
                        <TabsContent value="cadastro">
                            <SignUp />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    )
}

export default Auth