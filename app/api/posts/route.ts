import { NextResponse } from "next/server";


export type Post = {
  user: string,
  title: string,
  createdAt: string,
  pfpPath: string,
  imagePath: string,
  description: string, 
  likes: number,
  dislikes: number
}

const posts: Post[] = [
  {
    user: "Jasper Gooding",
    title: "Title",
    createdAt: "2026-11-17T09:00:00.000Z",
    pfpPath: "https://picsum.photos/40?random=1",
    imagePath: "https://picsum.photos/1920/1080?random=1",
    description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
    likes: 0, 
    dislikes: 0
  },
  {
    user: "Lex Padila",
    title: "Title",
    createdAt: "2026-11-17T09:00:00.000Z",
    pfpPath: "https://picsum.photos/40?random=2",
    imagePath: "https://picsum.photos/1920/1080?random=2",
    description: "Loremm ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
    likes: 0, 
    dislikes: 0
  },
  {
    user: "Mike Lawrins",
    title: "Title",
    createdAt: "2026-11-17T09:00:00.000Z",
    pfpPath: "https://picsum.photos/40?random=3",
    imagePath: "https://picsum.photos/1920/1080?random=3",
    description: "Loremm ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
    likes: 0, 
    dislikes: 0
  },
  {
    user: "Jeong-De",
    title: "Title",
    createdAt: "2026-11-17T09:00:00.000Z",
    pfpPath: "https://picsum.photos/40?random=4",
    imagePath: "https://picsum.photos/1920/1080?random=4",
    description: "Loremm ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
    likes: 0, 
    dislikes: 0
  }
]

export async function GET() {
  return NextResponse.json({
    posts,
  });
}