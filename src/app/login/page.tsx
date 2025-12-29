import { redirect } from "next/navigation"

export default function LoginPage() {
    // Redirect to home since authentication is not required
    redirect("/tickets")
}