import { redirect } from "next/navigation";

// Old URL for the AI mentor; kept so existing links keep working
export default function ChatPage() {
  redirect("/mentor");
}
