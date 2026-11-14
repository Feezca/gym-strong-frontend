import { get } from "@/app/base/lib/client/base";
import { SelectOption } from "@/components/types-form";
import { Member } from "@/lib/types";
import Form from "./form";

export default async function PageNewMember() {
    const members = (await get("/api/member")).data as Member[];
    const memberOptions: SelectOption[] = members.map((member) => ({
        value: member.id.toString(),
        label: member.name,
    }));
    
    return <Form memberOptions={memberOptions} />
}
