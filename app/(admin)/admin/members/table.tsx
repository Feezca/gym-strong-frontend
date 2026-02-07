"use client";

import { TableCustom } from "@/components/custom-table";
import { ColumnDef } from "@/components/types-table";
import { Member } from "@/lib/types";

type MembersTableProps = {
    columns: ColumnDef<Member>[];
    data: Member[];
    title: string;
};
export default function MembersTable({ columns, data, title }: MembersTableProps) {
    return(
         <TableCustom
                data={data}
                columns={columns}
                title={title}
                actions={[
                    { label: "View", onClick: (row) => console.log(row) },
                    {
                        label: "Delete",
                        onClick: (row) => console.log("delete", row),
                    },
                ]}
            />
    )
}