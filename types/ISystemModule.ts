import { IPermission } from "./IPermission";

export interface ISystemModule {
    id: number;
    name: string;
    path: string | null;
    icon: string | null;
    parent_id: number | null;
    menu_type: string | null;
    is_active: boolean;
    permissions: IPermission[];
}