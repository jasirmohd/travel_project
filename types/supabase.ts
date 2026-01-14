export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            flight_fares: {
                Row: {
                    id: string
                    origin: string
                    destination: string
                    airline: string
                    travel_date: string
                    price: number
                    currency: string
                    status: 'active' | 'expired' | 'hot_deal'
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    origin: string
                    destination: string
                    airline: string
                    travel_date: string
                    price: number
                    currency?: string
                    status?: 'active' | 'expired' | 'hot_deal'
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    origin?: string
                    destination?: string
                    airline?: string
                    travel_date?: string
                    price?: number
                    currency?: string
                    status?: 'active' | 'expired' | 'hot_deal'
                    created_at?: string
                    updated_at?: string
                }
            }
            leads: {
                Row: {
                    id: string
                    name: string | null
                    phone: string | null
                    route: string | null
                    fare_id: string | null
                    status: 'new' | 'contacted' | 'closed'
                    created_at: string
                }
                Insert: {
                    id?: string
                    name?: string | null
                    phone?: string | null
                    route?: string | null
                    fare_id?: string | null
                    status?: 'new' | 'contacted' | 'closed'
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string | null
                    phone?: string | null
                    route?: string | null
                    fare_id?: string | null
                    status?: 'new' | 'contacted' | 'closed'
                    created_at?: string
                }
            }
            profiles: {
                Row: {
                    id: string
                    role: 'admin' | 'agent'
                    created_at: string
                }
                Insert: {
                    id: string
                    role?: 'admin' | 'agent'
                    created_at?: string
                }
                Update: {
                    id?: string
                    role?: 'admin' | 'agent'
                    created_at?: string
                }
            }
        }
    }
}
