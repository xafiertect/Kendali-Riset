import { Task, TaskStatus } from './models';

/**
 * Service to handle business logic for Tasks
 * Following SOLID principles
 */
export class TaskService {
  /**
   * Transitions task status according to business workflow
   * [cite: 74-81]
   */
  static async updateStatus(task: Task, newStatus: TaskStatus, actorId: string): Promise<Task> {
    const validTransitions: Record<TaskStatus, TaskStatus[]> = {
      'BELUM_DIKERJAKAN': ['SEDANG_DIKERJAKAN'],
      'SEDANG_DIKERJAKAN': ['MENUNGGU_VALIDASI'],
      'MENUNGGU_VALIDASI': ['REVISI', 'VALID'],
      'REVISI': ['SEDANG_DIKERJAKAN'],
      'VALID': ['SIAP_CAIR'],
      'SIAP_CAIR': ['SUDAH_CAIR'],
      'SUDAH_CAIR': []
    };

    if (!validTransitions[task.status].includes(newStatus)) {
      throw new Error(`Invalid status transition from ${task.status} to ${newStatus}`);
    }

    // Update task
    task.status = newStatus;
    task.auditLog.push({
      timestamp: new Date(),
      action: `STATUS_UPDATE_${newStatus}`,
      actorId,
      metadata: { previousStatus: task.status }
    });

    // Trigger Notifications
    if (newStatus === 'MENUNGGU_VALIDASI') {
      await NotificationService.sendWhatsApp(
        'ADMIN', 
        `Tugas "${task.title}" telah selesai dikerjakan oleh anggota dan menunggu validasi.`
      );
    }

    return task;
  }
}

export class NotificationService {
  /**
   * Integration with WA Gateway [cite: 82-90]
   * Recommended: Use Background Tasks to prevent blocking API response
   */
  static async sendWhatsApp(role: string, message: string) {
    console.log(`[WA GATEWAY] Sending to ${role}: ${message}`);
    // Real implementation would call WA API (e.g., Fonnte, Wablas, etc.)
  }
}
