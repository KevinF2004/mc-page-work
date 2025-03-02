import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function BewerbungPage() {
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
            <Link href="/#features" className="font-medium transition-colors hover:text-primary">
              Features
            </Link>
            <Link href="/#about" className="font-medium transition-colors hover:text-primary">
              Über uns
            </Link>
            <Link href="/bewerbung" className="font-medium transition-colors hover:text-primary">
              Bewerbung
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button asChild variant="outline">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Zurück zur Startseite
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl space-y-8">
              <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Bewirb dich für unser Team
                </h1>
                <p className="text-muted-foreground md:text-xl">
                  Werde Teil des Minecraft-Server-Teams und hilf uns, die beste Spielerfahrung zu bieten
                </p>
              </div>
              <div className="space-y-4 rounded-lg border p-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold">Offene Positionen</h2>
                  <p className="text-sm text-muted-foreground">
                    Wir suchen derzeit motivierte Teammitglieder für folgende Positionen:
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border p-4">
                    <h3 className="font-bold">Moderator</h3>
                    <p className="text-sm text-muted-foreground">
                      Überwache den Chat, hilf Spielern und sorge für die Einhaltung der Serverregeln.
                    </p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <h3 className="font-bold">Builder</h3>
                    <p className="text-sm text-muted-foreground">
                      Gestalte beeindruckende Bauten und Landschaften für Events und Spawn-Bereiche.
                    </p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <h3 className="font-bold">Plugin-Entwickler</h3>
                    <p className="text-sm text-muted-foreground">
                      Entwickle und verbessere Spigot-Plugins für unseren Server.
                    </p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <h3 className="font-bold">Event-Manager</h3>
                    <p className="text-sm text-muted-foreground">
                      Plane und organisiere spannende Events für unsere Community.
                    </p>
                  </div>
                </div>
              </div>
              <form className="space-y-6" action="/api/submit-application" method="post">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold">Bewerbungsformular</h2>
                  <p className="text-sm text-muted-foreground">
                    Fülle das Formular aus, um dich für eine Position zu bewerben.
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <Input id="name" name="name" placeholder="Dein Name" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="alter" className="text-sm font-medium">
                      Alter
                    </label>
                    <Input id="alter" name="alter" type="number" placeholder="Dein Alter" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    E-Mail
                  </label>
                  <Input id="email" name="email" type="email" placeholder="deine.email@beispiel.de" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="discord" className="text-sm font-medium">
                    Discord-Name
                  </label>
                  <Input id="discord" name="discord" placeholder="username#1234" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="position" className="text-sm font-medium">
                    Gewünschte Position
                  </label>
                  <Select name="position">
                    <SelectTrigger>
                      <SelectValue placeholder="Position auswählen" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="moderator">Moderator</SelectItem>
                      <SelectItem value="builder">Builder</SelectItem>
                      <SelectItem value="developer">Plugin-Entwickler</SelectItem>
                      <SelectItem value="event">Event-Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="erfahrung" className="text-sm font-medium">
                    Erfahrung
                  </label>
                  <Textarea
                    id="erfahrung"
                    name="erfahrung"
                    placeholder="Beschreibe deine Erfahrungen mit Minecraft und ähnlichen Positionen"
                    className="min-h-[100px]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="motivation" className="text-sm font-medium">
                    Motivation
                  </label>
                  <Textarea
                    id="motivation"
                    name="motivation"
                    placeholder="Warum möchtest du Teil unseres Teams werden?"
                    className="min-h-[100px]"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Bewerbung absenden
                </Button>
              </form>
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

