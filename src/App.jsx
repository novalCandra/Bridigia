import { Camera, ChevronDown, Flower, Heart } from "lucide-react";
import "./App.css";
import Navbar from "./components/Navbar";
import ImageProfile from "./assets/img_two.jpg";
import Footer from "./components/Footer";
import { DataConfigGalery } from "./config/configGalery";
function App() {
  return (
    <>
      <div className="min-h-screen overflow-x-hidden bg-[#FFFBF7] text-[#5D4E4E] font-sans">
        <Navbar />
        {/* Hero Header */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
          <div className="max-w-4xl w-full text-center relative z-10">
            <div className="inline-block mb-8">
              <div className="flex items-center space-x-3 text-[#BCAAA4] tracking-[0.2rem] text-xs uppercase font-semibold">
                <span className="w-8 h-px bg-[#D7CCC8]"></span>
                <span> Bridgitte Alexandra Ramos</span>
                <span className="w-8 h-px bg-[#D7CCC8]"></span>
              </div>
            </div>
            <h1 className="text-5xl md:text-8xl font-serif leading-[1.1] text-[#5D4E4E] mb-8 animate-fade-in">
              Where your heart <br />
              <span className="italic text-[#E57373]">finds its home.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#8D7B7B max-w-2xl mx-auto font-light leading-relaxed mb-12">
              “Love is not about how many days, months, or years you have been
              together. Love is about how much you love each other every single
              day"
            </p>
            <div className="flex flex-col  sm:flex-row items-center justify-center gap-6">
              <a className="px-10 py-4 bg-[#E57373] hover:bg-[#D32F2F] text-white rounded-full transition-all shadow-lg shadow-rose-200/50 hover:-translate-y-1 font-medium cursor-pointer">
                Ready Our Glay
              </a>
              <a className="px-10 py-4 bg-white hover:bg-[#FAF3F3] text-[#8D7B7B] border border-[#F1E4E4] rounded-full transition-all hover:-translate-y-1 font-medium cursor-pointer">
                View Memories
              </a>
            </div>
          </div>

          {/* elmenet */}
          <div className="absolute top-[20%] right-[10%] opacity-20">
            <Heart
              size={40}
              className="text-[#E57373] fill-[#E57373] animate-pulse"
            />
          </div>
          <div className="absolute bottom-[10%] left-[10%] opacity-20">
            <Heart
              size={40}
              className="text-[#E57373] fill-[#E57373] animate-pulse"
            />
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
            <ChevronDown size={30} />
          </div>
        </section>
        {/* end Hero Header */}
        {/* Hero Profile */}
        <section className="px-6 py-24 bg-[#FAF6F2]">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -inset-0 bg-[#F8D7DA]/30 rounded-[40px] blur-2xl group-hover:opacity-100 transition-all"></div>
              <div className="relative rounded-[40px] shadow-2xl overflow-hidden border-[12px] border-white">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FCE4EC] to-[#F3E5F5]">
                  <img src={ImageProfile} alt="Foto Image" />
                </div>
                <div className="absolute -bottom-6 -right-6 h-32 bg-[#E57373]/10 rounded-full blur-3xl"></div>
              </div>
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.3rem] text-[#E57373] font-bold block mb-4">
                MY PROFILE
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#5D4E4E] mb-8">
                Our Journey <br /> <span> to Forever.</span>
              </h2>
              <div className="space-y-6 text-[#7D6B6B] text-lg font-light">
                <p>
                  It started as a whisper in the wind—a simple meeting that
                  turned into a lifetime of meaning. We found solace in each
                  other's presence and strength in our shared dreams.
                </p>
                <p>
                  Through every sunrise and every quiet evening, we have built a
                  sanctuary of trust and affection. This is where we share our
                  world, unscripted and beautiful.
                </p>
              </div>
              <div className="mt-12 flex items-center space-x-4">
                <div className="w-12 h-px  bg-[#D7CCC8]"></div>
                <p className="font-serif italic text-xl text-[#8B5E5E]">
                  Seeing you makes my heart melt
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Hero Profile */}
        {/* gallery Foto */}
        <section className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-xs uppercase tracking-[0.5rem] text-[#BCAAA4] font-bold mb-4">
                Gallery
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif text-[#5D4E4E]">
                Sweet and Funny Photos
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-col-2 lg:grid-cols-3 gap-10">
            {DataConfigGalery.map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative aspect-square bg-[#FAF3F3] rounded-[30px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-[#F1E4E4]">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="flex items-center justify-center min-h-10">
                    <img src={item.src} />
                  </div>
                </div>
                <p className="text-center mt-10 text-xl md:text-lg">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* end Gallery Foto */}
        {/* Message */}
        <div className="py-24 px-6 bg-[#FAF6F2] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#E57373]/5 rounded-full blur-[100px]"></div>

          <div className="max-w-3xl mx-auto relative z-10">
            <div className="bg-white p-12 md:p-20 rounded-[50px] shadow-2xl shadow-rose-100/50 border border-[#F1E4E4] relative">
              <div className="absolute top-10 right-10 text-[#E57373]/20">
                <Flower size={40} />
              </div>
              <span className="text-xs uppercase tracking-[0.3rem] text-[#8B5E5E] font-bold block mb-8 text-center">
                A Special Message
              </span>

              <div className="space-y-8 text-center">
                <h4 className="text-4xl md:text-5xl font-serif italic text-[#8B5E5E] tracking-tight leading-snug">
                  "My love for you is a journey, starting at forever and ending
                  at never."
                </h4>

                <div className="w-16 h-px bg-[#E57373]/30 mx-auto"></div>
                <p className="text-[#7D6B6B] text-lg font-light leading-relaxed">
                  Every day with you feels like a beautiful dream I never want
                  to wake up from. Thank you for being my peace, my joy, and my
                  greatest adventure. You are everything I never knew I needed.
                </p>
                <p className="text-[#E57373] font-serif italic text-2xl pt-6">
                  With all my heart, always.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* End Message */}
        {/* Forever */}
        <section className="py-24 text-center px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <div className="relative inline-block">
                <Heart className="w-16 h-16 text-[#F8D7DA] mx-auto fill-[#F8D7DA]" />
                <Heart className="w-8 h-8 text-[#E57373] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-[#E57373]" />
              </div>
            </div>
          </div>
          <h2 className="text-5xl md:text-7xl font-serif text-[#5D4E4E] mb-6">
            Forever With You.
          </h2>
          <p className="text-[#BCAAA4] text-xl uppercase tracking-[0.5em] font-medium mb-16">
            Eternal • Peaceful • True
          </p>
        </section>
        {/* end Forver */}
        {/* footer */}
        <Footer />
        {/* end Footer */}
      </div>
    </>
  );
}

export default App;
