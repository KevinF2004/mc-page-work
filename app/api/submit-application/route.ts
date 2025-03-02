import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    // Hier würdest du normalerweise die Daten in eine Datenbank speichern
    // oder per E-Mail versenden
    console.log("Bewerbung erhalten:", Object.fromEntries(formData))

    // In einer PHP-Implementierung würde hier der Code stehen, um die Daten
    // in eine Datenbank zu speichern oder per E-Mail zu versenden

    return NextResponse.redirect(new URL("/bewerbung/erfolg", request.url), 303)
  } catch (error) {
    console.error("Fehler beim Verarbeiten der Bewerbung:", error)
    return NextResponse.redirect(new URL("/bewerbung/fehler", request.url), 303)
  }
}

