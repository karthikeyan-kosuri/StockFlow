
import RolesSection from "@/components/roles";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UsersSection from "@/components/users";
import { TabsContent } from "@radix-ui/react-tabs";

export default function UsersAndRoles(){
    return(
        <div className="flex flex-col max-w-full w-full">
            <Tabs defaultValue="users" className="p-3">
              <TabsList className=" gap-2">
                <TabsTrigger value="users" className="px-5 py-2">Users</TabsTrigger>
                <TabsTrigger value="roles" className="px-5 py-2">Roles</TabsTrigger>
              </TabsList>
              <TabsContent value="users">
                <UsersSection/>
              </TabsContent>
              <TabsContent value="roles">
                <RolesSection/>
              </TabsContent>
            </Tabs>
        </div>
    )
}