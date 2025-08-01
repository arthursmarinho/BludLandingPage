import Header from "./components/Header";
import MainPage from "./components/MainPage";
import OurJob from "./components/OurJob";
export default function Home() {
  return (
    <div className="bg-[#E5E9DE] h-screen">
      <div>
        <Header />
      </div>
      <div className="">
        <MainPage />
      </div>
      <div id="our-job" className="flex items-center justify-center">
        <OurJob />
      </div>
    </div>
  );
}
