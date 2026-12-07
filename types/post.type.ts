
export type Post = {
  id: number,
  user: string,
  title?: string,
  createdAt: string,
  pfpPath: string,
  imagePath?: string,
  description: string, 
  likes: number,
  comments: number,
  shares: number
}

export type RawPosts = {
  id: number,
  user: string,
  title?: string,
  created_at: string,
  pfp_path: string,
  image_path?: string,
  description: string, 
  likes: number,
  comments: number,
  shares: number
}[]