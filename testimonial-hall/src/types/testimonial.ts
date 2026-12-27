import type { PlayerConfig } from '../cms/types';

export type VideoType = 'upload' | 'youtube' | 'vimeo' | 'url';

export interface Testimonial {
  id: string;
  client_name: string;
  client_role: string | null;
  brand: string | null;
  quote: string | null;
  video_id?: string | null;
  video_type: VideoType | null;
  video_url: string;
  thumbnail_url: string;
  year: number | null;
  featured?: boolean;
  player_config?: Partial<PlayerConfig>;
  sort_order: number;
  published: boolean;
  created_at: string;
}

export type TestimonialInput = Omit<Testimonial, 'id' | 'created_at'>;

export interface FlyerRect {
  left: number;
  top: number;
  width: number;
  height: number;
}
