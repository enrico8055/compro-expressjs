"use client";

import { motion } from "framer-motion";
import MagneticButton from "./components/MagneticButton";

export default function Home() {
  return (
    <div className="bg-black text-white">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] top-[-200px] left-[-200px] animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] bottom-[-200px] right-[-200px] animate-pulse"></div>
      </div>
      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-black to-black"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative max-w-5xl text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            Engineering the Future of{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Intelligent Systems
            </span>
          </h1>

          <div className="mt-10 flex justify-center gap-6">
            <MagneticButton>Get Started</MagneticButton>
            <button className="px-8 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-32 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16"
        id="about"
      >
        <div>
          <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
          <p className="text-gray-400 leading-relaxed">
            We are a team of engineers, designers, and strategists committed to
            transforming ideas into powerful digital products. Our focus is
            clarity, innovation, and measurable impact.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-indigo-600/20 to-purple-600/10 
             p-10 rounded-2xl border border-white/10 
             backdrop-blur-lg"
        >
          <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
          <p className="text-gray-400">
            To empower businesses through cutting-edge technology and design
            that drives growth and long-term success.
          </p>
        </motion.div>
      </motion.section>

      {/* SERVICES */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-32 px-6 bg-zinc-950"
        id="services"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "AI Infrastructure",
              "Machine Learning Systems",
              "Cloud Architecture",
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="p-8 rounded-2xl border border-white/10
                   bg-white/5 backdrop-blur-xl
                   hover:border-indigo-500/50
                   hover:shadow-[0_0_40px_rgba(99,102,241,0.2)]
                   transition duration-500"
              >
                <h3 className="text-xl font-semibold mb-4">{service}</h3>
                <p className="text-gray-400">
                  Enterprise-grade systems engineered for scale and reliability.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* STAT */}
      <motion.section
        id="stats"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-32 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center"
      >
        {[
          { number: "50+", label: "Enterprise Clients" },
          { number: "120+", label: "Projects Delivered" },
          { number: "99%", label: "Client Satisfaction" },
        ].map((stat, index) => (
          <div key={index}>
            <h3
              className="text-5xl font-bold bg-gradient-to-r 
               from-indigo-400 to-purple-400 
               bg-clip-text text-transparent
               drop-shadow-[0_0_30px_rgba(99,102,241,0.4)]"
            >
              {stat.number}
            </h3>
            <p className="text-gray-400 mt-3">{stat.label}</p>
          </div>
        ))}
      </motion.section>

      {/* LIVE MARKET */}
      <section className="py-12 px-6 border-y border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div
            className="tradingview-widget-container"
            dangerouslySetInnerHTML={{
              __html: `
          <div class="tradingview-widget-container__widget"></div>
          <script
            type="text/javascript"
            src="https://s3.tradingview.com/external-embedding/embed-widget-tickers.js"
            async>
          {
            "symbols": [
              {
                "proName": "BINANCE:BTCUSD",
                "title": "BTC/USD"
              },
              {
                "proName": "FX_IDC:USDIDR",
                "title": "USD/IDR"
              },
              {
                "proName": "FX_IDC:CHFIDR",
                "title": "CHF/IDR"
              },
              {
                "proName": "IDX:BBCA",
                "title": "BBCA"
              },
              {
                "proName": "IDX:BBRI",
                "title": "BBRI"
              },
              {
                "proName": "IDX:BMRI",
                "title": "BMRI"
              }
            ],
            "colorTheme": "dark",
            "isTransparent": true,
            "showSymbolLogo": true,
            "locale": "id"
          }
          </script>
        `,
            }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center" id="contact">
        <h2 className="text-4xl md:text-5xl font-bold">
          Let’s Build Something Exceptional
        </h2>
        <p className="mt-6 text-gray-400">
          Partner with us and redefine your digital presence.
        </p>

        <button className="mt-10 px-10 py-4 bg-indigo-600 rounded-full hover:bg-indigo-500 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
}
