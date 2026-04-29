import {
  CalendarCheck2,
  MapPin,
  Search,
  ShieldCheck,
  UserRound,
  Headphones,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const heroImage = "/src/img/Gemini_Generated_Image_ukhq3sukhq3sukhq.png";
const suiteImage = "/src/img/Gemini_Generated_Image_53vdx353vdx353vd.png";
const deluxeImage = "/src/img/Gemini_Generated_Image_64361v64361v6436.png";
const gardenImage = "/src/img/Gemini_Generated_Image_6yv2y96yv2y96yv2.png";
const spaImage = "/src/img/Gemini_Generated_Image_c03x8pc03x8pc03x.png";
const cocktailImage = "/src/img/Gemini_Generated_Image_czzyouczzyouczzy.png";
const diningImage = "/src/img/Gemini_Generated_Image_d69ugod69ugod69u.png";
const oceanImage = "/src/img/Gemini_Generated_Image_h92zbih92zbih92z.png";

const roomTabs = ["All Rooms", "Standard", "Deluxe", "Suites"];

const accommodations = [
  {
    tag: "Signature Suite",
    title: "Royal Presidential Suite",
    description:
      "Panoramic views of the coastline with private infinity pool access.",
    price: "$2,450",
    image: suiteImage,
    layout: "large",
  },
  {
    tag: "Deluxe",
    title: "Heritage Deluxe Room",
    description:
      "Classic architecture meets modern luxury in our heritage wing.",
    price: "$680",
    image: deluxeImage,
    layout: "small",
  },
  {
    tag: "Standard",
    title: "Garden Sanctuary",
    description:
      "Quiet, sophisticated rooms overlooking our private botanical gardens.",
    price: "$420",
    image: gardenImage,
    layout: "small",
  },
];

const benefits = [
  {
    title: "Secure Payment",
    description:
      "State-of-the-art encryption for your peace of mind. We accept all major cards.",
    icon: ShieldCheck,
  },
  {
    title: "Free Cancellation",
    description:
      "Flexible for the modern traveler. Cancel up to 24 hours before check-in.",
    icon: CalendarCheck2,
  },
  {
    title: "24/7 Concierge",
    description:
      "Our dedicated experts are available around the clock for every request.",
    icon: Headphones,
  },
];

const experienceGallery = [
  { image: spaImage, alt: "Private spa pool", size: "large" },
  { image: cocktailImage, alt: "Signature cocktail", size: "tall" },
  { image: diningImage, alt: "Fine dining table", size: "small" },
  { image: oceanImage, alt: "Ocean vista", size: "small" },
];

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#fbf7f1] text-[#1f1f1f]">
      <Navbar />
      <section className="relative min-h-[100vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury hotel"
            className="h-full w-full object-fit"
          />
          <div className="absolute inset-0 bg-black/35" />
        </div>

        <div className="relative z-10 mx-auto mt-40 flex max-w-6xl flex-col items-center px-4 pb-20 pt-24 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-wide text-white sm:text-4xl lg:text-5xl">
            The Art of Refined Living
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-white/85 sm:text-base">
            Bespoke stays in the world&apos;s most prestigious destinations,
            where timeless elegance meets unparalleled service.
          </p>

          <div className="mt-10 w-full max-w-3xl rounded-2xl bg-[#f8f1e7] p-4 text-left text-[#1f1f1f] shadow-2xl sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
              <div className="rounded-xl border border-[#ead9c7] bg-white px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7f63]">
                  Destination
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-[#9a7f63]" />
                  <span className="text-[#5a4a3b]">Where to?</span>
                </div>
              </div>
              <div className="rounded-xl border border-[#ead9c7] bg-white px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7f63]">
                  Dates
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <CalendarCheck2 className="h-4 w-4 text-[#9a7f63]" />
                  <span className="text-[#5a4a3b]">Add dates</span>
                </div>
              </div>
              <div className="rounded-xl border border-[#ead9c7] bg-white px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7f63]">
                  Guests
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <UserRound className="h-4 w-4 text-[#9a7f63]" />
                  <span className="text-[#5a4a3b]">2 Adults, 1 Room</span>
                </div>
              </div>
              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#1b1c1f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2b2d32]">
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="accommodations" className="bg-[#fbf7f1] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
                Curated Accommodations
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#1f1f1f]">
                Curated Accommodations
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#6c6358]">
                From cozy standard retreats to expansive presidential suites,
                discover a sanctuary tailored to your exact desires.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 rounded-full bg-[#f2e7da] p-2 text-[#5a4a3b]">
              {roomTabs.map((tab, index) => (
                <button
                  key={tab}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    index === 0
                      ? "bg-white text-[#1f1f1f] shadow"
                      : "text-[#6b5a48] hover:text-[#1f1f1f]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={accommodations[0].image}
                alt={accommodations[0].title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                  {accommodations[0].tag}
                </span>
                <h3 className="mt-4 text-2xl font-semibold">
                  {accommodations[0].title}
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  {accommodations[0].description}
                </p>
                <div className="mt-5 flex items-center gap-3 text-sm">
                  <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                    From
                  </span>
                  <span className="text-2xl font-semibold">
                    {accommodations[0].price}
                  </span>
                  <span className="text-white/70">/night</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {accommodations.slice(1).map((room) => (
                <div
                  key={room.title}
                  className="overflow-hidden rounded-3xl bg-[#f8f1e7] text-[#1f1f1f]"
                >
                  <div className="relative h-44">
                    <img
                      src={room.image}
                      alt={room.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#1f1f1f]">
                      {room.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="text-lg font-semibold">{room.title}</h4>
                    <p className="mt-2 text-sm text-[#5a4a3b]">
                      {room.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div>
                        <span className="font-semibold text-[#b28a5b]">
                          {room.price}
                        </span>
                        <span className="text-[#6b5a48]"> /night</span>
                      </div>
                      <button className="text-xs font-semibold uppercase tracking-widest text-[#1f1f1f]">
                        Explore &gt;
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="bg-[#f5efe6] py-10 text-[#1f1f1f]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f6d7a3]">
                <benefit.icon className="h-5 w-5 text-[#8a6a40]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-xs text-[#6b5a48]">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="bg-[#fbf7f1] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] uppercase tracking-[0.5em] text-[#b28a5b]">
            Exclusivity Redefined
          </p>
          <h2 className="mt-4 text-center text-3xl font-semibold text-[#1f1f1f]">
            The Royal Experience
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-h-[20rem] overflow-hidden rounded-3xl sm:min-h-[26rem] lg:min-h-[32rem]">
              <img
                src={experienceGallery[0].image}
                alt={experienceGallery[0].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-6">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={experienceGallery[1].image}
                  alt={experienceGallery[1].alt}
                  className="h-72 w-full object-cover sm:h-80"
                />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {experienceGallery.slice(2).map((item) => (
                  <div key={item.alt} className="overflow-hidden rounded-3xl">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-56 w-full object-cover sm:h-64"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;
