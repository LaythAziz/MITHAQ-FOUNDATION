import { redirect } from "next/navigation";

export const metadata={title:"لوحة الإدارة | مؤسسة الميثاق",robots:{index:false,follow:false}};

export default function AdminPage(){
  redirect("/portal");
}
