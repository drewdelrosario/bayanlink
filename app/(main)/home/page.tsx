"use client"

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThumbsUp, ThumbsDown, Share2, Ellipsis } from "lucide-react";
import Time from "@/components/Time";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { Post } from "@/types/post.type";
import { mapPost } from "@/lib/supabase/mapper";


export default function Home() {
  // "use cache";

  const [ posts, setPosts ] = useState<Post[]>([])

  const supabase = createClient()

  useEffect(() => {
    async function getPosts() {
      const { data, error } = await supabase.from("posts").select("*")

      if (error) {
        alert("iror buseng");

        setPosts([]);
        return;
      }

      setPosts(mapPost(data))
    }

    getPosts()
  },[])

  

  return (
    <>
      <section className="flex flex-col gap-3 w-full min-h-50">
        {posts.map((post) => (
          <div key={post.id} className="w-full min-h-40 pt-2 flex flex-col space-y-2 border-t border-input">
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
              <h2 className="font-bold">{post.title}</h2>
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