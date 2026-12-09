export interface Profile {
    id: string                                                                                                email: string
    full_name: string
    mobile: string
    village: string
    role: 'admin' | 'member'
    joining_date: string
    is_active: boolean                                                                                        created_at: string                                                                                        updated_at: string
  }

  export interface FunctionEvent {
    id: string
    name: string
    date: string
    location: string
    description: string
    created_by: string
    created_at: string
    updated_at: string
  }

  export interface IncomeEntry {
    id: string
    receipt_number: string
    serial_number: number
    date: string
    donor_name: string
    village: string
    mobile: string
    amount: number
    function_id: string | null
    notes: string | null
    created_by: string
    created_at: string                                                                                        updated_at: string
  }

  export interface Expense {
    id: string
    expense_id: string                                                                                        date: string
    title: string                                                                                             description: string
    amount: number
    paid_to: string
    function_id: string | null
    payment_method: 'cash' | 'online' | 'bank'
    added_by: string                                                                                          created_at: string                                                                                        updated_at: string
  }
                                                                                                            export interface MoneyRequest {                                                                             id: string                                                                                                member_id: string
    amount: number
    purpose: string                                                                                           status: 'pending' | 'approved' | 'rejected'
    admin_remarks: string | null
    requested_at: string                                                                                      updated_at: string
  }
                                                                                                            export interface Notification {
    id: string                                                                                                user_id: string
    title: string
    message: string                                                                                           is_read: boolean
    created_at: string
  }                                                                                                       
  export interface AuditLog {
    id: string
    user_id: string                                                                                           action: string
    table_name: string
    record_id: string
    old_values: any
    new_values: any                                                                                           created_at: string
  }
                                                                                                            export interface Database {
    public: {
      Tables: {
        profiles: {
          Row: Profile
          Insert: Omit<Profile, 'created_at' | 'updated_at'>
          Update: Partial<Omit<Profile, 'id'>>
        }                                                                                                         functions: {                                                                                                Row: FunctionEvent
          Insert: Omit<FunctionEvent, 'id' | 'created_at' | 'updated_at'>
          Update: Partial<Omit<FunctionEvent, 'id'>>
        }
        income_entries: {
          Row: IncomeEntry
          Insert: Omit<IncomeEntry, 'id' | 'created_at' | 'updated_at'>                                             Update: Partial<Omit<IncomeEntry, 'id'>>
        }
        expenses: {
          Row: Expense
          Insert: Omit<Expense, 'id' | 'created_at' | 'updated_at'>
          Update: Partial<Omit<Expense, 'id'>>                                                                    }
        money_requests: {                                                                                           Row: MoneyRequest
          Insert: Omit<MoneyRequest, 'id' | 'requested_at' | 'updated_at'>
          Update: Partial<Omit<MoneyRequest, 'id'>>
        }
        notifications: {
          Row: Notification                                                                                         Insert: Omit<Notification, 'id' | 'created_at'>
          Update: Partial<Omit<Notification, 'id'>>
        }
        audit_logs: {                                                                                               Row: AuditLog
          Insert: Omit<AuditLog, 'id' | 'created_at'>
          Update: never
        }
      }                                                                                                       }                                                                                                       }

