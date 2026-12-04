export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      api_keys: {
        Row: {
          created_at: string
          id: string
          key_name: string
          key_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key_name: string
          key_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          key_name?: string
          key_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      avulso_drafts: {
        Row: {
          client_id: string
          content_type: string
          created_at: string
          id: string
          state: NonNullable<Json>
          tenant_id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content_type: string
          created_at?: string
          id?: string
          state?: NonNullable<Json>
          tenant_id: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          content_type?: string
          created_at?: string
          id?: string
          state?: NonNullable<Json>
          tenant_id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "avulso_drafts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avulso_drafts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      bills_payable: {
        Row: {
          amount: number | null
          attachment_name: string | null
          attachment_url: string | null
          created_at: string
          created_by: string | null
          due_date: string
          id: string
          is_recurring: boolean
          name: string
          observations: string | null
          paid_at: string | null
          parent_bill_id: string | null
          payment_method: string | null
          recurrence_months: number | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          attachment_name?: string | null
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          due_date: string
          id?: string
          is_recurring?: boolean
          name: string
          observations?: string | null
          paid_at?: string | null
          parent_bill_id?: string | null
          payment_method?: string | null
          recurrence_months?: number | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          attachment_name?: string | null
          attachment_url?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string
          id?: string
          is_recurring?: boolean
          name?: string
          observations?: string | null
          paid_at?: string | null
          parent_bill_id?: string | null
          payment_method?: string | null
          recurrence_months?: number | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bills_payable_parent_bill_id_fkey"
            columns: ["parent_bill_id"]
            isOneToOne: false
            referencedRelation: "bills_payable"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bills_payable_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      br_calendar_events: {
        Row: {
          created_at: string
          description: string | null
          event_date: string
          event_type: string
          id: string
          marketing_tips: string | null
          name: string
          priority: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_date: string
          event_type: string
          id?: string
          marketing_tips?: string | null
          name: string
          priority?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          event_date?: string
          event_type?: string
          id?: string
          marketing_tips?: string | null
          name?: string
          priority?: number
        }
        Relationships: []
      }
      client_demand_templates: {
        Row: {
          channel: string | null
          client_id: string
          created_at: string
          default_due_offset_days: number | null
          default_publish_weekday: number | null
          demand_type: string | null
          id: string
          instructions_template: string | null
          last_matched_at: string | null
          last_used_at: string | null
          pipeline_id: string
          recurrence_hint: string | null
          score: number
          source: string
          status_id: string
          tenant_id: string
          times_matched: number
          times_used: number
          title_template: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          client_id: string
          created_at?: string
          default_due_offset_days?: number | null
          default_publish_weekday?: number | null
          demand_type?: string | null
          id?: string
          instructions_template?: string | null
          last_matched_at?: string | null
          last_used_at?: string | null
          pipeline_id: string
          recurrence_hint?: string | null
          score?: number
          source?: string
          status_id: string
          tenant_id: string
          times_matched?: number
          times_used?: number
          title_template: string
          updated_at?: string
        }
        Update: {
          channel?: string | null
          client_id?: string
          created_at?: string
          default_due_offset_days?: number | null
          default_publish_weekday?: number | null
          demand_type?: string | null
          id?: string
          instructions_template?: string | null
          last_matched_at?: string | null
          last_used_at?: string | null
          pipeline_id?: string
          recurrence_hint?: string | null
          score?: number
          source?: string
          status_id?: string
          tenant_id?: string
          times_matched?: number
          times_used?: number
          title_template?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_demand_templates_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_demand_templates_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_demand_templates_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "pipeline_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_demand_templates_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      client_social_accounts: {
        Row: {
          access_token: string
          account_label: string | null
          client_id: string
          created_at: string
          created_by: string | null
          fb_page_id: string | null
          id: string
          ig_user_id: string | null
          is_active: boolean
          notes: string | null
          platform: string
          tenant_id: string
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          account_label?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          fb_page_id?: string | null
          id?: string
          ig_user_id?: string | null
          is_active?: boolean
          notes?: string | null
          platform: string
          tenant_id: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          account_label?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          fb_page_id?: string | null
          id?: string
          ig_user_id?: string | null
          is_active?: boolean
          notes?: string | null
          platform?: string
          tenant_id?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_social_accounts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      client_stage_routing_preferences: {
        Row: {
          active: boolean
          client_id: string
          created_at: string
          function_key: string
          id: string
          priority: number
          tenant_id: string
          updated_at: string
          user_id: string
          work_area: Database["public"]["Enums"]["work_area"]
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          client_id: string
          created_at?: string
          function_key: string
          id?: string
          priority?: number
          tenant_id: string
          updated_at?: string
          user_id: string
          work_area: Database["public"]["Enums"]["work_area"]
        }
        Update: {
          active?: boolean
          client_id?: string
          created_at?: string
          function_key?: string
          id?: string
          priority?: number
          tenant_id?: string
          updated_at?: string
          user_id?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Relationships: [
          {
            foreignKeyName: "client_stage_routing_preferences_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_stage_routing_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      client_touchpoints: {
        Row: {
          client_id: string
          created_at: string
          created_by: string | null
          demand_id: string | null
          id: string
          occurred_at: string
          source: string
          subclient_id: string | null
          summary: string | null
          tenant_id: string
          touchpoint_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by?: string | null
          demand_id?: string | null
          id?: string
          occurred_at?: string
          source?: string
          subclient_id?: string | null
          summary?: string | null
          tenant_id: string
          touchpoint_type: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string | null
          demand_id?: string | null
          id?: string
          occurred_at?: string
          source?: string
          subclient_id?: string | null
          summary?: string | null
          tenant_id?: string
          touchpoint_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_touchpoints_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_touchpoints_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_touchpoints_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
          {
            foreignKeyName: "client_touchpoints_subclient_id_fkey"
            columns: ["subclient_id"]
            isOneToOne: false
            referencedRelation: "systems_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_touchpoints_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      collaborator_function_assignments: {
        Row: {
          allowed: boolean
          created_at: string
          function_key: string
          id: string
          tenant_id: string
          updated_at: string
          user_id: string
          work_area: Database["public"]["Enums"]["work_area"]
        }
        ComputedFields: never
        Insert: {
          allowed?: boolean
          created_at?: string
          function_key: string
          id?: string
          tenant_id: string
          updated_at?: string
          user_id: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Update: {
          allowed?: boolean
          created_at?: string
          function_key?: string
          id?: string
          tenant_id?: string
          updated_at?: string
          user_id?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Relationships: []
      }
      commercial_voice_calls: {
        Row: {
          action_token_expires_at: string | null
          action_token_sha256: string | null
          agent_id: string
          agent_phone_number_id: string
          analysis: Json | null
          branch_id: string | null
          call_success_score: number | null
          call_successful: string | null
          conversation_summary: string | null
          created_at: string
          direction: string
          duration_seconds: number | null
          dynamic_variables: NonNullable<Json>
          elevenlabs_conversation_id: string | null
          ended_at: string | null
          error_code: string | null
          error_message: string | null
          failure_payload: Json | null
          failure_reason: string | null
          from_number: string | null
          id: string
          initiated_at: string | null
          initiated_by: string | null
          last_agent_action: string | null
          last_agent_action_at: string | null
          last_agent_action_payload: Json | null
          last_webhook_at: string | null
          last_webhook_type: string | null
          manual_confirmation_at: string
          provider: string
          provider_metadata: Json | null
          provider_status: string | null
          started_at: string | null
          status: string
          system_client_id: string | null
          tenant_company_id: string
          tenant_id: string
          termination_reason: string | null
          to_number: string
          touchpoint_id: string | null
          transcript: Json | null
          trigger_source: string
          twilio_call_sid: string | null
          updated_at: string
          voicemail_detected: boolean | null
        }
        ComputedFields: never
        Insert: {
          action_token_expires_at?: string | null
          action_token_sha256?: string | null
          agent_id: string
          agent_phone_number_id: string
          analysis?: Json | null
          branch_id?: string | null
          call_success_score?: number | null
          call_successful?: string | null
          conversation_summary?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          dynamic_variables?: NonNullable<Json>
          elevenlabs_conversation_id?: string | null
          ended_at?: string | null
          error_code?: string | null
          error_message?: string | null
          failure_payload?: Json | null
          failure_reason?: string | null
          from_number?: string | null
          id?: string
          initiated_at?: string | null
          initiated_by?: string | null
          last_agent_action?: string | null
          last_agent_action_at?: string | null
          last_agent_action_payload?: Json | null
          last_webhook_at?: string | null
          last_webhook_type?: string | null
          manual_confirmation_at?: string
          provider?: string
          provider_metadata?: Json | null
          provider_status?: string | null
          started_at?: string | null
          status?: string
          system_client_id?: string | null
          tenant_company_id: string
          tenant_id: string
          termination_reason?: string | null
          to_number: string
          touchpoint_id?: string | null
          transcript?: Json | null
          trigger_source?: string
          twilio_call_sid?: string | null
          updated_at?: string
          voicemail_detected?: boolean | null
        }
        Update: {
          action_token_expires_at?: string | null
          action_token_sha256?: string | null
          agent_id?: string
          agent_phone_number_id?: string
          analysis?: Json | null
          branch_id?: string | null
          call_success_score?: number | null
          call_successful?: string | null
          conversation_summary?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          dynamic_variables?: NonNullable<Json>
          elevenlabs_conversation_id?: string | null
          ended_at?: string | null
          error_code?: string | null
          error_message?: string | null
          failure_payload?: Json | null
          failure_reason?: string | null
          from_number?: string | null
          id?: string
          initiated_at?: string | null
          initiated_by?: string | null
          last_agent_action?: string | null
          last_agent_action_at?: string | null
          last_agent_action_payload?: Json | null
          last_webhook_at?: string | null
          last_webhook_type?: string | null
          manual_confirmation_at?: string
          provider?: string
          provider_metadata?: Json | null
          provider_status?: string | null
          started_at?: string | null
          status?: string
          system_client_id?: string | null
          tenant_company_id?: string
          tenant_id?: string
          termination_reason?: string | null
          to_number?: string
          touchpoint_id?: string | null
          transcript?: Json | null
          trigger_source?: string
          twilio_call_sid?: string | null
          updated_at?: string
          voicemail_detected?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "commercial_voice_calls_initiated_by_fkey"
            columns: ["initiated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_voice_calls_system_client_id_fkey"
            columns: ["system_client_id"]
            isOneToOne: false
            referencedRelation: "systems_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_voice_calls_tenant_company_id_fkey"
            columns: ["tenant_company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_voice_calls_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_voice_calls_touchpoint_id_fkey"
            columns: ["touchpoint_id"]
            isOneToOne: false
            referencedRelation: "client_touchpoints"
            referencedColumns: ["id"]
          },
        ]
      }
      company_mascot_images: {
        Row: {
          company_id: string
          created_at: string
          file_name: string | null
          id: string
          image_url: string
          position: number
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          file_name?: string | null
          id?: string
          image_url: string
          position?: number
          tenant_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          file_name?: string | null
          id?: string
          image_url?: string
          position?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_mascot_images_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_mascot_images_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_change_request_items: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          created_at: string
          id: string
          is_completed: boolean
          position: number
          request_id: string
          tenant_id: string
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          position?: number
          request_id: string
          tenant_id: string
          text: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          is_completed?: boolean
          position?: number
          request_id?: string
          tenant_id?: string
          text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demand_change_request_items_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "demand_change_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_change_requests: {
        Row: {
          created_at: string
          demand_id: string
          id: string
          notes: string | null
          requested_by: string | null
          resolved_at: string | null
          source_function_key: string | null
          status: string
          target_function_key: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demand_id: string
          id?: string
          notes?: string | null
          requested_by?: string | null
          resolved_at?: string | null
          source_function_key?: string | null
          status?: string
          target_function_key?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          demand_id?: string
          id?: string
          notes?: string | null
          requested_by?: string | null
          resolved_at?: string | null
          source_function_key?: string | null
          status?: string
          target_function_key?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demand_change_requests_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_change_requests_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
        ]
      }
      demand_execution_items: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          created_at: string
          execution_run_id: string
          id: string
          is_completed: boolean
          position: number
          tenant_id: string
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          execution_run_id: string
          id?: string
          is_completed?: boolean
          position?: number
          tenant_id: string
          text: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          execution_run_id?: string
          id?: string
          is_completed?: boolean
          position?: number
          tenant_id?: string
          text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demand_execution_items_execution_run_id_fkey"
            columns: ["execution_run_id"]
            isOneToOne: false
            referencedRelation: "demand_execution_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_execution_items_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_execution_runs: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          demand_id: string
          demand_type_key: string | null
          function_key: string | null
          id: string
          metadata: NonNullable<Json>
          pass_number: number
          status: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          demand_id: string
          demand_type_key?: string | null
          function_key?: string | null
          id?: string
          metadata?: NonNullable<Json>
          pass_number?: number
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          demand_id?: string
          demand_type_key?: string | null
          function_key?: string | null
          id?: string
          metadata?: NonNullable<Json>
          pass_number?: number
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demand_execution_runs_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_execution_runs_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
          {
            foreignKeyName: "demand_execution_runs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_feedback_events: {
        Row: {
          channel: string | null
          client_id: string
          created_at: string
          demand_fingerprint: string | null
          demand_id: string | null
          demand_type: string | null
          event_type: Database["public"]["Enums"]["demand_feedback_event_type"]
          id: string
          publish_weekday: number | null
          tenant_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          client_id: string
          created_at?: string
          demand_fingerprint?: string | null
          demand_id?: string | null
          demand_type?: string | null
          event_type: Database["public"]["Enums"]["demand_feedback_event_type"]
          id?: string
          publish_weekday?: number | null
          tenant_id: string
          title?: string | null
        }
        Update: {
          channel?: string | null
          client_id?: string
          created_at?: string
          demand_fingerprint?: string | null
          demand_id?: string | null
          demand_type?: string | null
          event_type?: Database["public"]["Enums"]["demand_feedback_event_type"]
          id?: string
          publish_weekday?: number | null
          tenant_id?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "demand_feedback_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_feedback_events_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_feedback_events_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
          {
            foreignKeyName: "demand_feedback_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_fingerprints: {
        Row: {
          channel: string | null
          client_id: string
          created_at: string
          demand_id: string | null
          demand_type: string | null
          fingerprint: string
          id: string
          period_plan_id: string | null
          tenant_id: string
          title: string
          was_successful: boolean | null
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          client_id: string
          created_at?: string
          demand_id?: string | null
          demand_type?: string | null
          fingerprint: string
          id?: string
          period_plan_id?: string | null
          tenant_id: string
          title: string
          was_successful?: boolean | null
        }
        Update: {
          channel?: string | null
          client_id?: string
          created_at?: string
          demand_id?: string | null
          demand_type?: string | null
          fingerprint?: string
          id?: string
          period_plan_id?: string | null
          tenant_id?: string
          title?: string
          was_successful?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "demand_fingerprints_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_fingerprints_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_fingerprints_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
          {
            foreignKeyName: "demand_fingerprints_period_plan_id_fkey"
            columns: ["period_plan_id"]
            isOneToOne: false
            referencedRelation: "period_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_fingerprints_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_flow_history: {
        Row: {
          action: string
          created_at: string
          created_by: string | null
          demand_id: string
          from_function_key: string | null
          from_user_id: string | null
          id: string
          metadata: NonNullable<Json>
          tenant_id: string
          to_function_key: string | null
          to_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          created_by?: string | null
          demand_id: string
          from_function_key?: string | null
          from_user_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          tenant_id: string
          to_function_key?: string | null
          to_user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          created_by?: string | null
          demand_id?: string
          from_function_key?: string | null
          from_user_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          tenant_id?: string
          to_function_key?: string | null
          to_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "demand_flow_history_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_flow_history_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
        ]
      }
      demand_stage_duration_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          demand_id: string
          duration_min: number
          function_key: string
          id: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          demand_id: string
          duration_min: number
          function_key: string
          id?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          demand_id?: string
          duration_min?: number
          function_key?: string
          id?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demand_stage_duration_overrides_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demand_stage_duration_overrides_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
          {
            foreignKeyName: "demand_stage_duration_overrides_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demand_type_flow_rules: {
        Row: {
          created_at: string
          demand_type_key: string
          demand_type_name: string
          function_key: string
          id: string
          requirement: string
          tenant_id: string
          updated_at: string
          work_area: Database["public"]["Enums"]["work_area"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demand_type_key: string
          demand_type_name: string
          function_key: string
          id?: string
          requirement?: string
          tenant_id: string
          updated_at?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Update: {
          created_at?: string
          demand_type_key?: string
          demand_type_name?: string
          function_key?: string
          id?: string
          requirement?: string
          tenant_id?: string
          updated_at?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Relationships: [
          {
            foreignKeyName: "demand_type_flow_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      demands: {
        Row: {
          ad_plan: Json | null
          additional_assignees: string[]
          additional_publish_dates: NonNullable<Json>
          archived_at: string | null
          assigned_to: string | null
          attachments: NonNullable<Json>
          channel: string | null
          classifications: string[]
          client_id: string
          client_last_resend_at: string | null
          client_resend_count: number
          client_wait_started_at: string | null
          content_brief: Json | null
          created_at: string
          created_by: string | null
          current_function_key: string | null
          daily_completed_dates: NonNullable<Json>
          daily_completed_occurrences: number
          daily_end_date: string | null
          daily_exclude_holidays: boolean
          daily_exclude_weekends: boolean
          daily_next_date: string | null
          daily_start_date: string | null
          daily_time: string | null
          daily_total_occurrences: number | null
          delivery_date: string | null
          delivery_time: string | null
          demand_type: string | null
          demand_type_key: string | null
          description: string | null
          due_date: string | null
          due_time: string | null
          id: string
          image_aspect_ratio: string | null
          instructions: string | null
          is_daily_card: boolean
          is_draft: boolean
          objective: string | null
          observations: string | null
          origin: string
          origin_note: string | null
          period_plan_id: string | null
          pipeline_id: string
          post_caption: string | null
          publish_date: string | null
          publish_time: string | null
          reference_attachments: NonNullable<Json>
          rejected_attachments: NonNullable<Json>
          released_at: string | null
          released_by: string | null
          reorder_meta: Json | null
          source: string
          status_id: string
          subclient_id: string | null
          subclient_ids: string[]
          template_id: string | null
          tenant_id: string
          title: string
          updated_at: string
          work_area: Database["public"]["Enums"]["work_area"]
        }
        ComputedFields: never
        Insert: {
          ad_plan?: Json | null
          additional_assignees?: string[]
          additional_publish_dates?: NonNullable<Json>
          archived_at?: string | null
          assigned_to?: string | null
          attachments?: NonNullable<Json>
          channel?: string | null
          classifications?: string[]
          client_id: string
          client_last_resend_at?: string | null
          client_resend_count?: number
          client_wait_started_at?: string | null
          content_brief?: Json | null
          created_at?: string
          created_by?: string | null
          current_function_key?: string | null
          daily_completed_dates?: NonNullable<Json>
          daily_completed_occurrences?: number
          daily_end_date?: string | null
          daily_exclude_holidays?: boolean
          daily_exclude_weekends?: boolean
          daily_next_date?: string | null
          daily_start_date?: string | null
          daily_time?: string | null
          daily_total_occurrences?: number | null
          delivery_date?: string | null
          delivery_time?: string | null
          demand_type?: string | null
          demand_type_key?: string | null
          description?: string | null
          due_date?: string | null
          due_time?: string | null
          id?: string
          image_aspect_ratio?: string | null
          instructions?: string | null
          is_daily_card?: boolean
          is_draft?: boolean
          objective?: string | null
          observations?: string | null
          origin?: string
          origin_note?: string | null
          period_plan_id?: string | null
          pipeline_id: string
          post_caption?: string | null
          publish_date?: string | null
          publish_time?: string | null
          reference_attachments?: NonNullable<Json>
          rejected_attachments?: NonNullable<Json>
          released_at?: string | null
          released_by?: string | null
          reorder_meta?: Json | null
          source?: string
          status_id: string
          subclient_id?: string | null
          subclient_ids?: string[]
          template_id?: string | null
          tenant_id: string
          title: string
          updated_at?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Update: {
          ad_plan?: Json | null
          additional_assignees?: string[]
          additional_publish_dates?: NonNullable<Json>
          archived_at?: string | null
          assigned_to?: string | null
          attachments?: NonNullable<Json>
          channel?: string | null
          classifications?: string[]
          client_id?: string
          client_last_resend_at?: string | null
          client_resend_count?: number
          client_wait_started_at?: string | null
          content_brief?: Json | null
          created_at?: string
          created_by?: string | null
          current_function_key?: string | null
          daily_completed_dates?: NonNullable<Json>
          daily_completed_occurrences?: number
          daily_end_date?: string | null
          daily_exclude_holidays?: boolean
          daily_exclude_weekends?: boolean
          daily_next_date?: string | null
          daily_start_date?: string | null
          daily_time?: string | null
          daily_total_occurrences?: number | null
          delivery_date?: string | null
          delivery_time?: string | null
          demand_type?: string | null
          demand_type_key?: string | null
          description?: string | null
          due_date?: string | null
          due_time?: string | null
          id?: string
          image_aspect_ratio?: string | null
          instructions?: string | null
          is_daily_card?: boolean
          is_draft?: boolean
          objective?: string | null
          observations?: string | null
          origin?: string
          origin_note?: string | null
          period_plan_id?: string | null
          pipeline_id?: string
          post_caption?: string | null
          publish_date?: string | null
          publish_time?: string | null
          reference_attachments?: NonNullable<Json>
          rejected_attachments?: NonNullable<Json>
          released_at?: string | null
          released_by?: string | null
          reorder_meta?: Json | null
          source?: string
          status_id?: string
          subclient_id?: string | null
          subclient_ids?: string[]
          template_id?: string | null
          tenant_id?: string
          title?: string
          updated_at?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Relationships: [
          {
            foreignKeyName: "demands_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demands_period_plan_id_fkey"
            columns: ["period_plan_id"]
            isOneToOne: false
            referencedRelation: "period_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demands_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demands_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "pipeline_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demands_subclient_id_fkey"
            columns: ["subclient_id"]
            isOneToOne: false
            referencedRelation: "systems_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demands_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_anamnesis: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          employee_id: string
          id: string
          interview_date: string
          interviewer_id: string
          observer_notes: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          employee_id: string
          id?: string
          interview_date?: string
          interviewer_id: string
          observer_notes?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          employee_id?: string
          id?: string
          interview_date?: string
          interviewer_id?: string
          observer_notes?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_anamnesis_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_progress_history: {
        Row: {
          created_at: string
          created_by: string | null
          employee_id: string
          event_data: Json | null
          event_title: string
          event_type: string
          id: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          employee_id: string
          event_data?: Json | null
          event_title: string
          event_type: string
          id?: string
          tenant_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          employee_id?: string
          event_data?: Json | null
          event_title?: string
          event_type?: string
          id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_progress_history_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_deleted_records_audit: {
        Row: {
          competence_month: string | null
          deleted_at: string
          deleted_by: string | null
          entry_role: string | null
          id: string
          item_id: string
          item_name: string
          occurrence_id: string | null
          payment_date: string | null
          reason: string
          replacement_item_id: string | null
          replacement_occurrence_id: string | null
          tenant_id: string
          was_paid: boolean
        }
        ComputedFields: never
        Insert: {
          competence_month?: string | null
          deleted_at?: string
          deleted_by?: string | null
          entry_role?: string | null
          id?: string
          item_id: string
          item_name: string
          occurrence_id?: string | null
          payment_date?: string | null
          reason: string
          replacement_item_id?: string | null
          replacement_occurrence_id?: string | null
          tenant_id: string
          was_paid?: boolean
        }
        Update: {
          competence_month?: string | null
          deleted_at?: string
          deleted_by?: string | null
          entry_role?: string | null
          id?: string
          item_id?: string
          item_name?: string
          occurrence_id?: string | null
          payment_date?: string | null
          reason?: string
          replacement_item_id?: string | null
          replacement_occurrence_id?: string | null
          tenant_id?: string
          was_paid?: boolean
        }
        Relationships: []
      }
      finance_item_versions: {
        Row: {
          active: boolean
          amount_mode: string | null
          bank_name: string | null
          card_item_id: string | null
          card_last4: string | null
          card_limit_brl_enc: string | null
          category: string | null
          charge_day: number | null
          cost_center: string
          created_at: string
          created_by: string | null
          currency: string
          default_amount_brl_enc: string | null
          default_amount_original_enc: string | null
          default_exchange_rate_enc: string | null
          due_day: number | null
          effective_from: string
          id: string
          installment_count: number | null
          installment_start_date: string | null
          item_id: string
          kind: string
          link: string | null
          name: string
          notes: string | null
          parent_item_id: string | null
          payment_method: string | null
          purpose: string | null
          recurrence_anchor_date: string | null
          recurrence_day_of_month: number | null
          recurrence_interval: number | null
          recurrence_interval_months: number | null
          recurrence_start_date: string | null
          recurrence_type: string
          recurrence_weekday: number | null
          source_updated_at: string | null
          statement_closing_day: number | null
          statement_due_day: number | null
          statement_label: string | null
          subscription_date: string | null
          supplemental_entry_kind: string | null
          supports_supplemental_entries: boolean | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active: boolean
          amount_mode?: string | null
          bank_name?: string | null
          card_item_id?: string | null
          card_last4?: string | null
          card_limit_brl_enc?: string | null
          category?: string | null
          charge_day?: number | null
          cost_center: string
          created_at?: string
          created_by?: string | null
          currency: string
          default_amount_brl_enc?: string | null
          default_amount_original_enc?: string | null
          default_exchange_rate_enc?: string | null
          due_day?: number | null
          effective_from: string
          id?: string
          installment_count?: number | null
          installment_start_date?: string | null
          item_id: string
          kind: string
          link?: string | null
          name: string
          notes?: string | null
          parent_item_id?: string | null
          payment_method?: string | null
          purpose?: string | null
          recurrence_anchor_date?: string | null
          recurrence_day_of_month?: number | null
          recurrence_interval?: number | null
          recurrence_interval_months?: number | null
          recurrence_start_date?: string | null
          recurrence_type: string
          recurrence_weekday?: number | null
          source_updated_at?: string | null
          statement_closing_day?: number | null
          statement_due_day?: number | null
          statement_label?: string | null
          subscription_date?: string | null
          supplemental_entry_kind?: string | null
          supports_supplemental_entries?: boolean | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          amount_mode?: string | null
          bank_name?: string | null
          card_item_id?: string | null
          card_last4?: string | null
          card_limit_brl_enc?: string | null
          category?: string | null
          charge_day?: number | null
          cost_center?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          default_amount_brl_enc?: string | null
          default_amount_original_enc?: string | null
          default_exchange_rate_enc?: string | null
          due_day?: number | null
          effective_from?: string
          id?: string
          installment_count?: number | null
          installment_start_date?: string | null
          item_id?: string
          kind?: string
          link?: string | null
          name?: string
          notes?: string | null
          parent_item_id?: string | null
          payment_method?: string | null
          purpose?: string | null
          recurrence_anchor_date?: string | null
          recurrence_day_of_month?: number | null
          recurrence_interval?: number | null
          recurrence_interval_months?: number | null
          recurrence_start_date?: string | null
          recurrence_type?: string
          recurrence_weekday?: number | null
          source_updated_at?: string | null
          statement_closing_day?: number | null
          statement_due_day?: number | null
          statement_label?: string | null
          subscription_date?: string | null
          supplemental_entry_kind?: string | null
          supports_supplemental_entries?: boolean | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_item_versions_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_items: {
        Row: {
          active: boolean
          amount_mode: string
          bank_name: string | null
          card_item_id: string | null
          card_last4: string | null
          card_limit_brl: number | null
          card_limit_brl_enc: string | null
          category: string | null
          charge_day: number | null
          cost_center: string
          created_at: string
          created_by: string | null
          currency: string
          default_amount_brl: number | null
          default_amount_brl_enc: string | null
          default_amount_original: number | null
          default_amount_original_enc: string | null
          default_exchange_rate: number | null
          default_exchange_rate_enc: string | null
          due_day: number | null
          id: string
          installment_count: number | null
          installment_start_date: string | null
          kind: string
          link: string | null
          name: string
          notes: string | null
          parent_item_id: string | null
          payment_method: string | null
          purpose: string | null
          recurrence_anchor_date: string | null
          recurrence_day_of_month: number | null
          recurrence_interval: number
          recurrence_interval_months: number
          recurrence_start_date: string | null
          recurrence_type: string
          recurrence_weekday: number | null
          statement_closing_day: number | null
          statement_due_day: number | null
          statement_label: string | null
          subscription_date: string | null
          supplemental_entry_kind: string | null
          supports_supplemental_entries: boolean
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount_mode?: string
          bank_name?: string | null
          card_item_id?: string | null
          card_last4?: string | null
          card_limit_brl?: number | null
          card_limit_brl_enc?: string | null
          category?: string | null
          charge_day?: number | null
          cost_center?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          default_amount_brl?: number | null
          default_amount_brl_enc?: string | null
          default_amount_original?: number | null
          default_amount_original_enc?: string | null
          default_exchange_rate?: number | null
          default_exchange_rate_enc?: string | null
          due_day?: number | null
          id?: string
          installment_count?: number | null
          installment_start_date?: string | null
          kind: string
          link?: string | null
          name: string
          notes?: string | null
          parent_item_id?: string | null
          payment_method?: string | null
          purpose?: string | null
          recurrence_anchor_date?: string | null
          recurrence_day_of_month?: number | null
          recurrence_interval?: number
          recurrence_interval_months?: number
          recurrence_start_date?: string | null
          recurrence_type?: string
          recurrence_weekday?: number | null
          statement_closing_day?: number | null
          statement_due_day?: number | null
          statement_label?: string | null
          subscription_date?: string | null
          supplemental_entry_kind?: string | null
          supports_supplemental_entries?: boolean
          tenant_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          amount_mode?: string
          bank_name?: string | null
          card_item_id?: string | null
          card_last4?: string | null
          card_limit_brl?: number | null
          card_limit_brl_enc?: string | null
          category?: string | null
          charge_day?: number | null
          cost_center?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          default_amount_brl?: number | null
          default_amount_brl_enc?: string | null
          default_amount_original?: number | null
          default_amount_original_enc?: string | null
          default_exchange_rate?: number | null
          default_exchange_rate_enc?: string | null
          due_day?: number | null
          id?: string
          installment_count?: number | null
          installment_start_date?: string | null
          kind?: string
          link?: string | null
          name?: string
          notes?: string | null
          parent_item_id?: string | null
          payment_method?: string | null
          purpose?: string | null
          recurrence_anchor_date?: string | null
          recurrence_day_of_month?: number | null
          recurrence_interval?: number
          recurrence_interval_months?: number
          recurrence_start_date?: string | null
          recurrence_type?: string
          recurrence_weekday?: number | null
          statement_closing_day?: number | null
          statement_due_day?: number | null
          statement_label?: string | null
          subscription_date?: string | null
          supplemental_entry_kind?: string | null
          supports_supplemental_entries?: boolean
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_items_card_item_id_fkey"
            columns: ["card_item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_items_parent_item_id_fkey"
            columns: ["parent_item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_items_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_occurrence_corrections: {
        Row: {
          corrected_at: string
          corrected_by: string | null
          fields: string[]
          id: string
          item_id: string
          kind: string
          note: string | null
          occurrence_id: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          corrected_at?: string
          corrected_by?: string | null
          fields?: string[]
          id?: string
          item_id: string
          kind: string
          note?: string | null
          occurrence_id: string
          tenant_id: string
        }
        Update: {
          corrected_at?: string
          corrected_by?: string | null
          fields?: string[]
          id?: string
          item_id?: string
          kind?: string
          note?: string | null
          occurrence_id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_occurrence_corrections_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_occurrence_corrections_occurrence_id_fkey"
            columns: ["occurrence_id"]
            isOneToOne: false
            referencedRelation: "finance_occurrences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_occurrence_corrections_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_occurrences: {
        Row: {
          amount_brl: number | null
          amount_brl_enc: string | null
          amount_original: number | null
          amount_original_enc: string | null
          attachment_name: string | null
          attachment_url: string | null
          card_item_id_snapshot: string | null
          charge_date: string | null
          competence_month: string
          created_at: string
          created_by: string | null
          currency: string
          due_date: string | null
          entry_role: string
          exchange_rate: number | null
          exchange_rate_enc: string | null
          id: string
          iof_amount_brl: number | null
          iof_amount_brl_enc: string | null
          is_estimated: boolean
          item_id: string
          legacy_bill_id: string | null
          observations: string | null
          paid_amount_brl: number | null
          paid_amount_brl_enc: string | null
          paid_at: string | null
          payment_method_snapshot: string | null
          restored_at: string | null
          restored_by: string | null
          scheduled_date: string | null
          skip_reason: string | null
          skipped_at: string | null
          skipped_by: string | null
          statement_closing_date: string | null
          statement_competence_snapshot: string | null
          statement_occurrence_id: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_brl?: number | null
          amount_brl_enc?: string | null
          amount_original?: number | null
          amount_original_enc?: string | null
          attachment_name?: string | null
          attachment_url?: string | null
          card_item_id_snapshot?: string | null
          charge_date?: string | null
          competence_month: string
          created_at?: string
          created_by?: string | null
          currency?: string
          due_date?: string | null
          entry_role?: string
          exchange_rate?: number | null
          exchange_rate_enc?: string | null
          id?: string
          iof_amount_brl?: number | null
          iof_amount_brl_enc?: string | null
          is_estimated?: boolean
          item_id: string
          legacy_bill_id?: string | null
          observations?: string | null
          paid_amount_brl?: number | null
          paid_amount_brl_enc?: string | null
          paid_at?: string | null
          payment_method_snapshot?: string | null
          restored_at?: string | null
          restored_by?: string | null
          scheduled_date?: string | null
          skip_reason?: string | null
          skipped_at?: string | null
          skipped_by?: string | null
          statement_closing_date?: string | null
          statement_competence_snapshot?: string | null
          statement_occurrence_id?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount_brl?: number | null
          amount_brl_enc?: string | null
          amount_original?: number | null
          amount_original_enc?: string | null
          attachment_name?: string | null
          attachment_url?: string | null
          card_item_id_snapshot?: string | null
          charge_date?: string | null
          competence_month?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          due_date?: string | null
          entry_role?: string
          exchange_rate?: number | null
          exchange_rate_enc?: string | null
          id?: string
          iof_amount_brl?: number | null
          iof_amount_brl_enc?: string | null
          is_estimated?: boolean
          item_id?: string
          legacy_bill_id?: string | null
          observations?: string | null
          paid_amount_brl?: number | null
          paid_amount_brl_enc?: string | null
          paid_at?: string | null
          payment_method_snapshot?: string | null
          restored_at?: string | null
          restored_by?: string | null
          scheduled_date?: string | null
          skip_reason?: string | null
          skipped_at?: string | null
          skipped_by?: string | null
          statement_closing_date?: string | null
          statement_competence_snapshot?: string | null
          statement_occurrence_id?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_occurrences_card_item_snapshot_fkey"
            columns: ["card_item_id_snapshot"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_occurrences_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_occurrences_statement_occurrence_id_fkey"
            columns: ["statement_occurrence_id"]
            isOneToOne: false
            referencedRelation: "finance_occurrences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_occurrences_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_payment_batch_entries: {
        Row: {
          batch_id: string
          created_at: string
          id: string
          item_id: string
          scheduled_date: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          id?: string
          item_id: string
          scheduled_date: string
          tenant_id: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          id?: string
          item_id?: string
          scheduled_date?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_payment_batch_entries_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "finance_payment_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_payment_batch_entries_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_payment_batch_entries_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_payment_batches: {
        Row: {
          competence_month: string
          created_at: string
          created_by: string | null
          id: string
          item_id: string | null
          note: string | null
          paid_at: string | null
          scheduled_date: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          competence_month: string
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string | null
          note?: string | null
          paid_at?: string | null
          scheduled_date?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          competence_month?: string
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string | null
          note?: string | null
          paid_at?: string | null
          scheduled_date?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_payment_batches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_payment_batches_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_payment_rules: {
        Row: {
          created_at: string
          created_by: string | null
          day_of_month: number | null
          effective_from: string
          id: string
          interval_count: number
          item_id: string
          mode: string
          note: string | null
          tenant_id: string
          updated_at: string
          weekday: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          day_of_month?: number | null
          effective_from: string
          id?: string
          interval_count?: number
          item_id: string
          mode: string
          note?: string | null
          tenant_id: string
          updated_at?: string
          weekday?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          day_of_month?: number | null
          effective_from?: string
          id?: string
          interval_count?: number
          item_id?: string
          mode?: string
          note?: string | null
          tenant_id?: string
          updated_at?: string
          weekday?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "finance_payment_rules_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_payment_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_recurrence_rules: {
        Row: {
          anchor_date: string | null
          created_at: string
          created_by: string | null
          day_of_month: number | null
          effective_from: string
          frequency: string
          id: string
          interval_count: number
          item_id: string
          note: string | null
          tenant_id: string
          updated_at: string
          weekday: number | null
        }
        ComputedFields: never
        Insert: {
          anchor_date?: string | null
          created_at?: string
          created_by?: string | null
          day_of_month?: number | null
          effective_from: string
          frequency: string
          id?: string
          interval_count?: number
          item_id: string
          note?: string | null
          tenant_id: string
          updated_at?: string
          weekday?: number | null
        }
        Update: {
          anchor_date?: string | null
          created_at?: string
          created_by?: string | null
          day_of_month?: number | null
          effective_from?: string
          frequency?: string
          id?: string
          interval_count?: number
          item_id?: string
          note?: string | null
          tenant_id?: string
          updated_at?: string
          weekday?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "finance_recurrence_rules_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "finance_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_recurrence_rules_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      flow_functions: {
        Row: {
          active: boolean
          config: NonNullable<Json>
          created_at: string
          function_key: string
          id: string
          name: string
          position: number
          requires_client_origin: boolean
          tenant_id: string
          updated_at: string
          work_area: Database["public"]["Enums"]["work_area"]
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          config?: NonNullable<Json>
          created_at?: string
          function_key: string
          id?: string
          name: string
          position?: number
          requires_client_origin?: boolean
          tenant_id: string
          updated_at?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Update: {
          active?: boolean
          config?: NonNullable<Json>
          created_at?: string
          function_key?: string
          id?: string
          name?: string
          position?: number
          requires_client_origin?: boolean
          tenant_id?: string
          updated_at?: string
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Relationships: [
          {
            foreignKeyName: "flow_functions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_contents: {
        Row: {
          client_id: string
          content_type: string
          created_at: string
          created_by: string | null
          id: string
          image_urls: NonNullable<Json>
          metadata: Json | null
          prompt: string | null
          tenant_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          image_urls?: NonNullable<Json>
          metadata?: Json | null
          prompt?: string | null
          tenant_id: string
          title?: string | null
        }
        Update: {
          client_id?: string
          content_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          image_urls?: NonNullable<Json>
          metadata?: Json | null
          prompt?: string | null
          tenant_id?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "generated_contents_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_contents_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          code: string
          created_at: string
          created_by: string
          email: string | null
          expires_at: string
          id: string
          manager_work_area: Database["public"]["Enums"]["work_area"] | null
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          updated_at: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by: string
          email?: string | null
          expires_at: string
          id?: string
          manager_work_area?: Database["public"]["Enums"]["work_area"] | null
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          updated_at?: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string
          email?: string | null
          expires_at?: string
          id?: string
          manager_work_area?: Database["public"]["Enums"]["work_area"] | null
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string
          updated_at?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaign_markets: {
        Row: {
          acquisition_strategy: string | null
          ads_end_date: string | null
          ads_start_date: string | null
          calls_start_date: string | null
          campaign_id: string
          channels: NonNullable<Json>
          city: string
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          market_type: string
          objective: string | null
          observations: string | null
          paid_media_status_override: string | null
          paid_traffic_budget: number | null
          region_label: string | null
          sequence_order: number | null
          state: string
          status: string
          target_accounts: number | null
          tenant_id: string
          travel_distance_km: number | null
          updated_at: string
          visits_end_date: string | null
          visits_start_date: string | null
        }
        ComputedFields: never
        Insert: {
          acquisition_strategy?: string | null
          ads_end_date?: string | null
          ads_start_date?: string | null
          calls_start_date?: string | null
          campaign_id: string
          channels?: NonNullable<Json>
          city: string
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          market_type?: string
          objective?: string | null
          observations?: string | null
          paid_media_status_override?: string | null
          paid_traffic_budget?: number | null
          region_label?: string | null
          sequence_order?: number | null
          state: string
          status?: string
          target_accounts?: number | null
          tenant_id: string
          travel_distance_km?: number | null
          updated_at?: string
          visits_end_date?: string | null
          visits_start_date?: string | null
        }
        Update: {
          acquisition_strategy?: string | null
          ads_end_date?: string | null
          ads_start_date?: string | null
          calls_start_date?: string | null
          campaign_id?: string
          channels?: NonNullable<Json>
          city?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          market_type?: string
          objective?: string | null
          observations?: string | null
          paid_media_status_override?: string | null
          paid_traffic_budget?: number | null
          region_label?: string | null
          sequence_order?: number | null
          state?: string
          status?: string
          target_accounts?: number | null
          tenant_id?: string
          travel_distance_km?: number | null
          updated_at?: string
          visits_end_date?: string | null
          visits_start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaign_markets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaign_markets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          acquisition_strategy: string | null
          ads_end_date: string | null
          ads_start_date: string | null
          calls_start_date: string | null
          channels: NonNullable<Json>
          city: string | null
          company_id: string
          created_at: string
          created_by: string | null
          end_date: string | null
          id: string
          name: string
          objective: string | null
          observations: string | null
          paid_traffic_budget: number | null
          radius_km: number | null
          region_label: string | null
          sequence_order: number | null
          start_date: string | null
          state: string | null
          status: string
          strategy_id: string | null
          target_accounts: number | null
          tenant_id: string
          travel_distance_km: number | null
          updated_at: string
          visits_end_date: string | null
          visits_start_date: string | null
        }
        ComputedFields: never
        Insert: {
          acquisition_strategy?: string | null
          ads_end_date?: string | null
          ads_start_date?: string | null
          calls_start_date?: string | null
          channels?: NonNullable<Json>
          city?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          id?: string
          name: string
          objective?: string | null
          observations?: string | null
          paid_traffic_budget?: number | null
          radius_km?: number | null
          region_label?: string | null
          sequence_order?: number | null
          start_date?: string | null
          state?: string | null
          status?: string
          strategy_id?: string | null
          target_accounts?: number | null
          tenant_id: string
          travel_distance_km?: number | null
          updated_at?: string
          visits_end_date?: string | null
          visits_start_date?: string | null
        }
        Update: {
          acquisition_strategy?: string | null
          ads_end_date?: string | null
          ads_start_date?: string | null
          calls_start_date?: string | null
          channels?: NonNullable<Json>
          city?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          id?: string
          name?: string
          objective?: string | null
          observations?: string | null
          paid_traffic_budget?: number | null
          radius_km?: number | null
          region_label?: string | null
          sequence_order?: number | null
          start_date?: string | null
          state?: string | null
          status?: string
          strategy_id?: string | null
          target_accounts?: number | null
          tenant_id?: string
          travel_distance_km?: number | null
          updated_at?: string
          visits_end_date?: string | null
          visits_start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaigns_strategy_id_fkey"
            columns: ["strategy_id"]
            isOneToOne: false
            referencedRelation: "strategies"
            referencedColumns: ["id"]
          },
        ]
      }
      office_desk_preferences: {
        Row: {
          created_at: string
          id: string
          objects: NonNullable<Json>
          tenant_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          objects?: NonNullable<Json>
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          objects?: NonNullable<Json>
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_desk_preferences_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      paid_media_activations: {
        Row: {
          audience: string | null
          budget: number | null
          campaign_id: string
          company_id: string
          created_at: string
          created_by: string | null
          cta: string | null
          demand_id: string
          end_date: string | null
          id: string
          market_id: string | null
          notes: string | null
          objective: string | null
          platform: string
          start_date: string | null
          status: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          budget?: number | null
          campaign_id: string
          company_id: string
          created_at?: string
          created_by?: string | null
          cta?: string | null
          demand_id: string
          end_date?: string | null
          id?: string
          market_id?: string | null
          notes?: string | null
          objective?: string | null
          platform?: string
          start_date?: string | null
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          audience?: string | null
          budget?: number | null
          campaign_id?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          cta?: string | null
          demand_id?: string
          end_date?: string | null
          id?: string
          market_id?: string | null
          notes?: string | null
          objective?: string | null
          platform?: string
          start_date?: string | null
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "paid_media_activations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paid_media_activations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paid_media_activations_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paid_media_activations_demand_id_fkey"
            columns: ["demand_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
          {
            foreignKeyName: "paid_media_activations_market_id_fkey"
            columns: ["market_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaign_markets"
            referencedColumns: ["id"]
          },
        ]
      }
      period_plans: {
        Row: {
          budget: string | null
          campaign_id: string | null
          client_acquisition: string | null
          company_id: string
          created_at: string
          default_plan: NonNullable<Json>
          final_plan: Json | null
          form_draft: Json | null
          id: string
          objective: string
          observations: string | null
          operational_status: string
          optional_package: Json | null
          package_accepted: boolean | null
          paid_traffic_budget: string | null
          period_end: string
          period_start: string
          period_title: string
          primary_mode: string | null
          priority_channel: string
          production_line: Json | null
          rejected_plan: NonNullable<Json>
          status: string
          strategy_id: string | null
          tenant_id: string
          ultra_plan: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget?: string | null
          campaign_id?: string | null
          client_acquisition?: string | null
          company_id: string
          created_at?: string
          default_plan?: NonNullable<Json>
          final_plan?: Json | null
          form_draft?: Json | null
          id?: string
          objective: string
          observations?: string | null
          operational_status?: string
          optional_package?: Json | null
          package_accepted?: boolean | null
          paid_traffic_budget?: string | null
          period_end: string
          period_start: string
          period_title: string
          primary_mode?: string | null
          priority_channel: string
          production_line?: Json | null
          rejected_plan?: NonNullable<Json>
          status?: string
          strategy_id?: string | null
          tenant_id: string
          ultra_plan?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          budget?: string | null
          campaign_id?: string | null
          client_acquisition?: string | null
          company_id?: string
          created_at?: string
          default_plan?: NonNullable<Json>
          final_plan?: Json | null
          form_draft?: Json | null
          id?: string
          objective?: string
          observations?: string | null
          operational_status?: string
          optional_package?: Json | null
          package_accepted?: boolean | null
          paid_traffic_budget?: string | null
          period_end?: string
          period_start?: string
          period_title?: string
          primary_mode?: string | null
          priority_channel?: string
          production_line?: Json | null
          rejected_plan?: NonNullable<Json>
          status?: string
          strategy_id?: string | null
          tenant_id?: string
          ultra_plan?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "period_plans_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "period_plans_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "period_plans_strategy_id_fkey"
            columns: ["strategy_id"]
            isOneToOne: false
            referencedRelation: "strategies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "period_plans_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_statuses: {
        Row: {
          color: string
          created_at: string
          id: string
          is_final: boolean
          is_fixed: boolean
          is_initial: boolean
          name: string
          parent_status_id: string | null
          pipeline_id: string
          position: number
          requires_fields: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_final?: boolean
          is_fixed?: boolean
          is_initial?: boolean
          name: string
          parent_status_id?: string | null
          pipeline_id: string
          position?: number
          requires_fields?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_final?: boolean
          is_fixed?: boolean
          is_initial?: boolean
          name?: string
          parent_status_id?: string | null
          pipeline_id?: string
          position?: number
          requires_fields?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_statuses_parent_status_id_fkey"
            columns: ["parent_status_id"]
            isOneToOne: false
            referencedRelation: "pipeline_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_statuses_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      pipelines: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_default: boolean
          name: string
          position: number
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          name: string
          position?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          name?: string
          position?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipelines_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      planned_demand_history: {
        Row: {
          client_id: string
          created_at: string
          created_by: string | null
          demanda: NonNullable<Json>
          id: string
          perguntas: NonNullable<Json>
          respostas: NonNullable<Json>
          solicitacao: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by?: string | null
          demanda?: NonNullable<Json>
          id?: string
          perguntas?: NonNullable<Json>
          respostas?: NonNullable<Json>
          solicitacao?: string | null
          tenant_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string | null
          demanda?: NonNullable<Json>
          id?: string
          perguntas?: NonNullable<Json>
          respostas?: NonNullable<Json>
          solicitacao?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planned_demand_history_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_logins: {
        Row: {
          access_info: string
          created_at: string
          id: string
          name: string
          observations: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_info: string
          created_at?: string
          id?: string
          name: string
          observations?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          access_info?: string
          created_at?: string
          id?: string
          name?: string
          observations?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_logins_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          default_work_area: string
          full_name: string
          id: string
          settings: Json | null
          tenant_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          default_work_area?: string
          full_name: string
          id: string
          settings?: Json | null
          tenant_id?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          default_work_area?: string
          full_name?: string
          id?: string
          settings?: Json | null
          tenant_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      question_sessions: {
        Row: {
          answers: NonNullable<Json>
          company_id: string
          created_at: string
          id: string
          questions: NonNullable<Json>
          status: string
          strategy_id: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          company_id: string
          created_at?: string
          id?: string
          questions?: NonNullable<Json>
          status?: string
          strategy_id?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          company_id?: string
          created_at?: string
          id?: string
          questions?: NonNullable<Json>
          status?: string
          strategy_id?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      scheduled_publication_dispatches: {
        Row: {
          attempt_count: number
          caption: string | null
          card_id: string
          client_id: string
          content_type: string
          cover_file: Json | null
          created_at: string
          created_by: string | null
          dispatched_at: string | null
          error_message: string | null
          external_post_ids: Json | null
          id: string
          media_files: NonNullable<Json>
          published_at: string | null
          scheduled_at: string
          social_accounts: NonNullable<Json>
          status: string
          tenant_id: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          caption?: string | null
          card_id: string
          client_id: string
          content_type: string
          cover_file?: Json | null
          created_at?: string
          created_by?: string | null
          dispatched_at?: string | null
          error_message?: string | null
          external_post_ids?: Json | null
          id?: string
          media_files?: NonNullable<Json>
          published_at?: string | null
          scheduled_at: string
          social_accounts?: NonNullable<Json>
          status?: string
          tenant_id: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          caption?: string | null
          card_id?: string
          client_id?: string
          content_type?: string
          cover_file?: Json | null
          created_at?: string
          created_by?: string | null
          dispatched_at?: string | null
          error_message?: string | null
          external_post_ids?: Json | null
          id?: string
          media_files?: NonNullable<Json>
          published_at?: string | null
          scheduled_at?: string
          social_accounts?: NonNullable<Json>
          status?: string
          tenant_id?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_publication_dispatches_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "demands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduled_publication_dispatches_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "v_demand_stage_misalignment"
            referencedColumns: ["demand_id"]
          },
        ]
      }
      seedance_pricing: {
        Row: {
          created_at: string
          id: string
          model_key: string
          notes: string | null
          price_brl_per_credit: number | null
          price_credits_per_second: number
          resolution: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model_key: string
          notes?: string | null
          price_brl_per_credit?: number | null
          price_credits_per_second: number
          resolution: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          model_key?: string
          notes?: string | null
          price_brl_per_credit?: number | null
          price_credits_per_second?: number
          resolution?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      strategies: {
        Row: {
          company_id: string
          created_at: string
          id: string
          name: string | null
          observations: string | null
          period_end: string | null
          period_start: string | null
          status: string | null
          strategy_text: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          name?: string | null
          observations?: string | null
          period_end?: string | null
          period_start?: string | null
          status?: string | null
          strategy_text: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          name?: string | null
          observations?: string | null
          period_end?: string | null
          period_start?: string | null
          status?: string | null
          strategy_text?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strategies_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      super_admins: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      system_prompts: {
        Row: {
          created_at: string
          id: string
          prompt_content: string
          prompt_key: string
          prompt_title: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          prompt_content: string
          prompt_key: string
          prompt_title: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          prompt_content?: string
          prompt_key?: string
          prompt_title?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      systems_clients: {
        Row: {
          acquisition_campaign_id: string | null
          acquisition_market_id: string | null
          address: string | null
          city: string | null
          commercial_owner_id: string | null
          commercial_stage: string | null
          contact_cadence_days: number
          contact_name: string | null
          created_at: string
          created_by: string | null
          current_system: string | null
          email: string | null
          id: string
          last_contact_result: string | null
          lead_source: string | null
          lifecycle: string
          loss_reason: string | null
          market_id: string | null
          name: string
          next_action: string | null
          next_action_at: string | null
          notes: string | null
          onboarded_at: string | null
          parent_company_id: string
          phone: string | null
          plan: string | null
          segment: string | null
          state: string | null
          status: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquisition_campaign_id?: string | null
          acquisition_market_id?: string | null
          address?: string | null
          city?: string | null
          commercial_owner_id?: string | null
          commercial_stage?: string | null
          contact_cadence_days?: number
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          current_system?: string | null
          email?: string | null
          id?: string
          last_contact_result?: string | null
          lead_source?: string | null
          lifecycle?: string
          loss_reason?: string | null
          market_id?: string | null
          name: string
          next_action?: string | null
          next_action_at?: string | null
          notes?: string | null
          onboarded_at?: string | null
          parent_company_id: string
          phone?: string | null
          plan?: string | null
          segment?: string | null
          state?: string | null
          status?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          acquisition_campaign_id?: string | null
          acquisition_market_id?: string | null
          address?: string | null
          city?: string | null
          commercial_owner_id?: string | null
          commercial_stage?: string | null
          contact_cadence_days?: number
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          current_system?: string | null
          email?: string | null
          id?: string
          last_contact_result?: string | null
          lead_source?: string | null
          lifecycle?: string
          loss_reason?: string | null
          market_id?: string | null
          name?: string
          next_action?: string | null
          next_action_at?: string | null
          notes?: string | null
          onboarded_at?: string | null
          parent_company_id?: string
          phone?: string | null
          plan?: string | null
          segment?: string | null
          state?: string | null
          status?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "systems_clients_acquisition_campaign_id_fkey"
            columns: ["acquisition_campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "systems_clients_acquisition_market_id_fkey"
            columns: ["acquisition_market_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaign_markets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "systems_clients_commercial_owner_id_fkey"
            columns: ["commercial_owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "systems_clients_market_id_fkey"
            columns: ["market_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaign_markets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "systems_clients_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_companies: {
        Row: {
          brand_auxiliary_color: string | null
          brand_font: string | null
          brand_highlight_color: string | null
          brand_primary_color: string | null
          brand_secondary_color: string | null
          brand_secondary_font: string | null
          brand_text_color: string | null
          cep: string | null
          city: string | null
          cnpj_cpf: string | null
          commercial_phone: string | null
          complement: string | null
          contact_cadence_days: number
          content_requirements: string | null
          corporate_email: string | null
          created_at: string | null
          default_work_area: Database["public"]["Enums"]["work_area"] | null
          email: string | null
          fantasy_name: string | null
          has_mascot: boolean
          id: string
          logo_position: string | null
          logo_size: string | null
          logo_url: string | null
          mascot_description: string | null
          mascot_url: string | null
          name: string
          neighborhood: string | null
          number: string | null
          phone: string | null
          products_services: string | null
          responsible_cpf: string | null
          sector: string | null
          size: string | null
          state: string | null
          street: string | null
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          brand_auxiliary_color?: string | null
          brand_font?: string | null
          brand_highlight_color?: string | null
          brand_primary_color?: string | null
          brand_secondary_color?: string | null
          brand_secondary_font?: string | null
          brand_text_color?: string | null
          cep?: string | null
          city?: string | null
          cnpj_cpf?: string | null
          commercial_phone?: string | null
          complement?: string | null
          contact_cadence_days?: number
          content_requirements?: string | null
          corporate_email?: string | null
          created_at?: string | null
          default_work_area?: Database["public"]["Enums"]["work_area"] | null
          email?: string | null
          fantasy_name?: string | null
          has_mascot?: boolean
          id?: string
          logo_position?: string | null
          logo_size?: string | null
          logo_url?: string | null
          mascot_description?: string | null
          mascot_url?: string | null
          name: string
          neighborhood?: string | null
          number?: string | null
          phone?: string | null
          products_services?: string | null
          responsible_cpf?: string | null
          sector?: string | null
          size?: string | null
          state?: string | null
          street?: string | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          brand_auxiliary_color?: string | null
          brand_font?: string | null
          brand_highlight_color?: string | null
          brand_primary_color?: string | null
          brand_secondary_color?: string | null
          brand_secondary_font?: string | null
          brand_text_color?: string | null
          cep?: string | null
          city?: string | null
          cnpj_cpf?: string | null
          commercial_phone?: string | null
          complement?: string | null
          contact_cadence_days?: number
          content_requirements?: string | null
          corporate_email?: string | null
          created_at?: string | null
          default_work_area?: Database["public"]["Enums"]["work_area"] | null
          email?: string | null
          fantasy_name?: string | null
          has_mascot?: boolean
          id?: string
          logo_position?: string | null
          logo_size?: string | null
          logo_url?: string | null
          mascot_description?: string | null
          mascot_url?: string | null
          name?: string
          neighborhood?: string | null
          number?: string | null
          phone?: string | null
          products_services?: string | null
          responsible_cpf?: string | null
          sector?: string | null
          size?: string | null
          state?: string | null
          street?: string | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_companies_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          cnpj_cpf: string | null
          created_at: string | null
          email: string | null
          finance_access_password_hash: string | null
          finance_default_usd_rate: number | null
          finance_default_usd_rate_enc: string | null
          finance_monthly_budget_brl: number | null
          finance_monthly_budget_brl_enc: string | null
          hierarchy_level: number | null
          hierarchy_path: string | null
          id: string
          metadata: Json | null
          name: string
          parent_id: string | null
          phone: string | null
          settings: Json | null
          slug: string
          status: string | null
          tenant_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cnpj_cpf?: string | null
          created_at?: string | null
          email?: string | null
          finance_access_password_hash?: string | null
          finance_default_usd_rate?: number | null
          finance_default_usd_rate_enc?: string | null
          finance_monthly_budget_brl?: number | null
          finance_monthly_budget_brl_enc?: string | null
          hierarchy_level?: number | null
          hierarchy_path?: string | null
          id?: string
          metadata?: Json | null
          name: string
          parent_id?: string | null
          phone?: string | null
          settings?: Json | null
          slug: string
          status?: string | null
          tenant_type: string
          updated_at?: string | null
        }
        Update: {
          cnpj_cpf?: string | null
          created_at?: string | null
          email?: string | null
          finance_access_password_hash?: string | null
          finance_default_usd_rate?: number | null
          finance_default_usd_rate_enc?: string | null
          finance_monthly_budget_brl?: number | null
          finance_monthly_budget_brl_enc?: string | null
          hierarchy_level?: number | null
          hierarchy_path?: string | null
          id?: string
          metadata?: Json | null
          name?: string
          parent_id?: string | null
          phone?: string | null
          settings?: Json | null
          slug?: string
          status?: string | null
          tenant_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenants_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_area_schedules: {
        Row: {
          created_at: string
          end_time: string
          id: string
          start_time: string
          tenant_id: string
          updated_at: string
          user_id: string
          weekday: number
          work_area: Database["public"]["Enums"]["work_area"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_time: string
          id?: string
          start_time: string
          tenant_id: string
          updated_at?: string
          user_id: string
          weekday: number
          work_area: Database["public"]["Enums"]["work_area"]
        }
        Update: {
          created_at?: string
          end_time?: string
          id?: string
          start_time?: string
          tenant_id?: string
          updated_at?: string
          user_id?: string
          weekday?: number
          work_area?: Database["public"]["Enums"]["work_area"]
        }
        Relationships: []
      }
      user_column_permissions: {
        Row: {
          can_view: boolean
          created_at: string
          id: string
          status_id: string
          tenant_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_view?: boolean
          created_at?: string
          id?: string
          status_id: string
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_view?: boolean
          created_at?: string
          id?: string
          status_id?: string
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_column_permissions_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "pipeline_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_column_permissions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_hub_permissions: {
        Row: {
          can_access: boolean
          created_at: string
          hub_section: string
          id: string
          tenant_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_access?: boolean
          created_at?: string
          hub_section: string
          id?: string
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_access?: boolean
          created_at?: string
          hub_section?: string
          id?: string
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_hub_permissions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_late_notification_settings: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          tenant_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          tenant_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          tenant_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_late_notification_settings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          can_create_demands: boolean
          created_at: string | null
          finance_access: boolean
          finance_tools_access: boolean
          id: string
          manager_work_area: Database["public"]["Enums"]["work_area"] | null
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_create_demands?: boolean
          created_at?: string | null
          finance_access?: boolean
          finance_tools_access?: boolean
          id?: string
          manager_work_area?: Database["public"]["Enums"]["work_area"] | null
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          user_id: string
        }
        Update: {
          can_create_demands?: boolean
          created_at?: string | null
          finance_access?: boolean
          finance_tools_access?: boolean
          id?: string
          manager_work_area?: Database["public"]["Enums"]["work_area"] | null
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      video_references: {
        Row: {
          attributes: NonNullable<Json>
          client_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          extra_image_urls: string[]
          id: string
          kind: string
          logo_variant: string | null
          name: string
          primary_image_url: string | null
          restrictions: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attributes?: NonNullable<Json>
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          extra_image_urls?: string[]
          id?: string
          kind: string
          logo_variant?: string | null
          name: string
          primary_image_url?: string | null
          restrictions?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          attributes?: NonNullable<Json>
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          extra_image_urls?: string[]
          id?: string
          kind?: string
          logo_variant?: string | null
          name?: string
          primary_image_url?: string | null
          restrictions?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_references_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_references_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      visual_identity_presets: {
        Row: {
          auxiliary_color: string | null
          company_id: string
          created_at: string
          font_name: string | null
          highlight_color: string | null
          id: string
          is_active: boolean
          name: string
          primary_color: string | null
          secondary_color: string | null
          secondary_font: string | null
          tenant_id: string
          text_color: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auxiliary_color?: string | null
          company_id: string
          created_at?: string
          font_name?: string | null
          highlight_color?: string | null
          id?: string
          is_active?: boolean
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          secondary_font?: string | null
          tenant_id: string
          text_color?: string | null
          updated_at?: string
        }
        Update: {
          auxiliary_color?: string | null
          company_id?: string
          created_at?: string
          font_name?: string | null
          highlight_color?: string | null
          id?: string
          is_active?: boolean
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          secondary_font?: string | null
          tenant_id?: string
          text_color?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "visual_identity_presets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visual_identity_presets_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      v_demand_stage_misalignment: {
        Row: {
          archived_at: string | null
          assigned_to: string | null
          client_id: string | null
          current_function_key: string | null
          demand_id: string | null
          demand_type_key: string | null
          tenant_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          assigned_to?: string | null
          client_id?: string | null
          current_function_key?: string | null
          demand_id?: string | null
          demand_type_key?: string | null
          tenant_id?: string | null
          title?: string | null
        }
        Update: {
          archived_at?: string | null
          assigned_to?: string | null
          client_id?: string | null
          current_function_key?: string | null
          demand_id?: string | null
          demand_type_key?: string | null
          tenant_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "demands_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "demands_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      apply_bulk_allocation_atomic_v1: {
        Args: { p_payload: Json }
        Returns: Json
      }
      audit_demand_flow_states: {
        Args: { _tenant_id?: string }
        Returns: {
          assigned_to: string
          current_function_key: string
          demand_id: string
          demand_type_key: string
          origin: string
          problem: string
          tenant_id: string
          title: string
          work_area: Database["public"]["Enums"]["work_area"]
        }[]
      }
      auto_release_next_for_user: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: number
      }
      bulk_admin_stage_allowed: {
        Args: {
          _current_key: string
          _demand_type_key: string
          _next_key: string
          _origin: string
          _tenant_id: string
          _work_area: Database["public"]["Enums"]["work_area"]
        }
        Returns: boolean
      }
      can_create_demands: { Args: { _tenant_id: string }; Returns: boolean }
      can_create_tenant: { Args: { _user_id: string }; Returns: boolean }
      can_manage_release_queue: {
        Args: { _tenant_id: string }
        Returns: boolean
      }
      change_demand_type_and_stage: {
        Args: {
          p_demand_id: string
          p_expected_assigned_to: string
          p_expected_function_key: string
          p_expected_type_key: string
          p_next_assigned_to: string
          p_next_function_key: string
          p_next_type_key: string
          p_next_type_label?: string
        }
        Returns: Json
      }
      create_demand_from_template: {
        Args: {
          p_channel?: string
          p_client_id: string
          p_demand_type?: string
          p_description?: string
          p_due_date?: string
          p_period_plan_id?: string
          p_pipeline_id?: string
          p_publish_date?: string
          p_status_id?: string
          p_template_id?: string
          p_title?: string
        }
        Returns: Json
      }
      create_finance_one_off: {
        Args: {
          _amount_brl?: number
          _amount_mode?: string
          _amount_original?: number
          _card_item_id?: string
          _category?: string
          _competence_month: string
          _cost_center: string
          _currency: string
          _date?: string
          _exchange_rate?: number
          _kind: string
          _link?: string
          _name: string
          _notes?: string
          _parent_item_id?: string
          _payment_method?: string
          _purpose?: string
          _tenant_id: string
        }
        Returns: Json
      }
      create_manual_demand_atomic: { Args: { p_payload: Json }; Returns: Json }
      debug_tenant_creation: { Args: { _user_id: string }; Returns: Json }
      delete_finance_erroneous_one_off: {
        Args: {
          _item_id: string
          _reason: string
          _replacement_occurrence_id?: string
        }
        Returns: Json
      }
      delete_finance_item_safe: { Args: { _item_id: string }; Returns: Json }
      delete_finance_occurrence_safe: {
        Args: { _occurrence_id: string }
        Returns: Json
      }
      demand_flow_sequence: {
        Args: {
          _demand_type_key: string
          _origin?: string
          _tenant_id: string
          _work_area?: Database["public"]["Enums"]["work_area"]
        }
        Returns: {
          function_key: string
          seq_position: number
        }[]
      }
      demand_stage_is_valid: {
        Args: {
          _demand_type_key: string
          _function_key: string
          _origin: string
          _tenant_id: string
          _work_area: Database["public"]["Enums"]["work_area"]
        }
        Returns: boolean
      }
      demand_stages_done_by_user: {
        Args: { _demand_id: string; _user_id: string }
        Returns: string[]
      }
      ensure_commercial_voice_call_touchpoint: {
        Args: { p_summary: string; p_voice_call_id: string }
        Returns: string
      }
      finance_access_scope: { Args: { _tenant_id: string }; Returns: string }
      finance_convert_occurrence_to_card_charge: {
        Args: { _charge_date: string; _occurrence_id: string }
        Returns: string
      }
      finance_correct_occurrence: {
        Args: { _occurrence_id: string; _patch: Json }
        Returns: string
      }
      finance_correct_paid_statement_date: {
        Args: { _occurrence_id: string; _paid_date: string }
        Returns: Json
      }
      finance_create_supplemental_occurrence: {
        Args: {
          _amount_brl?: number
          _amount_original?: number
          _card_item_id_snapshot?: string
          _currency?: string
          _entry_role: string
          _exchange_rate?: number
          _fact_date: string
          _item_id: string
          _observations?: string
          _payment_method_snapshot?: string
        }
        Returns: string
      }
      finance_encryption_health: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      finance_freeze_statement_components: {
        Args: { _components?: Json; _statement_occurrence_id: string }
        Returns: Json
      }
      finance_item_delete_decision: {
        Args: { _item_id: string }
        Returns: Json
      }
      finance_password_status: { Args: { _tenant_id: string }; Returns: Json }
      finance_pay_payment_batch: {
        Args: { _batch_id: string; _paid_at?: string }
        Returns: undefined
      }
      finance_read_item_values: {
        Args: { _tenant_id: string }
        Returns: {
          card_limit_brl: number
          default_amount_brl: number
          default_amount_original: number
          default_exchange_rate: number
          id: string
        }[]
      }
      finance_read_item_versions: {
        Args: { _tenant_id: string }
        Returns: {
          active: boolean
          amount_mode: string
          bank_name: string
          card_item_id: string
          card_last4: string
          card_limit_brl: number
          category: string
          charge_day: number
          cost_center: string
          currency: string
          default_amount_brl: number
          default_amount_original: number
          default_exchange_rate: number
          due_day: number
          effective_from: string
          installment_count: number
          installment_start_date: string
          item_id: string
          kind: string
          link: string
          name: string
          notes: string
          parent_item_id: string
          payment_method: string
          purpose: string
          recurrence_anchor_date: string
          recurrence_day_of_month: number
          recurrence_interval: number
          recurrence_interval_months: number
          recurrence_start_date: string
          recurrence_type: string
          recurrence_weekday: number
          statement_closing_day: number
          statement_due_day: number
          subscription_date: string
          supplemental_entry_kind: string
          supports_supplemental_entries: boolean
          version_id: string
        }[]
      }
      finance_read_items_for_competence: {
        Args: { _competence: string; _tenant_id: string }
        Returns: {
          active: boolean
          amount_mode: string
          bank_name: string
          card_item_id: string
          card_last4: string
          card_limit_brl: number
          category: string
          charge_day: number
          cost_center: string
          created_at: string
          currency: string
          default_amount_brl: number
          default_amount_original: number
          default_exchange_rate: number
          due_day: number
          id: string
          installment_count: number
          installment_start_date: string
          kind: string
          link: string
          name: string
          notes: string
          parent_item_id: string
          payment_method: string
          purpose: string
          recurrence_anchor_date: string
          recurrence_day_of_month: number
          recurrence_interval: number
          recurrence_interval_months: number
          recurrence_start_date: string
          recurrence_type: string
          recurrence_weekday: number
          statement_closing_day: number
          statement_due_day: number
          statement_label: string
          subscription_date: string
          supplemental_entry_kind: string
          supports_supplemental_entries: boolean
          tenant_id: string
          updated_at: string
        }[]
      }
      finance_read_occurrence_values: {
        Args: { _from?: string; _tenant_id: string; _to?: string }
        Returns: {
          amount_brl: number
          amount_original: number
          exchange_rate: number
          id: string
          iof_amount_brl: number
          paid_amount_brl: number
        }[]
      }
      finance_read_tenant_values: {
        Args: { _tenant_id: string }
        Returns: {
          finance_default_usd_rate: number
          finance_monthly_budget_brl: number
        }[]
      }
      finance_restore_occurrence: {
        Args: { _occurrence_id: string }
        Returns: boolean
      }
      finance_set_recurrence_future: {
        Args: {
          _anchor_date?: string
          _day_of_month?: number
          _effective_from: string
          _frequency: string
          _interval?: number
          _item_id: string
          _weekday?: number
        }
        Returns: string
      }
      finance_skip_occurrence: {
        Args: { _item_id: string; _reason?: string; _scheduled_date: string }
        Returns: string
      }
      finance_statement_cycles: {
        Args: { _competence_month: string; _tenant_id: string }
        Returns: {
          card_id: string
          closing_date_is_actual: boolean
          competence_month: string
          cycle_end: string
          cycle_start: string
        }[]
      }
      finance_tools_item_allowed: {
        Args: { _item_id: string; _tenant_id: string }
        Returns: boolean
      }
      finance_unpay_payment_batch: {
        Args: { _batch_id: string }
        Returns: undefined
      }
      finance_update_statement_closure: {
        Args: {
          _amount_brl?: number
          _iof_brl?: number
          _occurrence_id: string
        }
        Returns: Json
      }
      finance_void_paid_direct_occurrence: {
        Args: { _confirmation: string; _occurrence_id: string; _reason: string }
        Returns: Json
      }
      generate_demand_fingerprint: {
        Args: { p_channel: string; p_demand_type: string; p_title: string }
        Returns: string
      }
      generate_invitation_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_area_type_stage_options_v1: {
        Args: {
          _current_type_key?: string
          _current_type_label?: string
          _origin?: string
          _tenant_id: string
          _work_area: Database["public"]["Enums"]["work_area"]
        }
        Returns: Json
      }
      get_client_demand_suggestions: {
        Args: { p_client_id: string; p_limit?: number }
        Returns: Json
      }
      get_contextual_planning_input: {
        Args: {
          p_client_id: string
          p_period_end: string
          p_period_start: string
        }
        Returns: Json
      }
      get_flow_ui_context_v1: {
        Args: { p_demand_id: string; p_tenant_id: string; p_work_area: string }
        Returns: Json
      }
      get_stage_routing_candidates_v1: {
        Args: {
          p_client_id: string
          p_exclude_user_ids?: string[]
          p_function_key: string
          p_tenant_id: string
          p_work_area: string
        }
        Returns: {
          full_name: string
          load_count: number
          preferred: boolean
          priority: number
          user_id: string
        }[]
      }
      get_systems_commercial_workspace_v1: {
        Args: { p_company_id?: string; p_tenant_id: string }
        Returns: Json
      }
      get_tenant_descendants: {
        Args: { _tenant_id: string }
        Returns: {
          id: string
          level: number
          name: string
          tenant_type: string
        }[]
      }
      get_tenant_hierarchy: {
        Args: { _tenant_id: string }
        Returns: {
          id: string
          level: number
          name: string
          tenant_type: string
        }[]
      }
      get_user_role_in_tenant: {
        Args: { _tenant_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_user_tenant: { Args: { _user_id: string }; Returns: string }
      get_user_tenant_ids: { Args: { _user_id: string }; Returns: string[] }
      has_finance_access: { Args: { _tenant_id: string }; Returns: boolean }
      has_finance_tools_access: {
        Args: { _tenant_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      inactivate_finance_item_safe: {
        Args: { _item_id: string }
        Returns: Json
      }
      initialize_default_pipeline: {
        Args: { p_tenant_id: string }
        Returns: Json
      }
      is_agency_admin: { Args: { _tenant_id: string }; Returns: boolean }
      is_client_facing_function: { Args: { _key: string }; Returns: boolean }
      is_release_queue_enabled: {
        Args: { _tenant_id: string }
        Returns: boolean
      }
      is_review_function: { Args: { _key: string }; Returns: boolean }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      list_finance_safe_card_statement_status: {
        Args: { _competence_month: string; _tenant_id: string }
        Returns: {
          card_id: string
          competence_month: string
          due_date: string
          paid: boolean
          paid_at: string
        }[]
      }
      list_finance_safe_cards: {
        Args: { _tenant_id: string }
        Returns: {
          bank_name: string
          card_last4: string
          id: string
          statement_closing_day: number
          statement_due_day: number
        }[]
      }
      pay_finance_statement: {
        Args: {
          _occurrence_id: string
          _paid_amount_brl?: number
          _paid_at?: string
        }
        Returns: Json
      }
      pay_finance_statement_reconciled: {
        Args: {
          _iof_brl?: number
          _occurrence_id: string
          _paid_amount_brl?: number
          _paid_at?: string
          _statement_amount_brl?: number
          _usd_components?: Json
        }
        Returns: Json
      }
      record_demand_feedback: {
        Args: {
          p_demand_id: string
          p_event_type: Database["public"]["Enums"]["demand_feedback_event_type"]
        }
        Returns: Json
      }
      refresh_client_templates: { Args: { p_client_id: string }; Returns: Json }
      repair_demand_flow_states: {
        Args: { _dry_run?: boolean; _tenant_id: string }
        Returns: Json
      }
      request_can_access_tenant_v1: {
        Args: { _tenant_id: string }
        Returns: boolean
      }
      resolve_function_for_assignee:
        | {
            Args: {
              _current_key: string
              _demand_type_key: string
              _tenant_id: string
              _user_id: string
            }
            Returns: string
          }
        | {
            Args: {
              _current_key: string
              _demand_type_key: string
              _tenant_id: string
              _user_id: string
              _work_area?: Database["public"]["Enums"]["work_area"]
            }
            Returns: string
          }
        | {
            Args: {
              _current_key: string
              _demand_type_key: string
              _origin: string
              _tenant_id: string
              _user_id: string
              _work_area: Database["public"]["Enums"]["work_area"]
            }
            Returns: string
          }
      resolve_function_for_assignee_admin: {
        Args: {
          _current_key: string
          _demand_id?: string
          _demand_type_key: string
          _origin: string
          _tenant_id: string
          _user_id: string
          _work_area: Database["public"]["Enums"]["work_area"]
        }
        Returns: string
      }
      resolve_initial_function: {
        Args: {
          _demand_type_key: string
          _origin?: string
          _tenant_id: string
          _work_area?: Database["public"]["Enums"]["work_area"]
        }
        Returns: string
      }
      resolve_operational_status_for_transition_v1: {
        Args: { _assignee_id?: string; _pipeline_id: string }
        Returns: string
      }
      resolve_valid_assignee_for_stage: {
        Args: {
          _demand_id?: string
          _demand_type_key?: string
          _exclude_user?: string
          _function_key: string
          _origin?: string
          _prefer_user?: string
          _tenant_id: string
          _work_area: Database["public"]["Enums"]["work_area"]
        }
        Returns: string
      }
      resolve_valid_stage_for_assignee: {
        Args: {
          _administrative?: boolean
          _current_key: string
          _demand_id?: string
          _demand_type_key: string
          _direction?: string
          _origin: string
          _tenant_id: string
          _user_id: string
          _work_area: Database["public"]["Enums"]["work_area"]
        }
        Returns: string
      }
      save_finance_statement_usd_iof_draft: {
        Args: {
          _iof_brl: number
          _occurrence_id: string
          _usd_components: Json
        }
        Returns: Json
      }
      save_finance_statement_usd_reconciliation_draft: {
        Args: { _occurrence_id: string; _usd_components?: Json }
        Returns: Json
      }
      save_finance_statement_values_draft: {
        Args: {
          _iof_brl: number
          _occurrence_id: string
          _usd_components: Json
        }
        Returns: Json
      }
      set_finance_password: {
        Args: { _password: string; _tenant_id: string }
        Returns: Json
      }
      set_finance_settings: {
        Args: {
          _default_usd_rate: number
          _monthly_budget_brl: number
          _tenant_id: string
        }
        Returns: Json
      }
      set_paid_finance_statement_iof: {
        Args: { _iof_brl: number; _occurrence_id: string }
        Returns: Json
      }
      set_release_queue_config: {
        Args: { _enabled: boolean; _limit: number; _tenant_id: string }
        Returns: Json
      }
      set_team_member_avatar: {
        Args: { _avatar_url: string; _target_user_id: string }
        Returns: undefined
      }
      storage_path_access_allowed: {
        Args: { _object_name: string }
        Returns: boolean
      }
      transition_demand_v2: { Args: { p_payload: Json }; Returns: Json }
      use_invitation: {
        Args: { _code: string; _user_id: string }
        Returns: Json
      }
      user_can_hold_function: {
        Args: {
          _function_key: string
          _tenant_id: string
          _user_id: string
          _work_area?: Database["public"]["Enums"]["work_area"]
        }
        Returns: boolean
      }
      user_has_tenant_access: {
        Args: { _tenant_id: string; _user_id: string }
        Returns: boolean
      }
      verify_finance_password: {
        Args: { _password: string; _tenant_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "agency_admin"
        | "agency_user"
        | "client_admin"
        | "client_user"
        | "subclient_user"
        | "agency_manager"
      demand_feedback_event_type:
        | "deleted"
        | "archived_without_publish"
        | "published"
        | "rescheduled"
        | "created"
        | "scheduled"
      work_area: "midia" | "sistemas"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "super_admin",
        "agency_admin",
        "agency_user",
        "client_admin",
        "client_user",
        "subclient_user",
        "agency_manager",
      ],
      demand_feedback_event_type: [
        "deleted",
        "archived_without_publish",
        "published",
        "rescheduled",
        "created",
        "scheduled",
      ],
      work_area: ["midia", "sistemas"],
    },
  },
} as const
