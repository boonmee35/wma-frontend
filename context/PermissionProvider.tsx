"use client";

import { getAccessPage } from "@/hooks/getAccessPage";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { toast } from "react-toastify";

interface PermissionContextType {
  permission: any | null;
  loadingPermission: boolean;
  refreshPermission: () => Promise<void>;
}

const PermissionContext = createContext<PermissionContextType>({
  permission: null,
  loadingPermission: true,
  refreshPermission: async () => {},
});

export const PermissionProvider = ({ children }: { children: React.ReactNode }) => {
  const [permission, setPermission] = useState<any | null>(null);
  const [loadingPermission, setLoadingPermission] = useState(true);

  const refreshPermissionHandler = useCallback(async () => {
    setLoadingPermission(true);
    getAccessPage().then(setPermission).finally(() => setLoadingPermission(false));
  }, []);

  useEffect(() => {
    refreshPermissionHandler();
  }, [refreshPermissionHandler]);

  return (
    <PermissionContext.Provider value={{ permission, loadingPermission, refreshPermission: refreshPermissionHandler }}>
      {children}
    </PermissionContext.Provider>
  );
};

export const usePermission = () => useContext(PermissionContext);