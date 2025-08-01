export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          description: string;
          price: number;
          original_price: number | null;
          category: 'anillos' | 'collares' | 'pulseras' | 'aretes';
          images: string[];
          is_new: boolean;
          rating: number;
          reviews: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string;
          price: number;
          original_price?: number | null;
          category: 'anillos' | 'collares' | 'pulseras' | 'aretes';
          images?: string[];
          is_new?: boolean;
          rating?: number;
          reviews?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          price?: number;
          original_price?: number | null;
          category?: 'anillos' | 'collares' | 'pulseras' | 'aretes';
          images?: string[];
          is_new?: boolean;
          rating?: number;
          reviews?: number;
          updated_at?: string;
        };
      };
      admin_users: {
        Row: {
          id: string;
          username: string;
          role: string;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          role?: string;
        };
      };
    };
  };
}