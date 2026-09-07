import { docsSidebarItems } from "@/constants/sidebar";
import { redirect } from "next/navigation";

export default async function Doc() {
	return redirect(docsSidebarItems[0].href);
}