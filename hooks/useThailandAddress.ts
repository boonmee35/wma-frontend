import { useState, useEffect, useRef, useMemo } from "react";
import { UseFormReturn } from "react-hook-form";
import { fetchMasterData } from "./fetchMasterData";
import { ThailandData } from "@/types/IThailand";

import _ from 'lodash';

interface UseThailandAddressProps {
    form: UseFormReturn<any> | any;
    provinceFieldName?: string;
    districtFieldName?: string;
    subDistrictFieldName?: string;
    postalCodeFieldName?: string;
}

export const useThailandAddress = ({
    form,
    provinceFieldName = "province",
    districtFieldName = "district",
    subDistrictFieldName = "sub_district",
    postalCodeFieldName = "postal_code",
}: UseThailandAddressProps) => {
    const { watch, setValue } = form;

    const [thailandData, setThailandData] = useState<ThailandData[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const watchedProvince = watch(provinceFieldName);
    const watchedDistrict = watch(districtFieldName);
    const watchedSubDistrict = watch(subDistrictFieldName);

    // Helper to ensure values are arrays for consistent handling, treating empty strings as empty arrays.
    const asArray = (value: any): string[] => {
        if (Array.isArray(value)) return value;
        if (value) return [value];
        return [];
    };

    useEffect(() => {
        fetchMasterData(`/api/thailand/search`, {
            setData: setThailandData,
            setLoading,
        });
    }, []);

    // --- Memoized Options for Selects ---
    const provinceOptions = useMemo(() => {
        if (loading || thailandData.length === 0) return [];
        const provinces = _.uniqBy(thailandData.map(item => item.district.province), 'id');
        return provinces.map(p => ({
            value: p.id.toString(),
            label: p.name_th,
        }));
    }, [thailandData, loading]);

    const districtOptions = useMemo(() => {
        const selectedProvinces = asArray(watchedProvince);
        // If no provinces are selected, show all unique districts
        if (selectedProvinces.length === 0) {
            const allDistricts = thailandData.map(item => item.district);
            const uniqueDistricts = _.uniqBy(allDistricts, 'id');
            return uniqueDistricts.map(d => ({
                value: d.id.toString(),
                label: d.name_th,
            }));
        }
        // If provinces are selected, filter districts accordingly
        const districts = thailandData
            .filter(item => selectedProvinces.includes(item.district.province.id.toString()))
            .map(item => item.district);

        const uniqueDistricts = _.uniqBy(districts, 'id');

        return uniqueDistricts.map(d => ({
            value: d.id.toString(),
            label: d.name_th,
        }));
    }, [thailandData, watchedProvince]);

    const subDistrictOptions = useMemo(() => {
        const selectedDistricts = asArray(watchedDistrict);
        // If no districts are selected, show all sub-districts
        if (selectedDistricts.length === 0) {
            return thailandData.map((item) => ({
                value: item.id.toString(),
                label: item.name_th,
            }));
        }

        // If districts are selected, filter sub-districts accordingly
        return thailandData
            .filter((item) => selectedDistricts.includes(item.district.id.toString()))
            .map((item) => ({
                value: item.id.toString(),
                label: item.name_th,
            }))
    }, [thailandData, watchedDistrict]);

    // --- Side Effects for Cascading Logic ---

    // Clear district/sub-district when province changes
    useEffect(() => {
        const currentProvinces = asArray(watchedProvince);
        const currentDistricts = asArray(watchedDistrict);

        if (currentDistricts.length > 0 && thailandData.length > 0) {
            const validDistricts = currentDistricts.filter((districtId: string) => {
                const districtData = thailandData.find(item => item.district.id.toString() === districtId);
                return districtData && currentProvinces.includes(districtData.district.province.id.toString());
            });

            if (validDistricts.length !== currentDistricts.length) {
                const newValue = Array.isArray(watchedDistrict) ? validDistricts : (validDistricts[0] || undefined);
                setValue(districtFieldName, newValue);
            }
        }
    }, [watchedProvince, watchedDistrict, thailandData, setValue, districtFieldName]);

    // Clear sub-district when district changes
    useEffect(() => {
        const currentDistricts = asArray(watchedDistrict);
        const currentSubDistricts = asArray(watchedSubDistrict);

        if (currentSubDistricts.length > 0 && thailandData.length > 0) {
            const validSubDistricts = currentSubDistricts.filter((subDistrictId: string) => {
                const subDistrictData = thailandData.find(item => item.id.toString() === subDistrictId);
                return subDistrictData && currentDistricts.includes(subDistrictData.district.id.toString());
            });

            if (validSubDistricts.length !== currentSubDistricts.length) {
                const newValue = Array.isArray(watchedSubDistrict) ? validSubDistricts : (validSubDistricts[0] || undefined);
                setValue(subDistrictFieldName, newValue);
            }
        }
    }, [watchedDistrict, watchedSubDistrict, thailandData, setValue, subDistrictFieldName]);

    // Auto-set postal code when sub-district changes
    useEffect(() => {
        const selectedSubDistrict = asArray(watchedSubDistrict);
        if (selectedSubDistrict.length > 0 && thailandData.length > 0) {
            // For simplicity, this implementation uses the zip code from the *first* selected sub-district
            // if multiple are selected. Adjust if different logic is needed.
            const subDistrictId = selectedSubDistrict[0];
            const subDistrictData = thailandData.find(item => item.id.toString() === subDistrictId);
            if (subDistrictData && subDistrictData.zip_code) {
                setValue(postalCodeFieldName, subDistrictData.zip_code);
            }
        }
    }, [watchedSubDistrict, thailandData, setValue, postalCodeFieldName]);


    // --- Auto-select parent when child is selected ---
    const prevDistrictRef = useRef<string[]>([]);
    useEffect(() => {
        const prevDistricts = prevDistrictRef.current;
        const currentDistricts = asArray(watchedDistrict);
        const addedDistrictIds = currentDistricts.filter((id: string) => !prevDistricts.includes(id));

        if (addedDistrictIds.length > 0 && thailandData.length > 0) {
            const isMulti = Array.isArray(watch(provinceFieldName));
            const currentProvinces = new Set(asArray(watch(provinceFieldName)));
            addedDistrictIds.forEach((districtId: string) => {
                const districtData = thailandData.find((item) => item.district.id.toString() === districtId);
                if (districtData) {
                    currentProvinces.add(districtData.district.province.id.toString());
                }
            });
            const newProvinces = Array.from(currentProvinces);
            setValue(provinceFieldName, isMulti ? newProvinces : newProvinces[newProvinces.length - 1]);
        }
        prevDistrictRef.current = currentDistricts;
    }, [watchedDistrict, thailandData, setValue, watch, provinceFieldName]);

    const prevSubDistrictRef = useRef<string[]>([]);
    useEffect(() => {
        const prevSubDistricts = prevSubDistrictRef.current;
        const currentSubDistricts = asArray(watchedSubDistrict);
        const addedSubDistrictIds = currentSubDistricts.filter((id: string) => !prevSubDistricts.includes(id));

        if (addedSubDistrictIds.length > 0 && thailandData.length > 0) {
            const isProvinceMulti = Array.isArray(watch(provinceFieldName));
            const isDistrictMulti = Array.isArray(watch(districtFieldName));

            const currentProvinces = new Set(asArray(watch(provinceFieldName)));
            const currentDistricts = new Set(asArray(watch(districtFieldName)));

            addedSubDistrictIds.forEach((subDistrictId: string) => {
                const subDistrictData = thailandData.find((item) => item.id.toString() === subDistrictId);
                if (subDistrictData) {
                    currentProvinces.add(subDistrictData.district.province.id.toString());
                    currentDistricts.add(subDistrictData.district.id.toString());
                }
            });

            const newProvinces = Array.from(currentProvinces);
            const newDistricts = Array.from(currentDistricts);

            setValue(provinceFieldName, isProvinceMulti ? newProvinces : newProvinces[newProvinces.length - 1]);
            setValue(districtFieldName, isDistrictMulti ? newDistricts : newDistricts[newDistricts.length - 1]);
        }
        prevSubDistrictRef.current = currentSubDistricts;
    }, [watchedSubDistrict, thailandData, setValue, watch, provinceFieldName, districtFieldName]);


    const allOptions = useMemo(() => {
        const optionsMap = new Map<string, string>();
        thailandData.forEach(item => {
            optionsMap.set(item.district.province.id.toString(), item.district.province.name_th);
            optionsMap.set(item.district.id.toString(), item.district.name_th);
            optionsMap.set(item.id.toString(), item.name_th);
        });
        return optionsMap;
    }, [thailandData]);

    return {
        loading,
        provinceOptions,
        districtOptions,
        subDistrictOptions,
        allOptions, // Export all options for mapping id to label on submit
        hasSelectedProvinces: asArray(watchedProvince).length > 0,
        hasSelectedDistricts: asArray(watchedDistrict).length > 0,
    };
};
