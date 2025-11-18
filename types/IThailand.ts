export interface IRegion {
    id: number;
    name: string;
    // provices: IProvince[];
    created_at: string;
    updated_at: string;
}

export interface IProvince {
    id: number;
    region: IRegion;
    code: string;
    name_th: string;
    // districts: IDistrict[];
    created_at: string;
    updated_at: string;
}

export interface IDistrict {
    id: number;
    province: IProvince;
    code: string;
    name_th: string;
    // subdistricts: ISubDistrict[];
    created_at: string;
    updated_at: string;
}

export interface ISubDistrict {
    id: number;
    district: IDistrict;
    code: string;
    name_th: string;
    latitude?: string;
    longitude?: string;
    zip_code?: string;
    created_at: string;
    updated_at: string;
}

export interface ThailandData {
    id: number;
    name_th: string;
    code: string;
    latitude: string | null;
    longitude: string | null;
    zip_code: string;
    district: {
        id: number;
        code: string;
        name_th: string;
        province: {
            id: number;
            code: string;
            name_th: string;
        };
    };
};

export type AddressObject = {
    id: number;
    name_th: string;
};