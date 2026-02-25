"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const sections = ["home", "about", "services", "contact"]

export default function Navbar() {
  const [active, setActive] = useState("home")
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lastScroll, setLastScroll] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY

      // detect scroll direction
      if (currentScroll > lastScroll && currentScroll > 100) {
        setHidden(true)
      } else {
        setHidden(false)
      }

      setScrolled(currentScroll > 20)
      setLastScroll(currentScroll)

      // scroll spy
      const scrollPosition = currentScroll + 200

      sections.forEach((id) => {
        const element = document.getElementById(id)
        if (element) {
          if (
            scrollPosition >= element.offsetTop &&
            scrollPosition < element.offsetTop + element.offsetHeight
          ) {
            setActive(id)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScroll])

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-50
          px-8 py-3 rounded-full flex gap-8 text-sm
          ${
            scrolled
              ? "backdrop-blur-xl bg-white/5 border border-white/10"
              : "bg-transparent"
          }`}
        >
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="relative px-3 py-1 transition"
            >
              {active === id && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}

              <span
                className={`relative z-10 ${
                  active === id
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </span>
            </a>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}