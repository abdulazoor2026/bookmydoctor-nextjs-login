import Header from "./components/Header";
import LoginCard from "./components/LoginCard";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-white flex justify-center items-start pt-20">
        <LoginCard />
      </main>

      <Footer />
    </>
  );
}