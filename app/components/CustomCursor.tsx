"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", move)

    const hoverables = document.querySelectorAll("button, a")

    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", () => setHovered(true))
      el.addEventListener("mouseleave", () => setHovered(false))
    })

    return () => {
      window.removeEventListener("mousemove", move)
    }
  }, [])

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        animate={{
          x: position.x - (hovered ? 40 : 20),
          y: position.y - (hovered ? 40 : 20),
          width: hovered ? 80 : 40,
          height: hovered ? 80 : 40,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]
                   border border-indigo-400"
      />

      {/* Inner Dot */}
      <motion.div
        animate={{
          x: position.x - 5,
          y: position.y - 5,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-indigo-500 rounded-full pointer-events-none z-[9999]"
      />
    </>
  )
}