export type Business = {
    provider: string;
    id: string;
    name: string;
    description?: string;
    categories?: string[];
    address?: string;
    phone?: string;
    website?: string;
    photos?: string[];
    rating?: number;
    user_ratings_total?: number;
    price_level?: number;
    location?: { type: 'Point'; coordinates: [number, number] };
  };
  