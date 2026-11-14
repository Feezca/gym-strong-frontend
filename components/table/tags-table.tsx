
import { useEffect, useRef, useState } from "react";
import { ReadonlyURLSearchParams, useSearchParams } from "next/navigation";
import Spinner from "./spinner";
import { EneCellDef, EneFilterDef, EneTable } from "./enetable";
import { Badge } from "../ui/badge";
import { get } from "@/app/base/lib/client/base";


interface TagsTableProps {
    onSuccess: (any: any) => void;
    submitButtonRef?: any;
    props: {
        tag: any;
        row: any;
        category: any;
    }
}

const ShowSpinner = ({ show }: { show: boolean }) => {
  return (
    <div className={`spinner-container ${show ? "visible" : "hidden"}`}>
      <Spinner className="text-white" size="large">
        <span className="text-white">Cargando...</span>
      </Spinner>
    </div>
  );
};



export default function TagsTable(
  { onSuccess, submitButtonRef, props }: TagsTableProps
) {
  
    const columns: EneCellDef[] = [
      {
        id: "select",
        type: "select",
      },
      {
        id: "keyword",
        type: "text",
        show: "hidden"
      },
      {
        id: "id",
        header: "Identifier",
        first: { type: "text", accessor: "id" },
        show: "hidden",
      },
      {
        id: "name",
        header: "Nombre",
        first: { type: "text", accessor: "name" },
      },
      {
        id: "description",
        header: "Descripción",
        first: { type: "text", accessor: "description", transform: (data) => data != null && data != undefined && data !== "" ? data : "-" },
      },
      {
        id: "action",
        first: {
          type: "action",
    
          menu: [
            // { id: "delete", text: "Eliminar" },
          ],
        },
      },
    ];

    const [loading, setLoading] = useState(false);

    const [dataMS, setDataMS] = useState<any>({ content: [] });
    const [filters, setFilters] = useState<EneFilterDef[]>([]);

    const sp = useSearchParams();
    const spRef = useRef<ReadonlyURLSearchParams>(sp);

    // console.log(sp, spRef)

    async function fetchData(sp?: Record<string, any>) {
        setLoading(true);
        const res = await get(`/tag/generic/search?${sp ? sp.toString() : 'page=0&size=10'}&tag=${props.tag.id}&category=${props.category}`);
        if (res.data) {
            const data = res.data;
            // const data = await fetchMedicalService(sp, 1);
            setDataMS(data);
        }
        setLoading(false);
    }

    useEffect(() => {
      fetchData();
    }, []);

    useEffect(() => {
        if (sp != spRef.current && spRef.current != undefined) {
            spRef.current = sp;
            let keyword = sp.get("keyword") ?? "";
            const searchP = new ReadonlyURLSearchParams({ page: sp.get("page") ?? '0', size: sp.get("size") ?? '10', keyword });
            fetchData(searchP);
        } else {
            spRef.current = sp;
        }
    }, [sp])

    const categoryLabel = props.category == "Medication" ? "Medicamentos" : 
                props.category == "BillingCode" ? "Códigos de facturacion" : 
                props.category == "MedicalService" ? "Prestaciones" : 
                props.category == "Specialty" ? "Especialidades" : 
                props.category == "HealthCareService" ? "Servicios de salud" : 
                ""

    return (
        <div>
          <ShowSpinner show={loading} />
          <div className="flex gap-2 font-medium">
            <div>
              {categoryLabel} - Con etiqueta</div>
            <Badge
                className="text-black text-sm w-fit"
                style={{
                    backgroundColor: `${props.tag.color}${props.tag.color.length === 7 ? '70' : ''}`,
                    borderColor: props.tag.color,
                    textShadow: '0 0 2px #fff'
                }}
            >
              <div>{props.tag.name}</div>
            </Badge>
          </div>
            <EneTable 
                filters={filters}
                columns={columns}
                data={dataMS.content}
                pageInfo={dataMS}
                noResults={"No se encontraron " + categoryLabel + " con esta etiqueta."}
            />
        </div>
    )
}