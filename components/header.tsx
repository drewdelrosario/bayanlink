"use client"

import { Avatar, AvatarImage } from "./ui/avatar"
import Image from "next/image"
import { AvatarFallback } from "./ui/avatar"
import { Home, Megaphone, MessagesCircle } from "lucide-react"
import Link from "next/link"
import { cn } from "cn"
import { usePathname } from "next/navigation";


export default function Header() {
  const pathname = usePathname();

  const navs = [
    { icon: <Home size={22}/>, name : "name", url: "/home"},
    { icon: <Megaphone size={22} />, name : "megaphone", url: "/announcements"},
    { icon: <MessagesCircle size={22} />, name : "message-circle", url: "/discussions"}
  ]

  return (
    <header className="z-1000! bg-background h-14 w-full fixed top-0 left-0 border-b border-input flex items-center px-2 sm:px-4 overflow-hidden justify-between">
      <Link href={"/"}>
        <Image
          src={"BayanLink.svg"}
          width={2}
          height={1}
          alt="logo"
          loading="eager"
          className="h-15 w-30 hover:cursor-pointer"
        />
      </Link>
      
      <div className="flex items-center">
        <div>
          <ul className="flex gap-2">
            {navs.map((nav) => (
              <li key={nav.name}>
                <Link href={nav.url}>
                  <div className={
                    cn(
                      "hover:bg-primary/10 hover:cursor-pointer w-9 h-9 rounded-full flex justify-center items-center",
                      pathname === nav.url && "text-primary"   
                    )
                  }>
                    {nav.icon}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>


        <Avatar className={"ml-4 w-10 h-10 border border-black hover:cursor-pointer"}>
          <AvatarImage src={"fallback-pfp.jpg"} />
          <AvatarFallback className={"bg-primary text-white"}>
            FL
          </AvatarFallback>
        </Avatar>
      </div>
      
    </header>
  )
}