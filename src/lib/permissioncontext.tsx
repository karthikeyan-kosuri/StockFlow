import { createContext, useContext, useEffect, useState } from "react";
import { getUserperms } from "./fetchperms";

const PermissionContext = createContext<any>(null);

export function PermissionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [perms, setperms] = useState<any>(null);
  useEffect(() => {
    async function loadperms() {
      const data = await getUserperms();
      setperms(data);
    }
    loadperms();
  }, []);
  return (
    <PermissionContext.Provider value={perms}>
      {children}
    </PermissionContext.Provider>
  );
}
export function usePermissions() {
  return useContext(PermissionContext);
}
