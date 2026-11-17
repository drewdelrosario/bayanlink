import Header from "@/components/header";


export default function MainLayout({children} : { children : React.ReactNode}) {
  return (
    <>
      <Header />
      <main className="mt-16 pb-10">
        {children}
      </main>
      
    </>
  )
}