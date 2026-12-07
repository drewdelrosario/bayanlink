import Header from "@/components/header";


export default function MainLayout({children} : { children : React.ReactNode}) {
  return (
    <>
      <Header />
      <main className="pt-16 pb-10 flex flex-col items-center w-full bg-input min-h-screen">
        {children}
      </main>
      
    </>
  )
}