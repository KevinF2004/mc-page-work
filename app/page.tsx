import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Download, Users, Server, Calendar, ChevronRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Image src="/minecraft-logo.svg" alt="Minecraft Logo" width={32} height={32} className="h-8 w-8" />
            <span className="text-xl font-bold">Minecraft Server</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="font-medium transition-colors hover:text-primary">
              Startseite
            </Link>
            <Link href="#features" className="font-medium transition-colors hover:text-primary">
              Features
            </Link>
            <Link href="#about" className="font-medium transition-colors hover:text-primary">
              Über uns
            </Link>
            <Link href="/bewerbung" className="font-medium transition-colors hover:text-primary">
              Bewerbung
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button asChild>
              <Link href="#download">
                <Download className="mr-2 h-4 w-4" />
                Server beitreten
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center relative">
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="container relative z-10 flex flex-col items-center gap-4 text-center">
            <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl">
              Willkommen auf unserem Minecraft Server
            </h1>
            <p className="max-w-[700px] text-white/90 md:text-xl">
              Tauche ein in eine Welt voller Abenteuer, Kreativität und Gemeinschaft. Unser Server bietet ein
              einzigartiges Spielerlebnis für alle Minecraft-Fans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Button size="lg" asChild>
                <Link href="#download">
                  <Download className="mr-2 h-5 w-5" />
                  Server beitreten
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/bewerbung">
                  Teambewerber werden
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container space-y-12 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Server Features</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Entdecke die vielfältigen Möglichkeiten auf unserem Minecraft-Server
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Survival-Modus</h3>
                <p className="text-sm text-muted-foreground">
                  Überlebe in einer herausfordernden Welt mit angepassten Schwierigkeitsgraden und einzigartigen Biomen.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Kreativ-Modus</h3>
                <p className="text-sm text-muted-foreground">
                  Lasse deiner Kreativität freien Lauf und baue beeindruckende Strukturen ohne Einschränkungen.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Minispiele</h3>
                <p className="text-sm text-muted-foreground">
                  Spiele verschiedene Minispiele mit Freunden und anderen Spielern aus der Community.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Eigene Plugins</h3>
                <p className="text-sm text-muted-foreground">
                  Erlebe einzigartige Spielmechaniken durch unsere speziell entwickelten Spigot-Plugins.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Aktive Community</h3>
                <p className="text-sm text-muted-foreground">
                  Werde Teil einer freundlichen und hilfsbereiten Gemeinschaft von Minecraft-Enthusiasten.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Regelmäßige Events</h3>
                <p className="text-sm text-muted-foreground">
                  Nimm an spannenden Events teil und gewinne exklusive Belohnungen für deinen Charakter.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Über Uns</h2>
                <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                  Unser Minecraft-Server wurde mit dem Ziel gegründet, eine erstklassige Spielerfahrung zu bieten. Unser
                  Team besteht aus leidenschaftlichen Spielern und Entwicklern, die ständig daran arbeiten, das
                  Spielerlebnis zu verbessern.
                </p>
                <ul className="mt-8 grid gap-3">
                  <li className="flex items-center gap-3">
                    <Server className="h-5 w-5 text-primary" />
                    <span>Hochleistungs-Server mit minimaler Latenz</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-primary" />
                    <span>Engagiertes Admin- und Moderatorenteam</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>Seit 2022 online und ständig wachsend</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=400&width=400"
                  alt="Minecraft Server Team"
                  width={400}
                  height={400}
                  className="rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="download" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Bereit zum Spielen?</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Tritt unserem Server bei und werde Teil unserer wachsenden Community. Kopiere einfach die Server-Adresse
                oder nutze unseren Launcher.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <div className="flex-1 rounded-md border bg-background p-2 text-center">
                  <code className="text-sm font-semibold">play.minecraft-server.de</code>
                </div>
                <Button>Kopieren</Button>
              </div>
              <p className="text-xs text-muted-foreground">Server-Version: 1.20.4 (Spigot) | Online-Spieler: 42/100</p>
            </div>
            <div className="mx-auto mt-8 flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="gap-1">
                <Download className="h-5 w-5" />
                Launcher herunterladen
              </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} Minecraft Server. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm font-medium hover:underline underline-offset-4">
              Impressum
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline underline-offset-4">
              Datenschutz
            </Link>
            <Link href="/bewerbung" className="text-sm font-medium hover:underline underline-offset-4">
              Bewerbung
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

