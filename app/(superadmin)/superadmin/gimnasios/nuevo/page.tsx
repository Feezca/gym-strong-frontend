import { CreateGymForm } from "@/features/gyms/components/CreateGymForm";
import { PageHeader } from "@/components/shared/PageHeader";

export default function NewGymPage() {
    return (
        <div className="flex w-full max-w-lg flex-col gap-6">
            <PageHeader
                title="Alta de gimnasio"
                subtitle="Se crea el gimnasio y la cuenta de su dueño."
            />
            <section className="glass rounded-3xl p-6">
                <CreateGymForm />
            </section>
        </div>
    );
}
