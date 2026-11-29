import { env } from "~/env";
import { Chat } from "./chat";

// read the key at request time, so the label says which model is answering
export const dynamic = "force-dynamic";

export default function Home() {
  return <Chat live={!!env.MORPH_API_KEY} />;
}
