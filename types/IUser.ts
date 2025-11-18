import { IRole } from "./IRole";

export interface IUser {
    id: string;
    card_id: string | null;
    group: IUserGroup;
    group_id: number;
    employee_number: string | null;
    user_name: string | null;
    password?: string | null;
    profile_image: string | null;
    repass: boolean;
    otp_code: string | null;
    otp_ref: string | null;
    otp_expired_at: Date | null;
    is_otp_verified: boolean;
    prefix: string;
    first_name: string | null;
    last_name: string | null;
    position: string | null;
    email: string | null;
    phone: string;
    is_active: boolean;
    role: IRole;
    role_id: number;
    created_at: Date;
    updated_at: Date;
}

export interface IUserGroup {
    id: number;
    name: string | null;
    description: string | null;
    is_status: boolean | null;
    users: IUser[];
    created_at: Date;
    updated_at: Date;
}