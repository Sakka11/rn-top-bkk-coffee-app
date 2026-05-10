// ไฟล์ที่ใช้เชื่อมต่อไปยัง Supabase และจัดการกับการเรียก API
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://straqomdhurttlkaafnx.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0cmFxb21kaHVydHRsa2FhZm54Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzOTQyNDcsImV4cCI6MjA5Mzk3MDI0N30.uPJOE6NsJ6rEPw1nwoASZY7XH0tt91I23WqWyKnhJis";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
