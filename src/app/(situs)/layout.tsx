import Nav from "@/components/nav";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";

// Layout situs publik. /admin punya layout sendiri, jadi tidak ikut nav/footer.
export default function SitusLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
      <ChatWidget />
    </>
  );
}
