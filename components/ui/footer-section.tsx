"use client"

import * as React from "react"
import { Moon, Send, Sun } from "lucide-react"
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
} from "react-icons/fa6"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const socials = [
  {
    label: "GitHub",
    tooltip: "Follow me on GitHub",
    href: "https://github.com/",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    tooltip: "Connect with me on LinkedIn",
    href: "https://www.linkedin.com/",
    Icon: FaLinkedinIn,
  },
  {
    label: "Telegram",
    tooltip: "Message me on Telegram",
    href: "https://t.me/",
    Icon: FaTelegram,
  },
  {
    label: "Instagram",
    tooltip: "Follow me on Instagram",
    href: "https://instagram.com/nhat.uiel",
    Icon: FaInstagram,
  },
]

function Footerdemo() {
  const [isDarkMode, setIsDarkMode] = React.useState(true)

  return (
    <footer
      className={`relative border-t bg-background text-foreground transition-colors duration-300 ${
        isDarkMode ? "" : "footer-light"
      }`}
    >
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* NEWSLETTER */}

          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Stay Connected
            </h2>
            <p className="mb-6 text-muted-foreground">
              Join our newsletter for the latest updates and
              exclusive offers.
            </p>
            <form
              className="relative"
              onSubmit={(event) => event.preventDefault()}
            >
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>

          {/* CONTACT ME */}

          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Me</h3>
            <address className="space-y-2 text-sm not-italic">
              <p>
                Email:{" "}
                <a
                  href="mailto:nihatulil@gmail.com"
                  className="transition-colors hover:text-primary"
                >
                  nihatulil@gmail.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="https://wa.me/6281337488085"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  +62 813 3748 8085
                </a>
              </p>
              <p>
                Instagram:{" "}
                <a
                  href="https://instagram.com/nhat.uiel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  @nhat.uiel
                </a>
              </p>
            </address>
          </div>

          {/* FOLLOW ME */}

          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold">Follow Me</h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider delayDuration={200}>
                {socials.map((social) => (
                  <Tooltip key={social.label}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="group rounded-full"
                        onClick={() =>
                          window.open(social.href, "_blank", "noopener")
                        }
                      >
                        <social.Icon className="h-4 w-4 text-zinc-400 transition-colors duration-300 group-hover:text-emerald-400" />
                        <span className="sr-only">{social.label}</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{social.tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4" />
              <Switch
                id="dark-mode"
                checked={isDarkMode}
                onCheckedChange={setIsDarkMode}
              />
              <Moon className="h-4 w-4" />
              <Label htmlFor="dark-mode" className="sr-only">
                Toggle dark mode
              </Label>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Muhammad Nihat Ulil Amri.
            All rights reserved.
          </p>
          <nav className="flex gap-4 text-sm">
            <a href="#" className="transition-colors hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              Terms of Service
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              Cookie Settings
            </a>
          </nav>
        </div>

      </div>
    </footer>
  )
}

export { Footerdemo }
