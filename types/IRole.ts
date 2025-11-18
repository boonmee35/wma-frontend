import { IPermission } from "./IPermission";
import { IUser } from "./IUser";

export interface IRole {
    id: number;
    name: string;
    description: string | null;
    is_status: boolean;
    users: IUser[];
    permissions: IPermission[];
}