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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      attendance: {
        Row: {
          att_date: string
          check_in: string | null
          check_out: string | null
          employee_id: string
          id: string
          notes: string
          overtime_hours: number
          status: string
        }
        ComputedFields: never
        Insert: {
          att_date?: string
          check_in?: string | null
          check_out?: string | null
          employee_id: string
          id?: string
          notes?: string
          overtime_hours?: number
          status?: string
        }
        Update: {
          att_date?: string
          check_in?: string | null
          check_out?: string | null
          employee_id?: string
          id?: string
          notes?: string
          overtime_hours?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          changed_by: string | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_by?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          changed_by?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      bank_accounts: {
        Row: {
          account_id: string
          account_number: string
          account_type: string
          active: boolean
          bank_name: string
          currency_code: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          account_number?: string
          account_type?: string
          active?: boolean
          bank_name?: string
          currency_code?: string
          id?: string
          name: string
        }
        Update: {
          account_id?: string
          account_number?: string
          account_type?: string
          active?: boolean
          bank_name?: string
          currency_code?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_accounts_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_accounts_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
        ]
      }
      chart_of_accounts: {
        Row: {
          active: boolean
          code: string
          description: string
          id: string
          is_system: boolean
          name: string
          type: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          description?: string
          id?: string
          is_system?: boolean
          name: string
          type: string
        }
        Update: {
          active?: boolean
          code?: string
          description?: string
          id?: string
          is_system?: boolean
          name?: string
          type?: string
        }
        Relationships: []
      }
      commodities: {
        Row: {
          active: boolean
          average_cost: number
          category: string
          condition: string
          created_at: string
          description: string
          grade: string
          holding_days: number
          id: string
          min_stock_level: number
          name: string
          purchase_price: number
          quality_class: string
          quality_specs: string
          selling_currency: string
          selling_price: number
          size: string
          sku: string
          species: string
          storage_requirements: string
          unit: string
          weight_category: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          average_cost?: number
          category?: string
          condition?: string
          created_at?: string
          description?: string
          grade?: string
          holding_days?: number
          id?: string
          min_stock_level?: number
          name: string
          purchase_price?: number
          quality_class?: string
          quality_specs?: string
          selling_currency?: string
          selling_price?: number
          size?: string
          sku: string
          species?: string
          storage_requirements?: string
          unit?: string
          weight_category?: string
        }
        Update: {
          active?: boolean
          average_cost?: number
          category?: string
          condition?: string
          created_at?: string
          description?: string
          grade?: string
          holding_days?: number
          id?: string
          min_stock_level?: number
          name?: string
          purchase_price?: number
          quality_class?: string
          quality_specs?: string
          selling_currency?: string
          selling_price?: number
          size?: string
          sku?: string
          species?: string
          storage_requirements?: string
          unit?: string
          weight_category?: string
        }
        Relationships: []
      }
      commodity_grades: {
        Row: {
          applies_to: string
          attribute: string
          id: string
          sort_order: number
          value: string
        }
        ComputedFields: never
        Insert: {
          applies_to?: string
          attribute: string
          id?: string
          sort_order?: number
          value: string
        }
        Update: {
          applies_to?: string
          attribute?: string
          id?: string
          sort_order?: number
          value?: string
        }
        Relationships: []
      }
      company_settings: {
        Row: {
          address: string
          base_currency: string
          demo_mode: boolean
          email: string
          id: number
          logo_path: string | null
          name: string
          ntn: string
          phone: string
          tagline: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          base_currency?: string
          demo_mode?: boolean
          email?: string
          id?: number
          logo_path?: string | null
          name?: string
          ntn?: string
          phone?: string
          tagline?: string
          updated_at?: string
        }
        Update: {
          address?: string
          base_currency?: string
          demo_mode?: boolean
          email?: string
          id?: number
          logo_path?: string | null
          name?: string
          ntn?: string
          phone?: string
          tagline?: string
          updated_at?: string
        }
        Relationships: []
      }
      countries: {
        Row: {
          active: boolean
          code: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code?: string
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          code?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      currencies: {
        Row: {
          active: boolean
          code: string
          is_base: boolean
          name: string
          symbol: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          is_base?: boolean
          name: string
          symbol?: string
        }
        Update: {
          active?: boolean
          code?: string
          is_base?: boolean
          name?: string
          symbol?: string
        }
        Relationships: []
      }
      customer_communications: {
        Row: {
          channel: string
          comm_date: string
          created_at: string
          created_by: string | null
          customer_id: string
          id: string
          subject: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          comm_date?: string
          created_at?: string
          created_by?: string | null
          customer_id: string
          id?: string
          subject?: string
          summary?: string
        }
        Update: {
          channel?: string
          comm_date?: string
          created_at?: string
          created_by?: string | null
          customer_id?: string
          id?: string
          subject?: string
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_communications_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_communications_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "v_customer_summary"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      customer_payments: {
        Row: {
          amount: number
          amount_pkr: number
          bank_account_id: string
          created_at: string
          created_by: string | null
          currency_code: string
          customer_id: string
          exchange_rate: number
          fx_gain_loss: number
          id: string
          invoice_id: string | null
          journal_entry_id: string | null
          method: string
          payment_date: string
          receipt_number: string
          reference: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_pkr: number
          bank_account_id: string
          created_at?: string
          created_by?: string | null
          currency_code: string
          customer_id: string
          exchange_rate: number
          fx_gain_loss?: number
          id?: string
          invoice_id?: string | null
          journal_entry_id?: string | null
          method?: string
          payment_date: string
          receipt_number: string
          reference?: string
        }
        Update: {
          amount?: number
          amount_pkr?: number
          bank_account_id?: string
          created_at?: string
          created_by?: string | null
          currency_code?: string
          customer_id?: string
          exchange_rate?: number
          fx_gain_loss?: number
          id?: string
          invoice_id?: string | null
          journal_entry_id?: string | null
          method?: string
          payment_date?: string
          receipt_number?: string
          reference?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_payments_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_payments_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "customer_payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "v_customer_summary"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "customer_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_payments_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          active: boolean
          address: string
          category: string
          code: string
          company_name: string
          contact_person: string
          country_id: string | null
          created_at: string
          currency_code: string
          email: string
          id: string
          notes: string
          payment_terms_days: number
          phone: string
          preferred_commodities: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string
          category?: string
          code?: string
          company_name: string
          contact_person?: string
          country_id?: string | null
          created_at?: string
          currency_code?: string
          email?: string
          id?: string
          notes?: string
          payment_terms_days?: number
          phone?: string
          preferred_commodities?: string
        }
        Update: {
          active?: boolean
          address?: string
          category?: string
          code?: string
          company_name?: string
          contact_person?: string
          country_id?: string | null
          created_at?: string
          currency_code?: string
          email?: string
          id?: string
          notes?: string
          payment_terms_days?: number
          phone?: string
          preferred_commodities?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customers_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
        ]
      }
      deduction_rules: {
        Row: {
          active: boolean
          basis: string
          calc_type: string
          id: string
          min_salary: number
          name: string
          value: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          basis?: string
          calc_type?: string
          id?: string
          min_salary?: number
          name: string
          value?: number
        }
        Update: {
          active?: boolean
          basis?: string
          calc_type?: string
          id?: string
          min_salary?: number
          name?: string
          value?: number
        }
        Relationships: []
      }
      demo_data_loads: {
        Row: {
          id: string
          label: string
          loaded_at: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          label: string
          loaded_at?: string | null
        }
        Update: {
          id?: string
          label?: string
          loaded_at?: string | null
        }
        Relationships: []
      }
      departments: {
        Row: {
          active: boolean
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          id?: string
          name?: string
        }
        Relationships: []
      }
      doc_sequences: {
        Row: {
          doc_type: string
          label: string
          next_number: number
          padding: number
          prefix: string
        }
        ComputedFields: never
        Insert: {
          doc_type: string
          label: string
          next_number?: number
          padding?: number
          prefix: string
        }
        Update: {
          doc_type?: string
          label?: string
          next_number?: number
          padding?: number
          prefix?: string
        }
        Relationships: []
      }
      document_requirements: {
        Row: {
          commodity_category: string | null
          country_id: string | null
          doc_type: string
          id: string
          required: boolean
        }
        ComputedFields: never
        Insert: {
          commodity_category?: string | null
          country_id?: string | null
          doc_type: string
          id?: string
          required?: boolean
        }
        Update: {
          commodity_category?: string | null
          country_id?: string | null
          doc_type?: string
          id?: string
          required?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "document_requirements_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      drivers: {
        Row: {
          active: boolean
          full_name: string
          id: string
          license_no: string
          phone: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          full_name: string
          id?: string
          license_no?: string
          phone?: string
          vendor_id?: string | null
        }
        Update: {
          active?: boolean
          full_name?: string
          id?: string
          license_no?: string
          phone?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drivers_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "transport_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_documents: {
        Row: {
          doc_type: string
          employee_id: string
          file_name: string
          file_path: string
          id: string
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          doc_type?: string
          employee_id: string
          file_name: string
          file_path: string
          id?: string
          uploaded_at?: string
        }
        Update: {
          doc_type?: string
          employee_id?: string
          file_name?: string
          file_path?: string
          id?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_loans: {
        Row: {
          amount: number
          balance: number
          created_at: string
          employee_id: string
          id: string
          issue_date: string
          journal_entry_id: string | null
          loan_type: string
          monthly_installment: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance: number
          created_at?: string
          employee_id: string
          id?: string
          issue_date: string
          journal_entry_id?: string | null
          loan_type?: string
          monthly_installment: number
        }
        Update: {
          amount?: number
          balance?: number
          created_at?: string
          employee_id?: string
          id?: string
          issue_date?: string
          journal_entry_id?: string | null
          loan_type?: string
          monthly_installment?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_loans_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_loans_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          address: string
          allowances: number
          bank_account_no: string
          bank_name: string
          basic_salary: number
          cnic: string
          created_at: string
          department_id: string | null
          designation: string
          email: string
          emergency_contact_name: string
          emergency_contact_phone: string
          employee_code: string
          full_name: string
          id: string
          joining_date: string
          overtime_rate: number
          phone: string
          status: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          allowances?: number
          bank_account_no?: string
          bank_name?: string
          basic_salary?: number
          cnic?: string
          created_at?: string
          department_id?: string | null
          designation?: string
          email?: string
          emergency_contact_name?: string
          emergency_contact_phone?: string
          employee_code?: string
          full_name: string
          id?: string
          joining_date?: string
          overtime_rate?: number
          phone?: string
          status?: string
        }
        Update: {
          address?: string
          allowances?: number
          bank_account_no?: string
          bank_name?: string
          basic_salary?: number
          cnic?: string
          created_at?: string
          department_id?: string | null
          designation?: string
          email?: string
          emergency_contact_name?: string
          emergency_contact_phone?: string
          employee_code?: string
          full_name?: string
          id?: string
          joining_date?: string
          overtime_rate?: number
          phone?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "employees_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      exchange_rates: {
        Row: {
          currency_code: string
          id: string
          rate: number
          rate_date: string
        }
        ComputedFields: never
        Insert: {
          currency_code: string
          id?: string
          rate: number
          rate_date?: string
        }
        Update: {
          currency_code?: string
          id?: string
          rate?: number
          rate_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "exchange_rates_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
        ]
      }
      expenses: {
        Row: {
          account_id: string
          amount: number
          bank_account_id: string
          created_at: string
          created_by: string | null
          description: string
          expense_date: string
          expense_number: string
          id: string
          journal_entry_id: string | null
          payee: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount: number
          bank_account_id: string
          created_at?: string
          created_by?: string | null
          description?: string
          expense_date: string
          expense_number: string
          id?: string
          journal_entry_id?: string | null
          payee?: string
        }
        Update: {
          account_id?: string
          amount?: number
          bank_account_id?: string
          created_at?: string
          created_by?: string | null
          description?: string
          expense_date?: string
          expense_number?: string
          id?: string
          journal_entry_id?: string | null
          payee?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      export_order_items: {
        Row: {
          amount: number | null
          commodity_id: string
          export_order_id: string
          grade: string
          id: string
          packaging: string
          price_per_kg: number
          quantity_kg: number
        }
        ComputedFields: never
        Insert: {
          amount?: never
          commodity_id: string
          export_order_id: string
          grade?: string
          id?: string
          packaging?: string
          price_per_kg: number
          quantity_kg: number
        }
        Update: {
          amount?: never
          commodity_id?: string
          export_order_id?: string
          grade?: string
          id?: string
          packaging?: string
          price_per_kg?: number
          quantity_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "export_order_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "export_order_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "export_order_items_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "export_order_items_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
        ]
      }
      export_orders: {
        Row: {
          created_at: string
          created_by: string | null
          currency_code: string
          customer_id: string
          destination_country_id: string | null
          dispatched_at: string | null
          exchange_rate: number
          id: string
          notes: string
          order_date: string
          order_number: string
          payment_terms: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency_code?: string
          customer_id: string
          destination_country_id?: string | null
          dispatched_at?: string | null
          exchange_rate?: number
          id?: string
          notes?: string
          order_date?: string
          order_number?: string
          payment_terms?: string
          status?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency_code?: string
          customer_id?: string
          destination_country_id?: string | null
          dispatched_at?: string | null
          exchange_rate?: number
          id?: string
          notes?: string
          order_date?: string
          order_number?: string
          payment_terms?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "export_orders_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "export_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "export_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "v_customer_summary"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "export_orders_destination_country_id_fkey"
            columns: ["destination_country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_years: {
        Row: {
          end_date: string
          id: string
          is_current: boolean
          name: string
          start_date: string
        }
        ComputedFields: never
        Insert: {
          end_date: string
          id?: string
          is_current?: boolean
          name: string
          start_date: string
        }
        Update: {
          end_date?: string
          id?: string
          is_current?: boolean
          name?: string
          start_date?: string
        }
        Relationships: []
      }
      goods_receipt_items: {
        Row: {
          accepted_kg: number
          batch_id: string | null
          commodity_id: string
          goods_receipt_id: string
          grade: string
          id: string
          po_item_id: string | null
          rate_per_kg: number
          received_kg: number
          rejected_kg: number
        }
        ComputedFields: never
        Insert: {
          accepted_kg: number
          batch_id?: string | null
          commodity_id: string
          goods_receipt_id: string
          grade?: string
          id?: string
          po_item_id?: string | null
          rate_per_kg: number
          received_kg: number
          rejected_kg?: number
        }
        Update: {
          accepted_kg?: number
          batch_id?: string | null
          commodity_id?: string
          goods_receipt_id?: string
          grade?: string
          id?: string
          po_item_id?: string | null
          rate_per_kg?: number
          received_kg?: number
          rejected_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "goods_receipt_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "goods_receipt_items_goods_receipt_id_fkey"
            columns: ["goods_receipt_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_items_po_item_id_fkey"
            columns: ["po_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_receipts: {
        Row: {
          created_at: string
          created_by: string | null
          goods_amount: number
          grn_number: string
          id: string
          notes: string
          other_cost: number
          purchase_order_id: string
          quality_status: string
          receipt_date: string
          supplier_id: string
          total_cost: number
          transport_cost: number
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          goods_amount?: number
          grn_number: string
          id?: string
          notes?: string
          other_cost?: number
          purchase_order_id: string
          quality_status?: string
          receipt_date?: string
          supplier_id: string
          total_cost?: number
          transport_cost?: number
          warehouse_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          goods_amount?: number
          grn_number?: string
          id?: string
          notes?: string
          other_cost?: number
          purchase_order_id?: string
          quality_status?: string
          receipt_date?: string
          supplier_id?: string
          total_cost?: number
          transport_cost?: number
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receipts_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "v_supplier_balances"
            referencedColumns: ["supplier_id"]
          },
          {
            foreignKeyName: "goods_receipts_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      inquiries: {
        Row: {
          commodity_id: string | null
          created_at: string
          currency_code: string
          customer_id: string
          expected_close: string | null
          id: string
          notes: string
          quantity_kg: number
          quoted_price: number
          stage: string
          title: string
        }
        ComputedFields: never
        Insert: {
          commodity_id?: string | null
          created_at?: string
          currency_code?: string
          customer_id: string
          expected_close?: string | null
          id?: string
          notes?: string
          quantity_kg?: number
          quoted_price?: number
          stage?: string
          title: string
        }
        Update: {
          commodity_id?: string | null
          created_at?: string
          currency_code?: string
          customer_id?: string
          expected_close?: string | null
          id?: string
          notes?: string
          quantity_kg?: number
          quoted_price?: number
          stage?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "inquiries_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "inquiries_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "inquiries_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "v_customer_summary"
            referencedColumns: ["customer_id"]
          },
        ]
      }
      inventory_batches: {
        Row: {
          batch_number: string
          commodity_id: string
          condition: string
          created_at: string
          expiry_date: string | null
          goods_receipt_id: string | null
          grade: string
          id: string
          initial_kg: number
          processing_batch_id: string | null
          processing_unit_cost: number
          quantity_kg: number
          received_date: string
          reserved_kg: number
          source_batch_id: string | null
          status: string
          supplier_id: string | null
          unit_cost: number
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          batch_number: string
          commodity_id: string
          condition?: string
          created_at?: string
          expiry_date?: string | null
          goods_receipt_id?: string | null
          grade?: string
          id?: string
          initial_kg: number
          processing_batch_id?: string | null
          processing_unit_cost?: number
          quantity_kg: number
          received_date?: string
          reserved_kg?: number
          source_batch_id?: string | null
          status?: string
          supplier_id?: string | null
          unit_cost?: number
          warehouse_id: string
        }
        Update: {
          batch_number?: string
          commodity_id?: string
          condition?: string
          created_at?: string
          expiry_date?: string | null
          goods_receipt_id?: string | null
          grade?: string
          id?: string
          initial_kg?: number
          processing_batch_id?: string | null
          processing_unit_cost?: number
          quantity_kg?: number
          received_date?: string
          reserved_kg?: number
          source_batch_id?: string | null
          status?: string
          supplier_id?: string | null
          unit_cost?: number
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_batches_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "inventory_batches_goods_receipt_id_fkey"
            columns: ["goods_receipt_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_processing_fk"
            columns: ["processing_batch_id"]
            isOneToOne: false
            referencedRelation: "processing_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_source_batch_id_fkey"
            columns: ["source_batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "v_supplier_balances"
            referencedColumns: ["supplier_id"]
          },
          {
            foreignKeyName: "inventory_batches_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_movements: {
        Row: {
          batch_id: string
          commodity_id: string
          created_at: string
          created_by: string | null
          id: string
          movement_date: string
          movement_type: string
          quantity_kg: number
          reason: string
          reference_id: string | null
          reference_type: string
          unit_cost: number
          warehouse_id: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          commodity_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          movement_date?: string
          movement_type: string
          quantity_kg: number
          reason?: string
          reference_id?: string | null
          reference_type?: string
          unit_cost?: number
          warehouse_id: string
        }
        Update: {
          batch_id?: string
          commodity_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          movement_date?: string
          movement_type?: string
          quantity_kg?: number
          reason?: string
          reference_id?: string | null
          reference_type?: string
          unit_cost?: number
          warehouse_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "inventory_movements_warehouse_id_fkey"
            columns: ["warehouse_id"]
            isOneToOne: false
            referencedRelation: "warehouses"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          amount: number
          commodity_id: string | null
          description: string
          id: string
          invoice_id: string
          quantity_kg: number
          rate: number
        }
        ComputedFields: never
        Insert: {
          amount?: number
          commodity_id?: string | null
          description?: string
          id?: string
          invoice_id: string
          quantity_kg?: number
          rate?: number
        }
        Update: {
          amount?: number
          commodity_id?: string | null
          description?: string
          id?: string
          invoice_id?: string
          quantity_kg?: number
          rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string
          created_by: string | null
          currency_code: string
          customer_id: string | null
          due_date: string
          exchange_rate: number
          export_order_id: string | null
          goods_receipt_id: string | null
          id: string
          invoice_date: string
          invoice_number: string
          journal_entry_id: string | null
          paid: number
          status: string
          supplier_id: string | null
          total: number
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency_code?: string
          customer_id?: string | null
          due_date: string
          exchange_rate?: number
          export_order_id?: string | null
          goods_receipt_id?: string | null
          id?: string
          invoice_date: string
          invoice_number: string
          journal_entry_id?: string | null
          paid?: number
          status?: string
          supplier_id?: string | null
          total: number
          type: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency_code?: string
          customer_id?: string | null
          due_date?: string
          exchange_rate?: number
          export_order_id?: string | null
          goods_receipt_id?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string
          journal_entry_id?: string | null
          paid?: number
          status?: string
          supplier_id?: string | null
          total?: number
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "v_customer_summary"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "invoices_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
          {
            foreignKeyName: "invoices_goods_receipt_id_fkey"
            columns: ["goods_receipt_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "v_supplier_balances"
            referencedColumns: ["supplier_id"]
          },
        ]
      }
      journal_entries: {
        Row: {
          created_at: string
          created_by: string | null
          description: string
          entry_date: string
          entry_number: string
          id: string
          reference_id: string | null
          reference_type: string
          reversal_of: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string
          entry_date: string
          entry_number: string
          id?: string
          reference_id?: string | null
          reference_type?: string
          reversal_of?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string
          entry_date?: string
          entry_number?: string
          id?: string
          reference_id?: string | null
          reference_type?: string
          reversal_of?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_entries_reversal_of_fkey"
            columns: ["reversal_of"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entry_lines: {
        Row: {
          account_id: string
          credit: number
          debit: number
          id: string
          journal_entry_id: string
          memo: string
          reconciled: boolean
        }
        ComputedFields: never
        Insert: {
          account_id: string
          credit?: number
          debit?: number
          id?: string
          journal_entry_id: string
          memo?: string
          reconciled?: boolean
        }
        Update: {
          account_id?: string
          credit?: number
          debit?: number
          id?: string
          journal_entry_id?: string
          memo?: string
          reconciled?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "journal_entry_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_entry_lines_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      leaves: {
        Row: {
          created_at: string
          decided_by: string | null
          employee_id: string
          end_date: string
          id: string
          leave_type: string
          reason: string
          start_date: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_by?: string | null
          employee_id: string
          end_date: string
          id?: string
          leave_type?: string
          reason?: string
          start_date: string
          status?: string
        }
        Update: {
          created_at?: string
          decided_by?: string | null
          employee_id?: string
          end_date?: string
          id?: string
          leave_type?: string
          reason?: string
          start_date?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "leaves_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          enabled: boolean
          role: Database["public"]["Enums"]["app_role"]
          type: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          role: Database["public"]["Enums"]["app_role"]
          type: string
        }
        Update: {
          enabled?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          type?: string
        }
        Relationships: []
      }
      notification_reads: {
        Row: {
          notification_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          notification_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          notification_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          dedupe_key: string
          id: string
          link: string
          message: string
          module: string
          severity: string
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dedupe_key: string
          id?: string
          link?: string
          message?: string
          module: string
          severity?: string
          title: string
          type: string
        }
        Update: {
          created_at?: string
          dedupe_key?: string
          id?: string
          link?: string
          message?: string
          module?: string
          severity?: string
          title?: string
          type?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          active: boolean
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          id?: string
          name?: string
        }
        Relationships: []
      }
      payroll: {
        Row: {
          absence_deduction: number
          absent_days: number
          allowances: number
          basic: number
          bonus: number
          breakdown: NonNullable<Json>
          employee_id: string
          gross: number
          half_days: number
          id: string
          loan_deduction: number
          net: number
          other_deductions: number
          overtime_hours: number
          overtime_pay: number
          payment_status: string
          payroll_run_id: string
          present_days: number
          statutory_deductions: number
          unpaid_leave_days: number
          working_days: number
        }
        ComputedFields: never
        Insert: {
          absence_deduction?: number
          absent_days?: number
          allowances?: number
          basic?: number
          bonus?: number
          breakdown?: NonNullable<Json>
          employee_id: string
          gross?: number
          half_days?: number
          id?: string
          loan_deduction?: number
          net?: number
          other_deductions?: number
          overtime_hours?: number
          overtime_pay?: number
          payment_status?: string
          payroll_run_id: string
          present_days?: number
          statutory_deductions?: number
          unpaid_leave_days?: number
          working_days?: number
        }
        Update: {
          absence_deduction?: number
          absent_days?: number
          allowances?: number
          basic?: number
          bonus?: number
          breakdown?: NonNullable<Json>
          employee_id?: string
          gross?: number
          half_days?: number
          id?: string
          loan_deduction?: number
          net?: number
          other_deductions?: number
          overtime_hours?: number
          overtime_pay?: number
          payment_status?: string
          payroll_run_id?: string
          present_days?: number
          statutory_deductions?: number
          unpaid_leave_days?: number
          working_days?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_payroll_run_id_fkey"
            columns: ["payroll_run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_runs: {
        Row: {
          accrual_journal_id: string | null
          approved_at: string | null
          approved_by: string | null
          bank_account_id: string | null
          created_at: string
          created_by: string | null
          id: string
          paid_date: string | null
          payment_journal_id: string | null
          period_month: string
          run_number: string
          status: string
          total_deductions: number
          total_gross: number
          total_net: number
        }
        ComputedFields: never
        Insert: {
          accrual_journal_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          bank_account_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          paid_date?: string | null
          payment_journal_id?: string | null
          period_month: string
          run_number: string
          status?: string
          total_deductions?: number
          total_gross?: number
          total_net?: number
        }
        Update: {
          accrual_journal_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          bank_account_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          paid_date?: string | null
          payment_journal_id?: string | null
          period_month?: string
          run_number?: string
          status?: string
          total_deductions?: number
          total_gross?: number
          total_net?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_runs_accrual_journal_id_fkey"
            columns: ["accrual_journal_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_runs_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_runs_payment_journal_id_fkey"
            columns: ["payment_journal_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      processing_batches: {
        Row: {
          approved_kg: number
          batch_number: string
          created_at: string
          created_by: string | null
          export_order_id: string | null
          id: string
          input_kg: number
          notes: string
          output_batch_id: string | null
          output_kg: number
          packaging_details: string
          processing_cost: number
          processing_date: string
          rejected_kg: number
          source_batch_id: string
          status: string
          wastage_kg: number
          yield_pct: number | null
        }
        ComputedFields: never
        Insert: {
          approved_kg?: number
          batch_number: string
          created_at?: string
          created_by?: string | null
          export_order_id?: string | null
          id?: string
          input_kg: number
          notes?: string
          output_batch_id?: string | null
          output_kg?: number
          packaging_details?: string
          processing_cost?: number
          processing_date?: string
          rejected_kg?: number
          source_batch_id: string
          status?: string
          wastage_kg?: number
          yield_pct?: never
        }
        Update: {
          approved_kg?: number
          batch_number?: string
          created_at?: string
          created_by?: string | null
          export_order_id?: string | null
          id?: string
          input_kg?: number
          notes?: string
          output_batch_id?: string | null
          output_kg?: number
          packaging_details?: string
          processing_cost?: number
          processing_date?: string
          rejected_kg?: number
          source_batch_id?: string
          status?: string
          wastage_kg?: number
          yield_pct?: never
        }
        Relationships: [
          {
            foreignKeyName: "processing_batches_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processing_batches_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
          {
            foreignKeyName: "processing_batches_output_batch_id_fkey"
            columns: ["output_batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processing_batches_source_batch_id_fkey"
            columns: ["source_batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          full_name?: string
          id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
        }
        Relationships: []
      }
      purchase_order_items: {
        Row: {
          amount: number | null
          commodity_id: string
          grade: string
          id: string
          purchase_order_id: string
          quantity_kg: number
          rate_per_kg: number
          received_kg: number
        }
        ComputedFields: never
        Insert: {
          amount?: never
          commodity_id: string
          grade?: string
          id?: string
          purchase_order_id: string
          quantity_kg: number
          rate_per_kg: number
          received_kg?: number
        }
        Update: {
          amount?: never
          commodity_id?: string
          grade?: string
          id?: string
          purchase_order_id?: string
          quantity_kg?: number
          rate_per_kg?: number
          received_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "commodities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_commodity_id_fkey"
            columns: ["commodity_id"]
            isOneToOne: false
            referencedRelation: "v_commodity_stock"
            referencedColumns: ["commodity_id"]
          },
          {
            foreignKeyName: "purchase_order_items_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          created_at: string
          created_by: string | null
          expected_date: string | null
          id: string
          notes: string
          order_date: string
          po_number: string
          status: string
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          expected_date?: string | null
          id?: string
          notes?: string
          order_date?: string
          po_number?: string
          status?: string
          supplier_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expected_date?: string | null
          id?: string
          notes?: string
          order_date?: string
          po_number?: string
          status?: string
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "v_supplier_balances"
            referencedColumns: ["supplier_id"]
          },
        ]
      }
      qc_checklist_items: {
        Row: {
          active: boolean
          description: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          description?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          description?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      quality_inspections: {
        Row: {
          created_at: string
          created_by: string | null
          goods_receipt_id: string | null
          id: string
          inspection_date: string
          inspection_number: string
          inspector: string
          processing_batch_id: string | null
          remarks: string
          results: NonNullable<Json>
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          goods_receipt_id?: string | null
          id?: string
          inspection_date?: string
          inspection_number: string
          inspector?: string
          processing_batch_id?: string | null
          remarks?: string
          results?: NonNullable<Json>
          status?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          goods_receipt_id?: string | null
          id?: string
          inspection_date?: string
          inspection_number?: string
          inspector?: string
          processing_batch_id?: string | null
          remarks?: string
          results?: NonNullable<Json>
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "quality_inspections_goods_receipt_id_fkey"
            columns: ["goods_receipt_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quality_inspections_processing_batch_id_fkey"
            columns: ["processing_batch_id"]
            isOneToOne: false
            referencedRelation: "processing_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          can_edit: boolean
          can_view: boolean
          module: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          can_edit?: boolean
          can_view?: boolean
          module: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          can_edit?: boolean
          can_view?: boolean
          module?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      shipment_documents: {
        Row: {
          doc_type: string
          export_order_id: string
          file_name: string
          file_path: string | null
          id: string
          uploaded_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          doc_type: string
          export_order_id: string
          file_name?: string
          file_path?: string | null
          id?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          doc_type?: string
          export_order_id?: string
          file_name?: string
          file_path?: string | null
          id?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shipment_documents_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_documents_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
        ]
      }
      shipment_events: {
        Row: {
          created_by: string | null
          event_time: string
          export_order_id: string
          id: string
          note: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          event_time?: string
          export_order_id: string
          id?: string
          note?: string
          status: string
        }
        Update: {
          created_by?: string | null
          event_time?: string
          export_order_id?: string
          id?: string
          note?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipment_events_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_events_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
        ]
      }
      shipment_expenses: {
        Row: {
          amount: number
          bank_account_id: string | null
          category: string
          created_at: string
          created_by: string | null
          description: string
          expense_date: string
          export_order_id: string
          id: string
          journal_entry_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_account_id?: string | null
          category: string
          created_at?: string
          created_by?: string | null
          description?: string
          expense_date?: string
          export_order_id: string
          id?: string
          journal_entry_id?: string | null
        }
        Update: {
          amount?: number
          bank_account_id?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string
          expense_date?: string
          export_order_id?: string
          id?: string
          journal_entry_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shipment_expenses_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_expenses_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipment_expenses_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
          {
            foreignKeyName: "shipment_expenses_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      shipments: {
        Row: {
          awb_bl_no: string
          container_no: string
          delivered_date: string | null
          destination_port: string
          eta: string | null
          etd: string | null
          export_date: string | null
          export_order_id: string
          export_port: string
          freight_forwarder: string
          id: string
          packaging_info: string
          shipment_ref: string
          shipping_company: string
          shipping_method: string
        }
        ComputedFields: never
        Insert: {
          awb_bl_no?: string
          container_no?: string
          delivered_date?: string | null
          destination_port?: string
          eta?: string | null
          etd?: string | null
          export_date?: string | null
          export_order_id: string
          export_port?: string
          freight_forwarder?: string
          id?: string
          packaging_info?: string
          shipment_ref?: string
          shipping_company?: string
          shipping_method?: string
        }
        Update: {
          awb_bl_no?: string
          container_no?: string
          delivered_date?: string | null
          destination_port?: string
          eta?: string | null
          etd?: string | null
          export_date?: string | null
          export_order_id?: string
          export_port?: string
          freight_forwarder?: string
          id?: string
          packaging_info?: string
          shipment_ref?: string
          shipping_company?: string
          shipping_method?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipments_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: true
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: true
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
        ]
      }
      stock_allocations: {
        Row: {
          batch_id: string
          created_at: string
          created_by: string | null
          export_order_item_id: string
          id: string
          quantity_kg: number
          status: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          created_by?: string | null
          export_order_item_id: string
          id?: string
          quantity_kg: number
          status?: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          created_by?: string | null
          export_order_item_id?: string
          id?: string
          quantity_kg?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_allocations_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_allocations_export_order_item_id_fkey"
            columns: ["export_order_item_id"]
            isOneToOne: false
            referencedRelation: "export_order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_payments: {
        Row: {
          amount: number
          bank_account_id: string
          created_at: string
          created_by: string | null
          id: string
          invoice_id: string | null
          journal_entry_id: string | null
          method: string
          payment_date: string
          payment_number: string
          reference: string
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_account_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id?: string | null
          journal_entry_id?: string | null
          method?: string
          payment_date: string
          payment_number: string
          reference?: string
          supplier_id: string
        }
        Update: {
          amount?: number
          bank_account_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id?: string | null
          journal_entry_id?: string | null
          method?: string
          payment_date?: string
          payment_number?: string
          reference?: string
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_payments_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_payments_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_payments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_payments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "v_supplier_balances"
            referencedColumns: ["supplier_id"]
          },
        ]
      }
      suppliers: {
        Row: {
          active: boolean
          address: string
          category: string
          code: string
          contact_person: string
          created_at: string
          email: string
          id: string
          location: string
          name: string
          notes: string
          payment_terms_days: number
          phone: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string
          category?: string
          code?: string
          contact_person?: string
          created_at?: string
          email?: string
          id?: string
          location?: string
          name: string
          notes?: string
          payment_terms_days?: number
          phone?: string
        }
        Update: {
          active?: boolean
          address?: string
          category?: string
          code?: string
          contact_person?: string
          created_at?: string
          email?: string
          id?: string
          location?: string
          name?: string
          notes?: string
          payment_terms_days?: number
          phone?: string
        }
        Relationships: []
      }
      transport_trips: {
        Row: {
          cost: number
          created_at: string
          delivered_at: string | null
          driver_id: string | null
          dropoff_location: string
          export_order_id: string | null
          goods_receipt_id: string | null
          id: string
          journal_entry_id: string | null
          notes: string
          paid: boolean
          pickup_location: string
          received_by: string
          status: string
          trip_date: string
          trip_number: string
          trip_type: string
          vehicle_id: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          delivered_at?: string | null
          driver_id?: string | null
          dropoff_location?: string
          export_order_id?: string | null
          goods_receipt_id?: string | null
          id?: string
          journal_entry_id?: string | null
          notes?: string
          paid?: boolean
          pickup_location?: string
          received_by?: string
          status?: string
          trip_date?: string
          trip_number?: string
          trip_type?: string
          vehicle_id?: string | null
          vendor_id?: string | null
        }
        Update: {
          cost?: number
          created_at?: string
          delivered_at?: string | null
          driver_id?: string | null
          dropoff_location?: string
          export_order_id?: string | null
          goods_receipt_id?: string | null
          id?: string
          journal_entry_id?: string | null
          notes?: string
          paid?: boolean
          pickup_location?: string
          received_by?: string
          status?: string
          trip_date?: string
          trip_number?: string
          trip_type?: string
          vehicle_id?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transport_trips_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_trips_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "export_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_trips_export_order_id_fkey"
            columns: ["export_order_id"]
            isOneToOne: false
            referencedRelation: "v_export_profitability"
            referencedColumns: ["export_order_id"]
          },
          {
            foreignKeyName: "transport_trips_goods_receipt_id_fkey"
            columns: ["goods_receipt_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_trips_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_trips_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transport_trips_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "transport_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      transport_vendors: {
        Row: {
          active: boolean
          contact_person: string
          id: string
          name: string
          notes: string
          phone: string
          service_type: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          contact_person?: string
          id?: string
          name: string
          notes?: string
          phone?: string
          service_type?: string
        }
        Update: {
          active?: boolean
          contact_person?: string
          id?: string
          name?: string
          notes?: string
          phone?: string
          service_type?: string
        }
        Relationships: []
      }
      units: {
        Row: {
          abbreviation: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          abbreviation: string
          id?: string
          name: string
        }
        Update: {
          abbreviation?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          capacity_kg: number
          id: string
          refrigerated: boolean
          registration_no: string
          status: string
          vehicle_type: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          capacity_kg?: number
          id?: string
          refrigerated?: boolean
          registration_no: string
          status?: string
          vehicle_type?: string
          vendor_id?: string | null
        }
        Update: {
          capacity_kg?: number
          id?: string
          refrigerated?: boolean
          registration_no?: string
          status?: string
          vehicle_type?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "transport_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouses: {
        Row: {
          active: boolean
          capacity_kg: number
          code: string
          created_at: string
          id: string
          location: string
          name: string
          warehouse_type: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          capacity_kg?: number
          code: string
          created_at?: string
          id?: string
          location?: string
          name: string
          warehouse_type?: string
        }
        Update: {
          active?: boolean
          capacity_kg?: number
          code?: string
          created_at?: string
          id?: string
          location?: string
          name?: string
          warehouse_type?: string
        }
        Relationships: []
      }
    }
    Views: {
      v_commodity_stock: {
        Row: {
          available_kg: number | null
          commodity_id: string | null
          on_hand_kg: number | null
          reserved_kg: number | null
          stock_value: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_customer_summary: {
        Row: {
          customer_id: string | null
          last_order_date: string | null
          open_invoices: number | null
          outstanding_fc: number | null
          outstanding_pkr: number | null
          profit_pkr: number | null
          revenue_pkr: number | null
          total_kg: number | null
          total_orders: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_export_profitability: {
        Row: {
          currency_code: string | null
          customer_id: string | null
          customs_cost: number | null
          destination_country_id: string | null
          dispatched_at: string | null
          documentation_cost: number | null
          exchange_rate: number | null
          export_order_id: string | null
          freight_cost: number | null
          gross_profit: number | null
          margin_pct: number | null
          order_date: string | null
          order_number: string | null
          other_cost: number | null
          packaging_cost: number | null
          processing_cost: number | null
          procurement_cost: number | null
          revenue_pkr: number | null
          status: string | null
          total_cost: number | null
          total_fc: number | null
          total_kg: number | null
          transportation_cost: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "export_orders_currency_code_fkey"
            columns: ["currency_code"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "export_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "export_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "v_customer_summary"
            referencedColumns: ["customer_id"]
          },
          {
            foreignKeyName: "export_orders_destination_country_id_fkey"
            columns: ["destination_country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      v_supplier_balances: {
        Row: {
          accepted_kg: number | null
          last_receipt: string | null
          outstanding: number | null
          receipts: number | null
          rejected_kg: number | null
          supplier_id: string | null
          total_paid: number | null
          total_purchases: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      _bank_gl: { Args: { p_bank: string }; Returns: string }
      _calc_payslip: { Args: { p_id: string }; Returns: undefined }
      _post_journal: {
        Args: {
          p_date: string
          p_desc: string
          p_lines: Json
          p_ref_id: string
          p_ref_type: string
        }
        Returns: string
      }
      _seed_advance: {
        Args: { p_days: number[]; p_order: string; p_statuses: string[] }
        Returns: undefined
      }
      _seed_alloc: {
        Args: { p_batch: string; p_kg: number; p_order: string; p_sku: string }
        Returns: undefined
      }
      _seed_batch: { Args: { p_grn: string; p_sku: string }; Returns: string }
      _seed_collect: {
        Args: {
          p_frac: number
          p_inv_date: string
          p_order: string
          p_pay_date: string
          p_rate: number
        }
        Returns: undefined
      }
      _seed_costs: {
        Args: {
          p_customs: number
          p_date: string
          p_docs: number
          p_freight: number
          p_order: string
          p_pack: number
        }
        Returns: undefined
      }
      _seed_docs: {
        Args: { p_order: string; p_types?: string[] }
        Returns: undefined
      }
      _seed_order: {
        Args: {
          p_cur: string
          p_cust: string
          p_date: string
          p_dest_port: string
          p_eta: string
          p_etd: string
          p_items: Json
          p_method: string
          p_pack: string
          p_rate: number
        }
        Returns: string
      }
      _seed_pay_bill: {
        Args: { p_date: string; p_frac: number; p_grn: string }
        Returns: undefined
      }
      _seed_process: {
        Args: {
          p_batch: string
          p_cost: number
          p_date: string
          p_input: number
          p_output: number
          p_pack: string
          p_rej: number
        }
        Returns: string
      }
      _seed_receipt: {
        Args: {
          p_date: string
          p_items: Json
          p_sup: string
          p_transport: number
          p_wh: string
        }
        Returns: string
      }
      account_balances: {
        Args: { p_from: string; p_to: string }
        Returns: {
          account_id: string
          code: string
          credit: number
          debit: number
          name: string
          opening: number
          type: string
        }[]
      }
      acct: { Args: { _code: string }; Returns: string }
      add_shipment_expense: {
        Args: {
          p_amount: number
          p_bank: string
          p_category: string
          p_date: string
          p_description: string
          p_order: string
        }
        Returns: string
      }
      admin_list_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          full_name: string
          id: string
          roles: Database["public"]["Enums"]["app_role"][]
        }[]
      }
      allocate_stock: {
        Args: { p_batch: string; p_item: string; p_qty: number }
        Returns: string
      }
      approve_payroll: { Args: { p_run: string }; Returns: undefined }
      attendance_monthly_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          absent: number
          half_day: number
          late: number
          month: string
          present: number
          total: number
        }[]
      }
      bank_transaction: {
        Args: {
          p_amount: number
          p_bank: string
          p_contra_account?: string
          p_date: string
          p_description?: string
          p_other_bank?: string
          p_type: string
        }
        Returns: string
      }
      batch_trace: { Args: { p_batch: string }; Returns: Json }
      cash_flow: {
        Args: { p_from: string; p_to: string }
        Returns: {
          category: string
          inflow: number
          outflow: number
        }[]
      }
      complete_processing: {
        Args: {
          p_cost: number
          p_id: string
          p_output_kg: number
          p_packaging: string
          p_rejected_kg: number
        }
        Returns: undefined
      }
      complete_trip: {
        Args: {
          p_bank?: string
          p_date?: string
          p_received_by?: string
          p_trip: string
        }
        Returns: undefined
      }
      create_journal_entry: {
        Args: { p_date: string; p_description: string; p_lines: Json }
        Returns: string
      }
      dashboard_metrics: {
        Args: { p_from: string; p_to: string }
        Returns: Json
      }
      export_statuses: { Args: Record<PropertyKey, never>; Returns: string[] }
      generate_export_invoice: {
        Args: { p_date?: string; p_due?: string; p_order: string }
        Returns: string
      }
      generate_payroll: { Args: { p_month: string }; Returns: string }
      has_any_perm: {
        Args: { _action: string; _modules: string[] }
        Returns: boolean
      }
      has_perm: { Args: { _action: string; _module: string }; Returns: boolean }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      issue_employee_loan: {
        Args: {
          p_amount: number
          p_bank: string
          p_date: string
          p_employee: string
          p_installment: number
          p_type: string
        }
        Returns: string
      }
      my_access: { Args: Record<PropertyKey, never>; Returns: Json }
      my_notifications: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          id: string
          is_read: boolean
          link: string
          message: string
          module: string
          severity: string
          title: string
          type: string
        }[]
      }
      next_doc_number: { Args: { _type: string }; Returns: string }
      pay_payroll: {
        Args: { p_bank: string; p_date?: string; p_run: string }
        Returns: undefined
      }
      receive_goods: {
        Args: {
          p_date: string
          p_items: Json
          p_notes?: string
          p_other?: number
          p_po: string
          p_transport?: number
          p_warehouse: string
        }
        Returns: string
      }
      record_customer_payment: {
        Args: {
          p_amount: number
          p_bank: string
          p_date: string
          p_invoice: string
          p_method?: string
          p_rate: number
          p_reference?: string
        }
        Returns: string
      }
      record_expense: {
        Args: {
          p_account: string
          p_amount: number
          p_bank: string
          p_date: string
          p_description?: string
          p_payee?: string
        }
        Returns: string
      }
      record_supplier_payment: {
        Args: {
          p_amount: number
          p_bank: string
          p_date: string
          p_invoice: string
          p_method?: string
          p_reference?: string
        }
        Returns: string
      }
      refresh_notifications: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      release_allocation: { Args: { p_alloc: string }; Returns: undefined }
      require_perm: {
        Args: { _action: string; _modules: string[] }
        Returns: undefined
      }
      required_documents: { Args: { p_order: string }; Returns: string[] }
      reverse_journal_entry: {
        Args: { p_date?: string; p_id: string }
        Returns: string
      }
      set_export_status: {
        Args: {
          p_note?: string
          p_order: string
          p_status: string
          p_time?: string
        }
        Returns: undefined
      }
      set_po_status: {
        Args: { p_po: string; p_status: string }
        Returns: undefined
      }
      set_reconciled: {
        Args: { p_line: string; p_value: boolean }
        Returns: undefined
      }
      start_processing: {
        Args: {
          p_date?: string
          p_export_order?: string
          p_input_kg: number
          p_notes?: string
          p_source_batch: string
        }
        Returns: string
      }
      stock_adjust: {
        Args: {
          p_batch: string
          p_date?: string
          p_qty: number
          p_reason: string
          p_type: string
        }
        Returns: undefined
      }
      stock_transfer: {
        Args: {
          p_batch: string
          p_date?: string
          p_qty: number
          p_reason?: string
          p_to_warehouse: string
        }
        Returns: string
      }
      submit_inspection: {
        Args: {
          p_date?: string
          p_inspector: string
          p_processing_batch: string
          p_remarks?: string
          p_results: Json
          p_status: string
        }
        Returns: string
      }
      update_payslip: {
        Args: { p_bonus: number; p_id: string; p_other_deductions: number }
        Returns: undefined
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "managing_director"
        | "accounts_manager"
        | "procurement_manager"
        | "warehouse_manager"
        | "export_manager"
        | "hr_manager"
        | "sales_manager"
        | "staff"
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
        "admin",
        "managing_director",
        "accounts_manager",
        "procurement_manager",
        "warehouse_manager",
        "export_manager",
        "hr_manager",
        "sales_manager",
        "staff",
      ],
    },
  },
} as const
