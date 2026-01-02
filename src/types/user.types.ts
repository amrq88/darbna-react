export interface UserStats {
  courses_completed: number;
  hours_learned: number;
  achievements: number;
  streak: number;
  total_views: number;
  total_downloads: number;
  total_favorites: number;
  total_ratings: number;
  average_rating: number;
  last_activity: string;
}

export interface UserSettings {
  language: string;
  dark_mode: boolean;
  high_contrast: boolean;
  font_size: string;
  screen_reader: boolean;
  reduce_motion: boolean;
}

