import { redirect } from "next/navigation";

export default function Home() {
  // Auth check disabled temporarily
  redirect("/dashboard");
}
