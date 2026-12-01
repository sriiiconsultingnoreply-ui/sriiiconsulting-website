import { redirect } from "next/navigation";

/** Merged with Contacts — use the queue tab there. */
export default function CrmFollowUpsRedirectPage() {
  redirect("/crm/contacts?view=queue");
}
