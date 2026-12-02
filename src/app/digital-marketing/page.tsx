import { redirect } from "next/navigation";

/* There is no digital marketing service page yet. Old links land on the
   services list instead. */
export default function DigitalMarketingPage() {
  redirect("/services");
}
