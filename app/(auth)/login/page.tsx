import Image from "next/image";
import { FieldInput } from "@/components/FieldInput";

export default function Login() {
  return (
    <>
      <div
        className="w-full h-screen flex justify-center"
      >
        <div
          className="h-125 w-full flex flex-col mt-24 items-center mx-8"
        >
          <Image
            src={"BayanLink.svg"}
            width={2}
            height={1}
            alt="hahahh"
            className="h-22 w-44 mb-2"
          />
          <FieldInput type="login"/>
        </div>
      </div>
    </>
  );
}
