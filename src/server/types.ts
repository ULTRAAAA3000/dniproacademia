export interface Env {
  DB: D1Database;
  FILES: R2Bucket;
  ADMIN_PASSWORD: string;
  ADMIN_EMAIL: string;
  MAIL_FROM: string;
  CF_ACCOUNT_ID: string;
  CF_EMAIL_TOKEN: string;
  MAIL_DEBUG?: string;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  recovery: string;
  role: string;
  class_id: number | null;
  subject: string | null;
  reg_ip: string;
  email_verified: number;
  email_verify_token: string | null;
  created_at: string;
}

export interface ClassRow {
  id: number;
  name: string;
}

export interface SubjectRow {
  id: number;
  class_id: number;
  name: string;
}

export interface ScheduleRow {
  id: number;
  class_id: number;
  day: number;
  period: number;
  subject: string;
  group_name: string;
  week_type: string;
}

export interface HomeworkRow {
  id: number;
  class_id: number;
  teacher_id: number;
  subject: string;
  topic: string;
  description: string | null;
  deadline: string;
  created_at: string;
  teacher_name?: string;
}

export interface GradeRow {
  id: number;
  student_id: number;
  teacher_id: number;
  class_id: number;
  subject: string;
  grade: number;
  description: string | null;
  created_at: string;
  teacher_name?: string;
}

export interface FinalGradeRow {
  id: number;
  student_id: number;
  class_id: number;
  subject: string;
  grade: number;
  semester: number;
}

export interface MaterialRow {
  id: number;
  teacher_id: number;
  class_id: number;
  subject: string;
  title: string;
  filename: string;
  filepath: string;
  created_at: string;
  teacher_name?: string;
}

export interface StudentGrades {
  id: number;
  first_name: string;
  last_name: string;
  avg_grade: number | null;
  all_grades: string;
}

export interface Session {
  kind: string;
  user: User | null;
}

export interface AuditActor {
  id: number;
  name: string;
  role: string;
}

export interface Ctx {
  request: Request;
  env: Env;
  waitUntil: (p: Promise<unknown>) => void;
}
