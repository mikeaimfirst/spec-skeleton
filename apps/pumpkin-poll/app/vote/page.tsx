/**
 * /vote - Voting route
 *
 * The design spec lists /vote as a named route.  Voting is handled directly
 * on the gallery at /, so this page performs a permanent redirect there.
 * Next.js executes the redirect on the server; the browser never renders
 * this component.
 */
import { redirect } from "next/navigation";

export const metadata = {
  title: "Vote - PumpkinPoll",
  description: "Vote for your favourite Halloween costume.",
};

export default function VotePage() {
  redirect("/");
}
