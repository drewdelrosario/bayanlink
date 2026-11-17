import Header from "@/components/header";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThumbsUp, ThumbsDown, Share2, Ellipsis } from "lucide-react";
import Time, { type TimeType } from "@/components/Time";

export default function Home() {

  const posts = [
    {
      user: "Jasper Gooding",
      createdAt: "2026-11-17T09:00:00.000Z",
      pfpPath: "https://picsum.photos/40?random=1",
      imagePath: "https://picsum.photos/1920/1080?random=1",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
      likes: 0, 
      dislikes: 0
    },
    {
      user: "Lex Padila",
      createdAt: "2026-11-17T09:00:00.000Z",
      pfpPath: "https://picsum.photos/40?random=2",
      imagePath: "https://picsum.photos/1920/1080?random=2",
      description: "Loremm ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
      likes: 0, 
      dislikes: 0
    },
    {
      user: "Mike Lawrins",
      createdAt: "2026-11-17T09:00:00.000Z",
      pfpPath: "https://picsum.photos/40?random=3",
      imagePath: "https://picsum.photos/1920/1080?random=3",
      description: "Loremm ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
      likes: 0, 
      dislikes: 0
    },
    {
      user: "Jeong-De",
      createdAt: "2026-11-17T09:00:00.000Z",
      pfpPath: "https://picsum.photos/40?random=4",
      imagePath: "https://picsum.photos/1920/1080?random=4",
      description: "Loremm ipsum dolor sit, amet consectetur adipisicing elit. Maiores mollitia assumenda consequuntur eaque harum, neque aspernatur ipsam inventore laborum quisquam eligendi minus ducimus eius facilis veritatis error praesentium perspiciatis dolor.", 
      likes: 0, 
      dislikes: 0
    }
  ]

  return (
    <>
      <section className="flex flex-col gap-3 w-full min-h-50">
        {posts.map((post) => (
          <div key={post.imagePath} className="w-full min-h-40 pt-2 flex flex-col space-y-2 border-t border-input">
            <div className={"flex px-3 py-1 items-start gap-3"}>
              <Avatar>
                <AvatarImage src={post.pfpPath}/>
                <AvatarFallback className={"bg-primary/10"}>
                  JG
                </AvatarFallback>
              </Avatar>
              <div>
                <h2
                  className="text-md font-semibold tracking-tight"
                >
                  {post.user}
                </h2>
                <p className="text-muted text-sm"><Time timestamp={post.createdAt}/></p>
              </div>

              <button className="ml-auto self-center mr-2 hover:cursor-pointer">
                <Ellipsis size={26}/>
              </button>
              
            </div>
            
            <Image
              width={1920}
              height={1080}
              alt=""
              src={post.imagePath}
              className="w-full"
            />
            <div className="px-2">
              <h2 className="font-bold">Description</h2>
              <p className="text-justify">{post.description}</p>
            </div>

            <div className="h-10 flex">
              <button className="w-full gap-2 flex justify-center items-center h-full border border-input hover:cursor-pointer hover:bg-primary/5">
                <ThumbsUp size={22}/>
              </button>
              <button className="w-full gap-2 flex justify-center items-center h-full border border-input hover:cursor-pointer hover:bg-secondary/5">
                <ThumbsDown size={22}/>
              </button>
              <button className="w-full gap-2 flex justify-center items-center h-full border border-input hover:cursor-pointer hover:bg-black/5">
                <Share2 size={22}/>
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
    
  )
}