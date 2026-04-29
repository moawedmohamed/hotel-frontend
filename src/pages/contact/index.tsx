import { Mail, MapPin, Phone, Clock } from "lucide-react";
import Navbar from "../home/components/Navbar";
import Footer from "../home/components/Footer";

export const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#fbf7f1] text-[#1f1f1f]">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
            Get In Touch
          </p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Contact Luxaria
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#6c6358] sm:text-base">
            Let us craft your next luxury stay. Share your preferences and our
            concierge team will reach out with bespoke recommendations.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#eadfd2] bg-white/70 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
                Reservations
              </h2>
              <div className="mt-4 space-y-4 text-sm text-[#6c6358]">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#b28a5b]" />
                  <span>+971 555 112 334</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#b28a5b]" />
                  <span>reservations@luxaria.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#b28a5b]" />
                  <span>Marina Boulevard, Dubai</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#eadfd2] bg-white/70 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
                Concierge Hours
              </h2>
              <div className="mt-4 flex items-center gap-3 text-sm text-[#6c6358]">
                <Clock className="h-4 w-4 text-[#b28a5b]" />
                <span>Available 24/7 for all luxury requests</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#eadfd2] bg-white p-8 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6c6358]">
              Send A Message
            </h2>
            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  className="w-full rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm text-[#3f3b36] outline-none focus:border-[#b28a5b]"
                  placeholder="First name"
                  type="text"
                />
                <input
                  className="w-full rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm text-[#3f3b36] outline-none focus:border-[#b28a5b]"
                  placeholder="Last name"
                  type="text"
                />
              </div>
              <input
                className="w-full rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm text-[#3f3b36] outline-none focus:border-[#b28a5b]"
                placeholder="Email"
                type="email"
              />
              <textarea
                className="min-h-[140px] w-full rounded-2xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm text-[#3f3b36] outline-none focus:border-[#b28a5b]"
                placeholder="Tell us about your stay"
              />
              <button className="w-full rounded-full bg-[#1b1c1f] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-[#2b2d32]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
