import { redirect } from "next/navigation";

// Zed Gift Shop now opens directly into the catalogue.
// The separate marketing homepage has been retired.
export default function HomePage() {
  redirect("/shop");
}
