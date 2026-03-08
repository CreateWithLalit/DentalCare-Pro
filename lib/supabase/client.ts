import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!url || !url.startsWith('http') || !key) {
        console.warn('Invalid or missing Supabase configuration.')
        return null as any // Return any to avoid complex type issues for a safety guard
    }

    return createBrowserClient(url, key)
}
