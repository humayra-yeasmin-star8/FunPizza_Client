"use client"

import * as React from "react"
import { motion, MotionConfig } from "motion/react"

type AnimatedProps = {
  children: React.ReactNode
  className?: string
  /** Seconds to wait first, so a row of cards arrives one by one. */
  delay?: number
}

/** Slides content up gently the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: AnimatedProps) {
  return (
    // People who ask their device for less motion only get the fade.
    <MotionConfig reducedMotion="user">
      <motion.div
        // Never fully hidden, so nothing is lost if scripts don't load.
        initial={{ opacity: 0.35, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px" }}
        transition={{ duration: 0.45, ease: "easeOut", delay }}
        className={className ?? "h-full"}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}

/** Drifts up and down slowly, for the tags around the logo. */
export function Floating({ children, className, delay = 0 }: AnimatedProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
