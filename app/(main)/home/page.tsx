import Posts from "@/components/home/posts";
import { createClient } from "@/lib/supabase/server";
import { mapPost } from "@/lib/supabase/mapper";


export default async function Home() {

  const supabase = await createClient()
  const { data, error } = await supabase.from("posts").select("*")

  if (error) {
    console.error(error);
    return <p>Unable to load posts.</p>;
  }
  return (
    <section className="sm:max-w-xl lg:max-w-2xl flex flex-col gap-3 w-full min-h-50 transition-[max-width] duration-500 ease-in">
      <Posts initialPosts={mapPost(data)} />
    </section>
  );
}