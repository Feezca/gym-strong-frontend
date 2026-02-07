"use client";

import { TableCustom } from "@/components/custom-table";
import { ColumnDef } from "@/components/types-table";

type PaymentsTableProps = {
    columns: ColumnDef<any>[];
    data: any[];
    title: string;
};
export default function PaymentsTable({ columns, data, title }: PaymentsTableProps) {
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