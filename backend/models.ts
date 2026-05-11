/**
 * Database Schema for Kendali Riset
 * Implementing Multi-tenancy & RBAC
 */

export interface Organization {
  id: string; // Workspace ID
  name: string;
  slug: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'ANGGOTA' | 'VALIDATOR' | 'KEUANGAN';
  organizationId: string;
}

export type TaskStatus = 
  | 'BELUM_DIKERJAKAN' 
  | 'SEDANG_DIKERJAKAN' 
  | 'MENUNGGU_VALIDASI' 
  | 'REVISI' 
  | 'VALID' 
  | 'SIAP_CAIR' 
  | 'SUDAH_CAIR';

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  projectId: string;
  deadline: Date;
  nominal: number;
  status: TaskStatus;
  evidenceUrl?: string; // S3/Supabase Link
  auditLog: AuditEntry[];
}

export interface AuditEntry {
  timestamp: Date;
  action: string;
  actorId: string;
  metadata: any;
}
