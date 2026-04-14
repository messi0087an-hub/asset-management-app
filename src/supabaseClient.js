import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fmyerzmxmtvcpfnvubfs.supabase.co'
const supabaseKey = 'sb_publishable_bWLAAvaoTTn5yVrGiKIKHg_fYuC2caL'

export const supabase = createClient(supabaseUrl, supabaseKey)