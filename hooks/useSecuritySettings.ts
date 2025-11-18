// hooks/useSecuritySettings.ts
import { useReducer, useEffect } from 'react';

type SecuritySettings = {
    id: number;
    max_login_attempts: number;
    session_timeout_minutes: number;
    min_password_length: number;
    require_uppercase: boolean;
    require_lowercase: boolean;
    require_number: boolean;
    require_special_char: boolean;
    created_at: string;
    updated_at: string;
};


type State = {
    data: SecuritySettings | null;
    loading: boolean;
    error: string | null;
};

type Action =
    | { type: 'FETCH_START' }
    | { type: 'FETCH_SUCCESS'; payload: SecuritySettings }
    | { type: 'FETCH_ERROR'; payload: string };

const initialState: State = {
    data: null,
    loading: false,
    error: null,
};

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'FETCH_START':
            return { ...state, loading: true, error: null };
        case 'FETCH_SUCCESS':
            return { ...state, loading: false, data: action.payload };
        case 'FETCH_ERROR':
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
}

export function useSecuritySettings() {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        async function fetchSettings() {
            dispatch({ type: 'FETCH_START' });
            try {
                const res = await fetch('/api', {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        method: "GET",
                        base_url: `/api/users/security-settings`,
                    }),
                    cache: 'no-store', // ป้องกัน cache
                });

                if (!res.ok) throw new Error('Failed to fetch security settings');

                const json = await res.json();
                dispatch({ type: 'FETCH_SUCCESS', payload: json.data });
            } catch (err: any) {
                dispatch({ type: 'FETCH_ERROR', payload: err.message || 'Unknown error' });
            }
        }

        fetchSettings();
    }, []);

    return state; 
}
