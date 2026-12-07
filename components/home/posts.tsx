"use client"

import { useState, useEffect } from "react"
import { Post } from "@/types/post.type"
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThumbsUp, ThumbsDown, Share2, Ellipsis, Inbox, Bubbles, Cloud, MessageCircle } from "lucide-react";
import Time from "@/components/Time";


export default function Posts({ initialPosts }: { initialPosts: Post[] }) {
  const [ posts, setPosts ] = useState<Post[]>(initialPosts)

  return (
    <>
      {posts.map((post) => (
        <div key={post.id} className="w-full min-h-40 pt-2 flex flex-col space-y-2 bg-card sm:px-4 lg:px-6 sm:rounded-xl md:transition-[padding] md:duration-500 md:ease-in">
          <div className={"flex px-3 sm:px-0 py-1 items-start gap-3"}>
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

          {post.imagePath && (
            <Image
              width={1920}
              height={1080}
              alt=""
              src={post.imagePath}
              className="w-full sm:rounded-sm"
            />
          )}

          <div className="px-2 sm:px-0">
            {post.title && (
              <h2 className="font-bold">{post.title}</h2>
            )}
            <p className="text-justify">{post.description}</p>
          </div>

          <div className="h-10 flex mt-2 mb-4">
            {[
              {
                icon: <ThumbsUp size={22}/>,
                counter: post.likes > 0 ? <p>{post.likes}</p> : null
              }
              ,
              {
                icon: <MessageCircle size={22}/>,
                counter: post.comments > 0 ? <p>{post.comments}</p> : null
              },
              {
                icon: <Share2 size={22}/>,
                counter: post.shares > 0 ? <p>{post.shares}</p> : null
              },
            ].map((obj, index) => (
              <button key={index} className="w-full sm:rounded-sm gap-2 flex justify-center items-center h-full hover:cursor-pointer hover:bg-black/5">
                {obj.icon} {obj.counter}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="py-6 flex flex-col items-center">
        <Inbox size={50} className="text-muted-foreground"/>
        
        <p className="text-center my-4 text-muted-foreground">Oops! You've reached the end of the feed.</p>
      </div>

    </>
    
  )
}