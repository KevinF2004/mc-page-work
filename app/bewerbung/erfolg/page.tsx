import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function ErfolgPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="mx-auto max-w-md text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="mt-6 text-2xl font-bold">Bewerbung erfolgreich gesendet!</h1>
        <p className="mt-2 text-muted-foreground">
          Vielen Dank für deine Bewerbung. Wir werden uns so schnell wie möglich bei dir melden.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Zurück zur Startseite</Link>
        </Button>
      </div>
    </div>
  )
}

