import { Directory } from "@/components/directory";

import { services } from "./services-screen";

export default function Search() {
  return <Directory services={services} searching />;
}
