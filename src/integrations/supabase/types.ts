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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          checklist: string[]
          created_at: string
          deadline: string | null
          id: string
          notes: string
          round: string
          status: string
          university_id: string
          university_name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          checklist?: string[]
          created_at?: string
          deadline?: string | null
          id?: string
          notes?: string
          round?: string
          status?: string
          university_id: string
          university_name?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          checklist?: string[]
          created_at?: string
          deadline?: string | null
          id?: string
          notes?: string
          round?: string
          status?: string
          university_id?: string
          university_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      essay_evaluations: {
        Row: {
          actionable_steps: Json
          created_at: string
          essay_text: string
          grammar_score: number
          id: string
          model: string
          overall_score: number
          prompt_topic: string
          strengths: Json
          structure_score: number
          summary: string
          updated_at: string
          user_id: string
          weaknesses: Json
        }
        Insert: {
          actionable_steps?: Json
          created_at?: string
          essay_text: string
          grammar_score?: number
          id?: string
          model?: string
          overall_score?: number
          prompt_topic?: string
          strengths?: Json
          structure_score?: number
          summary?: string
          updated_at?: string
          user_id: string
          weaknesses?: Json
        }
        Update: {
          actionable_steps?: Json
          created_at?: string
          essay_text?: string
          grammar_score?: number
          id?: string
          model?: string
          overall_score?: number
          prompt_topic?: string
          strengths?: Json
          structure_score?: number
          summary?: string
          updated_at?: string
          user_id?: string
          weaknesses?: Json
        }
        Relationships: []
      }
      student_profiles: {
        Row: {
          country: string
          created_at: string
          difficulty: string
          extracurricular: string
          first_name: string
          gpa: string
          gpa_scale: string
          id: string
          income: string
          last_name: string
          major: string
          needs_aid: string
          no_tests: boolean
          regions: Json
          tests: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          country?: string
          created_at?: string
          difficulty?: string
          extracurricular?: string
          first_name?: string
          gpa?: string
          gpa_scale?: string
          id?: string
          income?: string
          last_name?: string
          major?: string
          needs_aid?: string
          no_tests?: boolean
          regions?: Json
          tests?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          country?: string
          created_at?: string
          difficulty?: string
          extracurricular?: string
          first_name?: string
          gpa?: string
          gpa_scale?: string
          id?: string
          income?: string
          last_name?: string
          major?: string
          needs_aid?: string
          no_tests?: boolean
          regions?: Json
          tests?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      student_stories: {
        Row: {
          activities: string
          admit_year: number | null
          consent_publish: boolean
          created_at: string
          display_name: string
          essay_text: string
          id: string
          major: string
          status: string
          university: string
          updated_at: string
          user_id: string
        }
        Insert: {
          activities?: string
          admit_year?: number | null
          consent_publish?: boolean
          created_at?: string
          display_name?: string
          essay_text?: string
          id?: string
          major?: string
          status?: string
          university?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          activities?: string
          admit_year?: number | null
          consent_publish?: boolean
          created_at?: string
          display_name?: string
          essay_text?: string
          id?: string
          major?: string
          status?: string
          university?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      transcripts: {
        Row: {
          created_at: string
          file_name: string
          id: string
          size_bytes: number
          storage_path: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          file_name: string
          id?: string
          size_bytes?: number
          storage_path: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          id?: string
          size_bytes?: number
          storage_path?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      university_favorites: {
        Row: {
          created_at: string
          id: string
          university_id: string
          university_name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          university_id: string
          university_name?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          university_id?: string
          university_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
