import { Post, RawPosts } from "@/types/post.type"

export function mapPost(rawPosts: RawPosts): Post[] {
  return rawPosts.map(({ created_at, pfp_path, image_path, ...rest }) => ({
    ...rest,
    createdAt: created_at,
    pfpPath: pfp_path,
    imagePath: image_path,
  }));
}