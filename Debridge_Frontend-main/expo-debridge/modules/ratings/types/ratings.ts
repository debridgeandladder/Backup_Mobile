// Types for ratings module

export interface Rating {
  id: string;
  provider_id: string;
  user_id: string;
  lead_id: string;
  stars: number; // 1-5 stars
  comment?: string;
  created_at: string;
  updated_at: string;
}

export interface RatingSummary {
  provider_id: string;
  average_rating: number;
  total_ratings: number;
  rating_distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface SubmitRatingRequest {
  provider_id: string;
  lead_id: string;
  stars: number;
  comment?: string;
  user_id: string;
}
