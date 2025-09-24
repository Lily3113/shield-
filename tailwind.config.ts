import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        neon: {
          cyan: "hsl(var(--neon-cyan))",
          purple: "hsl(var(--neon-purple))",
          pink: "hsl(var(--neon-pink))",
          yellow: "hsl(var(--neon-yellow))",
          green: "hsl(var(--neon-green))",
          orange: "hsl(var(--neon-orange))",
        },
        xp: {
          bronze: "hsl(var(--xp-bronze))",
          silver: "hsl(var(--xp-silver))",
          gold: "hsl(var(--xp-gold))",
          platinum: "hsl(var(--xp-platinum))",
          diamond: "hsl(var(--xp-diamond))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "cyber-pulse": {
          "0%, 100%": { 
            opacity: "1",
            transform: "scale(1)",
          },
          "50%": { 
            opacity: "0.8",
            transform: "scale(1.02)",
          },
        },
        "glow-pulse": {
          "0%, 100%": { 
            boxShadow: "0 0 20px hsl(180 100% 50% / 0.4)",
          },
          "50%": { 
            boxShadow: "0 0 40px hsl(180 100% 50% / 0.8), 0 0 60px hsl(180 100% 50% / 0.4)",
          },
        },
        "achievement-pulse": {
          "0%, 100%": { 
            transform: "scale(1)",
            boxShadow: "0 0 20px hsl(60 100% 50% / 0.4)",
          },
          "50%": { 
            transform: "scale(1.05)",
            boxShadow: "0 0 40px hsl(60 100% 50% / 0.8), 0 0 60px hsl(60 100% 50% / 0.4)",
          },
        },
        "level-up": {
          "0%": { 
            transform: "scale(0.8) rotate(-5deg)",
            opacity: "0",
          },
          "50%": { 
            transform: "scale(1.1) rotate(2deg)",
          },
          "100%": { 
            transform: "scale(1) rotate(0deg)",
            opacity: "1",
          },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "neon-flicker": {
          "0%, 100%": { 
            textShadow: "0 0 5px currentColor, 0 0 10px currentColor",
            opacity: "1",
          },
          "50%": { 
            textShadow: "0 0 2px currentColor, 0 0 5px currentColor",
            opacity: "0.8",
          },
        },
        "slide-up": {
          from: {
            opacity: "0",
            transform: "translateY(10px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "cyber-pulse": "cyber-pulse 2s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "slide-up": "slide-up 0.3s ease-out",
        "achievement-pulse": "achievement-pulse 2s ease-in-out infinite",
        "level-up": "level-up 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "float": "float 6s ease-in-out infinite",
        "neon-flicker": "neon-flicker 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
