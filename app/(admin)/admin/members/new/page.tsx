import { get } from "@/app/base/lib/client/base";
import Form from "./form";
import { User } from "@/lib/types";
import { SelectOption } from "@/components/types-form";

export default async function PageNewMember() {
    const availableTrainers = (await get("/api/admin/staff")).data as User[];
    const trainerOptions: SelectOption[] = availableTrainers.map((trainer) => ({
        value: trainer.id.toString(),
        label: trainer.name,
    }));
    
    return <Form trainerOptions={trainerOptions} />
}
