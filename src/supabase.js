import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dttkhybhlozxodpgewrm.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0dGtoeWJobG96eG9kcGdld3JtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0OTk4MjYsImV4cCI6MjExMDA3NTgyNn0.MCutMuojuWah2ftfMYZbYRVTKmLsN4unQFMtu0xeQxA"

export const supabase = createClient(supabaseUrl, supabaseKey)