import { Avatar, AvatarImage } from "./ui/avatar"
import Image from "next/image"
import { AvatarFallback } from "./ui/avatar"


export default function Header() {
  return (
    <header className="z-1000! bg-background h-14 w-full fixed top-0 left-0 border-b border-input flex items-center px-2 overflow-hidden justify-between">
      <Image
        src={"BayanLink.svg"}
        width={2}
        height={1}
        alt="hahahh"
        className="h-15 w-30 hover:cursor-pointer"
      />

      <div className="flex items-center">
        <div>
          <ul className="flex gap-5">
            <li>
              <div className="bg-primary/10 w-9 h-9 rounded-full flex justify-center items-center">
                
              </div>
            </li>
            <li>
              <div className="bg-primary/10 w-9 h-9 rounded-full flex justify-center items-center">
                
              </div>
            </li>
            <li>
              <div className="bg-primary/10 w-9 h-9 rounded-full flex justify-center items-center">
                
              </div>
            </li>
          </ul>
        </div>


        <Avatar className={"ml-4 w-10 h-10 border border-black hover:cursor-pointer"}>
          <AvatarImage src={"fallback-pfp.jpg"} />
          <AvatarFallback className={"bg-primary text-white"}>
            CN
          </AvatarFallback>
        </Avatar>
      </div>
      
    </header>
  )
}