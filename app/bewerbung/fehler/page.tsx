import Link from "next/link"
import { Button } from "@/components/ui/button"
import { XCircle } from "lucide-react"

export default function FehlerPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="mx-auto max-w-md text-center">
        <XCircle className="mx-auto h-16 w-16 text-red-500" />
        <h1 className="mt-6 text-2xl font-bold">Fehler beim Senden der Bewerbung</h1>
        <p className="mt-2 text-muted-foreground">
          Leider ist beim Senden deiner Bewerbung ein Fehler aufgetreten. Bitte versuche es später noch einmal.
        </p>
        <Button asChild className="mt-6">
          <Link href="/bewerbung">Zurück zum Formular</Link>
        </Button>
      </div>
    </div>
  )
}

