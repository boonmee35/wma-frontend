import { IRole } from "./IRole";
import { ISystemModule } from "./ISystemModule";

export interface SubItem {
    id: number
    name: string;
    path?: string;
}

export interface MenuItem {
    id: number
    name: string;
    path?: string;
    subItems?: SubItem[];
}

export interface PermissionState {
    [key: string]: boolean;
}

export type PermissionAction = 'access' | 'create' | 'update' | 'delete' | 'approve';

export interface PermissionItem {
    menu_id: number;
    right: Record<PermissionAction, boolean>;
}

export interface IPermission {
    id: number;
    can_access: boolean;
    can_create: boolean;
    can_update: boolean;
    can_delete: boolean;
    can_approve: boolean;
    is_active: boolean;
    role: IRole;
    role_id: number; // Inferred from @JoinColumn
    module: ISystemModule;
    module_id: number; // Inferred from @JoinColumn
}