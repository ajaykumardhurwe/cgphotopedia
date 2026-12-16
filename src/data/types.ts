import type { PostType } from './config';

export interface CommunityPost {
  id: string;
  type: PostType;
  name: string;
  phone: string;
  district: string;
  category: string;
  message: string;
  created_at?: string;
}
