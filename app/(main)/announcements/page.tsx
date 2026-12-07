import Header from "@/components/header";
import { Skeleton } from "@/components/ui/skeleton";

export default function Announcments() {
  return (
    <>
      <section className="md:max-w-lg flex flex-col gap-3 w-full min-h-50">
      {[1, 2, 3].map((i) => (
        <section key={i} className="flex flex-col pb-4 gap-4 bg-card md:px-4 w-full min-h-50">
          <div className="w-full min-h-40 pt-2 flex flex-col space-y-2">
            <div className={"flex px-3 md:px-0 py-1 items-start gap-3"}>
              <Skeleton className="h-8 w-8 rounded-full bg-primary/10"/>
              <div className="space-y-2">
                <Skeleton className="w-30 h-5 bg-primary/10" />

                <Skeleton className="w-25 h-3 bg-primary/10 "/>
              </div>
              
            </div>
            
            <div
              className="w-full h-70 bg-primary/10 md:rounded-sm"
            />
            <div className="px-2 md:px-0">
              <Skeleton className="w-30 h-5 bg-primary/10" />
              <div className="flex w-full flex-col gap-2 mt-4">
                <Skeleton className="h-4 w-full bg-primary/10" />
                <Skeleton className="h-4 w-full bg-primary/10" />
                <Skeleton className="h-4 w-3/4 bg-primary/10" />
              </div>
            </div>

            <div className="h-10 gap-1 flex my-2">
              {[1, 2, 3].map((item) => (
                <Skeleton
                  key={item}
                  className="w-full gap-2 flex justify-center items-center h-full border border-input bg-primary/10"
                />
              ))}
            </div>
          </div>
        </section>
      ))}
      </section>
    </>
  )
}