"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  CellContext,
  ColumnDef,
  ColumnFiltersState,
  Table as TableType,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import * as icons from "lucide-react";
import {
  ChevronDown,
  LucideIcon,
  Minus,
  MoreHorizontal,
  MoreVerticalIcon,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, {
  Dispatch,
  JSX,
  ReactNode,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import TagsTable from "./tags-table";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Progress } from "../ui/progress";
import { ScrollArea } from "../ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { useDialogList } from "../hooks/useDialogList";
import { DataTableFacetedFilter } from "./faceted-filter";
import { DataTablePagination } from "./table-pagination";

function resolvePath(object: any, path: string) {
  let obj: any = object;
  for (const section of path.split(".")) {
    if (obj && typeof obj === "object") {
      obj = obj[section] as any;
    }
  }
  return obj;
}

function resolveLabel(object: any, label: string): string {
  const RegExp: RegExp = /:[a-zA-Z.]+\|/g;
  let res: string = label;

  const matches = label.match(RegExp);
  if (matches) {
    const paths = matches.map((x) => x.replace(":", "").replace("|", ""));
    for (const path of paths)
      res = res.replace(":" + path + "|", resolvePath(object, path));
    return res;
  } else {
    res = resolvePath(object, label);
    if (res) return res;
    return "";
  }
}

function resolveUrl(object: any, url: string): string {
  const RegExp: RegExp = /:[a-zA-Z.]+/g;
  let res: string = url;

  const matches = url.match(RegExp);
  if (matches) {
    const paths = matches.map((x) => x.replace(":", ""));
    for (const path of paths)
      res = res.replace(":" + path, resolvePath(object, path));
    return res;
  } else {
    res = resolvePath(object, url);
    if (res) return res;
    return url;
  }
}

export interface EneFilterDef {
  id: string;
  placeHolder?: string;
  title?: string;
  options?: { label: string; value: string }[];
  type: "text" | "select" | "date";
  defaultValue?: any;
  single?: boolean;
}

export interface EneCellDef {
  [x: string]: any;
  id: string;
  header?: string;
  type?: string;
  first?: {
    type: string;
    accessor?: string;
    menu?: {
      id: string;
      text?: string;
      disabledOption?: (string | number)[][];
      watch?: string[];
      icon?: ReactNode;
      variableText?: string[];
    }[];
    list?: Record<string, string>;
    listTag?: Record<string, string>;
    transform?: (data: any) => ReactNode;
    hover?: string;
    hideCase?: string[];
  };
  right?: {
    type: string;
    accessor?: string;
    menu?: { id: string; text: string }[];
    transform?: (data: any) => string;
  };
  second?: {
    type: string;
    accessor?: string;
    menu?: { id: string; text: string }[];
    transform?: (data: any) => string;
  };
  array?: {
    type: "string" | "object";
    cellTitle?: string;
    accumulate?: string;
    secondAccumulate?: string;
    accessor: string;
    transform?: (data: any) => string;
    accessors?: {
      first: string;
      second?: string;
      transform?: (data: any) => string;
    };
    auxAccessors?: {
      first: string;
      second?: string;
      transform?: (data: any) => string;
    };
    href?: string;
    emptyText?: string;
  };
  custom?: (def: EneCellDef, obj: any) => React.ReactNode;
  variant?: Record<string, string>;
  show?: undefined | "always" | "hidden" | "from-md" | "from-sm"; // undefined is always
  href?: string;
  className?: Record<string, string>;
  pickerClassName?: boolean;
  onEnter?: boolean;
  onAction?: string;
  hidePageSizeSelector?: boolean;
}

export interface EnePageInfo {
  page: number;
  size: number;
  totalSize: number;
}

export interface EneAction {
  id: string;
  title: string;
  href?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fn?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  options?: EneAction[];
  disabled?: boolean;
}

interface DataTableProps<TData, TValue> {
  actions?: EneAction[];
  menu?: EneAction[];
  filters: EneFilterDef[];
  columns: EneCellDef[];
  contextActions?: EneAction[];
  topContextActions?: EneAction[];
  contextFunction?: (
    actionId: string,
    values: number[],
    disabled?: boolean
  ) => void | Promise<void> | boolean;
  objectContextFunction?: (
    actionId: string,
    values: number[],
    objects: Object[]
  ) => void | Promise<void> | boolean;
  onSelect?: (rowIds: number[]) => void;
  data: TData[];
  pageInfo?: Record<string, any>;
  onAction?: (actionId: string, itemId: number | string) => any;
  onActionObject?: (actionId: string, object: any) => any;
  onRowSelected?: (rowSelected: any) => any;
  className?: string;
  pickerClassName?: boolean;
  focused?: boolean;
  noResults?: string;
  getRowColor?: (row: TData) => string | undefined;
  getTextColor?: (row: TData) => string | undefined;
  onRowChecked?: (row: any) => void;
  hidePageSizeSelector?: boolean;
  idsState?: { ids: Set<number>; setIds: Dispatch<SetStateAction<Set<number>>>; }
  disableClearSelection?: boolean;
}

interface ActionsProps {
  actions?: EneAction[];
  menu?: EneAction[];
}
function Actions(props: ActionsProps) {
  return (
    <div className="flex items-center space-x-2 justify-end">
      {props.actions &&
        props.actions.map((action) => (
          <>
            {action.options ? (
              <Popover key={action.id}>
                <PopoverTrigger asChild>
                  <Button
                    className="flex gap-1"
                    variant={action.variant ?? "outline"}
                    onClick={action.fn}
                  >
                    <div>{action.title}</div>
                    <ChevronDown />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="grid p-1 w-min">
                  {action.options?.map((opt) =>
                    opt.fn ? (
                      <Button
                        className="justify-start rounded-none"
                        disabled={action.disabled}
                        variant={opt.variant ? opt.variant : "ghost"}
                        type="button"
                        onClick={opt.fn}
                        key={opt.id}
                      >
                        {opt.title}
                      </Button>
                    ) : (
                      <Button
                        variant={opt.variant ? opt.variant : "ghost"}
                        asChild
                        disabled={action.disabled}
                        key={opt.id}
                      >
                        <Link href={opt.href ?? ""}>
                          {opt.iconLeft}
                          {opt.title}
                          {opt.iconRight}
                        </Link>
                      </Button>
                    )
                  )}
                </PopoverContent>
              </Popover>
            ) : action.fn ? (
              <Button
                variant={action.variant ? action.variant : "default"}
                type="button"
                disabled={action.disabled}
                onClick={action.fn}
                key={action.id}
              >
                {action.iconLeft}
                {action.title}
                {action.iconRight}
              </Button>
            ) : (
              <Button
                variant={action.variant ? action.variant : "default"}
                asChild
                disabled={action.disabled}
                key={action.id}
              >
                <Link href={action.href ?? ""}>
                  {action.iconLeft}
                  {action.title}
                  {action.iconRight}
                </Link>
              </Button>
            )}
          </>
        ))}

      {props.menu && props.menu.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Más <MoreVerticalIcon className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {props.menu.map((action) => (
                <DropdownMenuItem className="capitalize">
                  {action.href ? (
                    <Link href={action.href}>{action.title}</Link>
                  ) : (
                    action.title
                  )}
                </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

interface EneFilterProps<TData> {
  filters: EneFilterDef[];
  table: TableType<TData>;
}

function TextFilterDebounced<TData>({
  filter,
  table,
  params,
  isFiltered,
}: {
  filter: EneFilterDef;
  table: any;
  params: URLSearchParams;
  isFiltered: boolean;
}) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [inputValue, setInputValue] = useState<string | undefined>(undefined);
  const [debouncedValue, setDebouncedValue] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    if (inputValue == undefined) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 500);
  }, [inputValue]);

  useEffect(() => {
    if (debouncedValue != undefined && inputValue != undefined)
      table.getColumn(filter.id)?.setFilterValue(debouncedValue);
  }, [debouncedValue]);

  useEffect(() => {
    if (!isFiltered && inputValue != "" && inputValue != undefined)
      setInputValue("");
  }, [isFiltered]);

  useEffect(() => {
    const defaultValue =
      params.get(filter.id) ??
      (table.getColumn(filter.id)?.getFilterValue() as string) ??
      "";
    if (defaultValue != inputValue && inputValue != undefined) {
      setDebouncedValue(defaultValue);
      setInputValue(defaultValue);
    }
  }, []);

  return (
    <Input
      key={filter.id}
      placeholder={filter.placeHolder}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      // defaultValue={params.get(filter.id) ?? (table.getColumn(filter.id)?.getFilterValue() as string) ?? ""}
      // onChange={(e) => {
      //     const value = e.target.value

      //     if (timeoutRef.current) {
      //         clearTimeout(timeoutRef.current)
      //     }

      //     timeoutRef.current = setTimeout(() => {
      //         table.getColumn(filter.id)?.setFilterValue(value)
      //     }, 500)
      // }}
      className="max-w-sm"
    />
  );
}

function EneFilters<TData>(props: EneFilterProps<TData>) {
  const params = useSearchParams();

  const isFiltered = props.table.getState().columnFilters.length > 0 || props.filters.some((filter) => params.get(filter.id));

  // useEffect(() => {
  //   props.filters.forEach((filter) => {
  //     if (filter.type === "date" && filter.defaultValue) {
  //       const column = props.table.getColumn(filter.id)
  //       // Solo establecer el valor por defecto si no hay un valor ya establecido
  //       if (column && column.getFilterValue() === undefined) {
  //         column.setFilterValue(filter.defaultValue)
  //       }
  //     }
  //   })
  // }, [props.filters, props.table])

  useEffect(() => {
    props.filters.forEach((filter) => {
      if (
        (filter.type === "date" || filter.type === "select") &&
        filter.defaultValue
      ) {
        const column = props.table.getColumn(filter.id);
        // Solo establecer el valor por defecto si no hay un valor ya establecido
        if (column && column.getFilterValue() === undefined) {
          column.setFilterValue(filter.defaultValue);
        }
      }
    });
  }, [props.filters, props.table]);

  const Filters = {
    // "text": (filter: EneFilterDef) => <Input
    //     key={filter.id}
    //     placeholder={filter.placeHolder}
    //     // value={params.get(filter.id) ?? (props.table.getColumn(filter.id)?.getFilterValue() as string) ?? ""}
    //     value={(props.table.getColumn(filter.id)?.getFilterValue() as string) ?? ""}
    //     onChange={
    //         (event) => {
    //             event.preventDefault();
    //             props.table.getColumn(filter.id)?.setFilterValue(event.target.value);
    //         }
    //     }
    //     className="max-w-sm"
    // />,
    text: (filter: EneFilterDef) => (
      <TextFilterDebounced
        isFiltered={isFiltered}
        filter={filter}
        table={props.table}
        params={params}
      />
    ),
    select: (filter: EneFilterDef) => (
      <DataTableFacetedFilter
        key={filter.id}
        column={props.table.getColumn(filter.id)}
        title={filter.title}
        options={filter.options as any}
        single={filter.single}
        name={filter.id}
      />
    ),
    date: (filter: EneFilterDef) => (
      <div className="flex items-center">
        {filter.title && (
          <span className="text-sm font-medium whitespace-nowrap mr-2">
            {filter.title}
          </span>
        )}
        <Input
          key={filter.id}
          type="date"
          value={
            params.get(filter.id) ??
            (props.table.getColumn(filter.id)?.getFilterValue() as string) ??
            ""
          }
          onChange={(event) => {
            event.preventDefault();
            props.table
              .getColumn(filter.id)
              ?.setFilterValue(event.target.value);
          }}
          className="max-w-sm h-8 border-dashed outline-none hover:bg-secondary hover:cursor-pointer"
        />
      </div>
    ),
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        {props.filters.map((filter, index) => (
          <div key={index}>{Filters[filter.type](filter)}</div>
        ))}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => props.table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset X
            
          </Button>
        )}
      </div>
      {/*<DataTableViewOptions table={table} />*/}
    </div>
  );
}

export function makeColumnDef<TData>(
  def: EneCellDef,
  onAction: ((actionId: string, itemId: number | string) => any) | undefined,
  onActionObject: ((actionId: string, object: any) => any) | undefined,
  dialogHelpers?: {
    showDialog: (...args: any[]) => void;
    renderDialog: () => JSX.Element;
  },
): ColumnDef<TData> {
  const id = def.id;
  const header = def.header;

  const cell = ({ row }: CellContext<TData, any>) => {
    const rowObject: any = row.original;

    if (def.type == "custom" && def.custom) {
      return def.custom(def, rowObject);
    }

    if (def.first?.type === "action" && def.first?.menu) {
      const hasSingleIconAction =
        def.first?.menu?.length === 1 && def.first.menu[0].icon;
      const singleActionItem = hasSingleIconAction ? def.first.menu[0] : null;

      return (
        <div className="flex justify-end">
          {hasSingleIconAction ? (
              <Button
                variant="ghost"
                className="h-8 w-8 p-0"
                onClick={() =>
                  onActionObject?.(singleActionItem!.id, rowObject) ??
                  onAction?.(singleActionItem!.id, rowObject.id)
                }
                disabled={(() => {
                  if (
                    !singleActionItem?.watch ||
                    !singleActionItem?.disabledOption
                  )
                    return false;

                  return singleActionItem.watch.some((key, index) => {
                    const disabledValues =
                      singleActionItem.disabledOption?.[index] ?? [];
                    return disabledValues.includes(rowObject[key]);
                  });
                })()}
              >
                {singleActionItem!.icon}
              </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {def.first?.menu?.map((item) => {
                  const isDisabled = (() => {
                    if (!item.watch || !item.disabledOption) return false;

                    return item.watch.some((key, index) => {
                      const disabledValues = item.disabledOption?.[index] ?? [];
                      return disabledValues.includes(rowObject[key]);
                    });
                  })();

                  const displayText = (() => {
                    if (
                      item.variableText &&
                      Array.isArray(item.variableText) &&
                      item.watch?.length
                    ) {
                      const key = item.watch[0];
                      const value = rowObject[key];

                      // Ejemplo: variableText = ["Activar", "Desactivar"]
                      // Supongamos que si value === "activo" mostramos la segunda opción ("Desactivar")
                      if (typeof value === "boolean") {
                        return value
                          ? item.variableText[1] // Desactivar
                          : item.variableText[0]; // Activar
                      }
                    }
                    return item.text;
                  })();

                  return (
                      <DropdownMenuItem
                        onClick={() =>
                          onActionObject?.(item.id, rowObject) ??
                          onAction?.(item.id, rowObject.id)
                        }
                        disabled={isDisabled}
                      >
                        {item.icon && <span className="mr-2">{item.icon}</span>}
                        {displayText}
                      </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      );
    }

    // only first badge
    if (def.first?.type === "badge" && !def.second) {
      let text = def.first.accessor ? resolvePath(rowObject, def.first.accessor) : "";
      if (def.first.transform) {
        text = def.first.transform(text);
      }
      let variant = def.variant ? def.variant[text] : "outline";
      let className = def.className ? def.className[text] : "";

      if (text === true) {
        text = "Activo";
      } else if (text === false) {
        text = "Inactivo";
      }

      if (text === "ACTIVE") {
        text = "Activo";
      } else if (text === false) {
        text = "Inactivo";
      }
      const style: React.CSSProperties | undefined = def.pickerClassName
        ? {
            backgroundColor: text + (text.length === 7 ? "70" : ""),
            borderColor: text,
            textShadow: "0 0 2px #fff",
            width: "4.5rem",
            textAlign: "center",
          }
        : undefined;
      return (
        <Badge
          variant={variant as any}
          className={cn(
            def.first?.hideCase?.includes(text)
              ? "hidden"
              : className || def.pickerClassName
              ? "text-black text-xs whitespace-nowrap"
              : "",
            "truncate"
          )}
          style={style}
        >
          {text}
        </Badge>
      );
    }

    // icon
    if (def.first?.type === "icon" && def.first.list) {
      const resolvePath = (obj: any, path: string): any => {
        return path.split(".").reduce((acc, key) => acc && acc[key], obj);
      };

      if (!def.first.accessor || !resolvePath(rowObject, def.first.accessor)) {
        return null;
      }

      const iconComponents: Record<string, LucideIcon> = Object.fromEntries(
        Object.entries(icons).filter(
          ([, value]) => {
            return typeof value === "object" && "$$typeof" in value;
          } // para filtrar de entre todo lo de lucide, solo íconos
        )
      ) as Record<string, LucideIcon>;

      const iconKey: string = resolvePath(rowObject, def.first.accessor);
      let textFirstAccessor =
        def.first.accessor && def.right
          ? resolveLabel(rowObject, def.first.accessor)
          : "";
      let textAccessor = def.second?.accessor
        ? resolveLabel(rowObject, def.second.accessor)
        : "";
      const iconName = def.first.list?.[iconKey];

      if (def.right && def.right.transform)
        textFirstAccessor = def.right.transform(textFirstAccessor);
      if (def.second && def.second.transform)
        textAccessor = def.second.transform(textAccessor);

      if (!iconName || !(iconName in iconComponents)) {
        console.warn(`Ícono no encontrado para clave: ${iconKey}`);
        return <></>;
      }

      const IconComponent: LucideIcon = iconComponents[iconName];

      return (
        <div className="">
          <div className="flex gap-2">
            <IconComponent size={20} />
            <div>
              {textFirstAccessor && <div className="">{textFirstAccessor}</div>}
            </div>
          </div>
          {textAccessor && (
            <div className="text-muted-foreground md:inline">
              {textAccessor}
            </div>
          )}
        </div>
      );
    }

    // only first progress
    if (def?.first?.type === "progress" && !def.second) {
      const charge = Number(
        def.first.accessor ? rowObject[def.first.accessor] : ""
      );
      return <Progress className="w-3/4 bg-danger" value={charge} />;
    }

    const regexp: RegExp = /:[a-zA-Z.]+/g;

    // href definition
    let href = def.href;
    if (href) {
      const matches = href.match(regexp);
      if (matches) {
        const paths = matches?.map((x) => x.replace(":", ""));
        for (let path of paths)
          href = href.replace(
            ":" + path,
            resolvePath(rowObject, path) as string
          );
      }
    }

    if (def.type == "array") {
      if (!def.array)
        throw new Error(
          "Column '" + def.id + "' of type array has no array object defined."
        );

      const array: any[] = resolvePath(rowObject, def.array.accessor);
      const secondArray: any[] = resolvePath(
        rowObject,
        def.array.secondAccumulate ?? ""
      );

      if (!array || array.length == 0)
        return (
          <div className="font-semibold">
            {def.array.emptyText ? def.array.emptyText : "-"}
          </div>
        );

      let title: string = "";
      let subTitle: string = "";
      if (def.array.cellTitle)
        title = resolveLabel(rowObject, def.array.cellTitle);

      if (def.array.accumulate) {
        if (def.array.type == "string") {
          title = array.join(", ");
        }

        if (def.array.type === "object") {
          if (def.array.secondAccumulate) {
            subTitle = secondArray
              .map((x) => {
                const value = resolveLabel(x, def.array!.auxAccessors!.first);

                return def.array?.accessors?.transform
                  ? def.array.accessors.transform(value)
                  : value;
              })
              .join(", ");
          }

          title = array
            .map((x) => {
              const value = resolveLabel(x, def.array!.accumulate!);
              if (def.array?.auxAccessors) {
                return def.array?.auxAccessors?.transform
                  ? def.array.auxAccessors.transform(value)
                  : value;
              } else if (def.array?.accumulate) {
                const value = resolveLabel(x, def.array!.accumulate);

                return def.array?.transform
                  ? def.array.transform(value)
                  : value;
              }
            })
            .join(", ");
        }
      }
      if (title == "") title = "Hover";
      else if (title.length > 45) title = title.slice(0, 40) + "...";
      if (subTitle.length > 45) title = title.slice(0, 40) + "...";

      const accessorsValue = (obj: any, label: string) => {
        const value = resolveLabel(obj, label);
        return value;
      };

      return (
        <HoverCard openDelay={50}>
          <div>
            <HoverCardTrigger className="flex flex-row gap-3 items-center font-semibold">
              <div className="hover:underline hover:cursor-default">
                {href ? <Link href={href}>{title}</Link> : title}
              </div>
              <Badge variant={"outline"} className="text-xs">
                {array.length}
              </Badge>
            </HoverCardTrigger>
            {subTitle.length > 0 && (
              <p className="text-[0.8rem] text-muted-foreground font-semibold">
                {subTitle}
              </p>
            )}
          </div>
          <HoverCardContent className="" side="right">
            <ScrollArea className="grid grid-cols-1 w-full max-h-96 gap-3 overflow-y-scroll">
              {def.array.href
                ? array.map((obj, index) => (
                    <Link href={resolveUrl(obj, def.array!.href!)} key={index}>
                      <div
                        className={
                          "grid grid-cols-1 w-full" +
                          (index != 0 ? " mt-3" : "")
                        }
                      >
                        <div className="font-semibold text-xs">
                          {def.array!.type == "object" && def.array!.accessors
                            ? resolveLabel(obj, def.array!.accessors.first)
                            : obj}
                        </div>
                        {def.array!.type == "object" &&
                          def.array!.accessors &&
                          def.array!.accessors.second && (
                            <div className="text-xs">
                              {resolveLabel(obj, def.array!.accessors.second)}
                            </div>
                          )}
                      </div>
                    </Link>
                  ))
                : array.map((obj, index) => (
                    <div
                      className={
                        "grid grid-cols-1 w-full" + (index != 0 ? " mt-3" : "")
                      }
                      key={index}
                    >
                      <div className="font-semibold text-xs">
                        {def.array!.type == "object" &&
                        def.array!.accessors &&
                        def.array?.accessors?.transform
                          ? def.array.accessors.transform(
                              accessorsValue(obj, def.array!.accessors.first)
                            )
                          : def.array!.type == "object" &&
                            def.array!.accessors &&
                            !def.array?.accessors?.transform
                          ? resolveLabel(obj, def.array!.accessors.first)
                          : obj}
                      </div>
                      {def.array!.type == "object" &&
                        def.array!.accessors &&
                        def.array!.accessors.second && (
                          <div className="text-xs">
                            {resolveLabel(obj, def.array!.accessors.second)}
                          </div>
                        )}
                    </div>
                  ))}
            </ScrollArea>
          </HoverCardContent>
        </HoverCard>
      );
    }

    if (def.type == "tags") {
      if (!def.array)
        throw new Error(
          "Column '" + def.id + "' of type array has no array object defined."
        );
      const array: any[] = resolvePath(rowObject, def.array.accessor);

      if (!array || array.length == 0) return <div>-</div>;

      let title: string[] = [];

      if (def.array.accumulate) {
        array.forEach((x) =>
          title.push(resolveLabel(x, def.array?.accumulate!))
        );
      }

      let displayTitles: string[] = [];
      let tags: any[] = [];
      let totalLength = 0;

      for (let i = 0; i < array.length; i++) {
        const nextTitle = title[i];

        const nextLength = totalLength + nextTitle.length;
        if (nextLength > 34 || tags.length > 2) break;
        displayTitles.push(nextTitle);
        tags.push(array[i]);
        totalLength = nextLength;
      }

      let titleStr = "";

      if (displayTitles.length < title.length) {
        titleStr = "...";
      }

      return (
        <HoverCard openDelay={50}>
          <HoverCardTrigger className="flex flex-row gap-3 items-center font-semibold">
            <div className="hover:underline hover:cursor-default flex gap-1 items-center">
              {href ? (
                <Link href={href}>
                  {tags.map((item, index) => (
                    <Badge
                      className="text-black text-xs"
                      style={{
                        backgroundColor: `${item.color}${
                          item.color.length === 7 ? "70" : ""
                        }`,
                        borderColor: item.color,
                        textShadow: "0 0 2px #fff",
                      }}
                      key={index}
                    >
                      <div>{item.name}</div>
                    </Badge>
                  ))}
                </Link>
              ) : (
                <div className="flex gap-1">
                  {tags.map((item, index) => (
                    <Badge
                      className="text-black text-xs"
                      style={{
                        backgroundColor: `${item.color}${
                          item.color.length === 7 ? "70" : ""
                        }`,
                        borderColor: item.color,
                        textShadow: "0 0 2px #fff",
                      }}
                      key={index}
                    >
                      <div>{item.name}</div>
                    </Badge>
                  ))}
                </div>
              )}
              {titleStr}
            </div>
            <Badge className="text-xs">{array.length}</Badge>
          </HoverCardTrigger>
          <HoverCardContent className="" side="right">
            <ScrollArea className="grid grid-cols-1 w-full max-h-96 gap-3 overflow-y-scroll">
              {def.array.href
                ? array.map((obj, index) => (
                    <Link href={resolveUrl(obj, def.array!.href!)} key={index}>
                      <div
                        className={
                          "grid grid-cols-1 w-full gap-1" +
                          (index != 0 ? " mt-3" : "")
                        }
                      >
                        <Badge
                          className="text-black text-xs"
                          style={{
                            backgroundColor: `${obj.color}${
                              obj.color.length === 7 ? "70" : ""
                            }`,
                            borderColor: obj.color,
                            textShadow: "0 0 2px #fff",
                          }}
                          key={index}
                        >
                          {def.array!.type == "object" && def.array!.accessors
                            ? resolveLabel(obj, def.array!.accessors.first)
                            : obj}
                        </Badge>
                        {def.array!.type == "object" &&
                          def.array!.accessors &&
                          def.array!.accessors.second && (
                            <div className="text-xs ml-2">
                              {resolveLabel(obj, def.array!.accessors.second)}
                            </div>
                          )}
                      </div>
                    </Link>
                  ))
                : array.map((obj, index) => (
                    <div
                      className={
                        "grid grid-cols-1 w-full gap-1" +
                        (index != 0 ? " mt-3" : "")
                      }
                      key={index}
                    >
                      <Badge
                        className="text-black text-xs w-fit"
                        style={{
                          backgroundColor: `${obj.color}${
                            obj.color.length === 7 ? "70" : ""
                          }`,
                          borderColor: obj.color,
                          textShadow: "0 0 2px #fff",
                        }}
                        key={index}
                      >
                        {def.array!.type == "object" && def.array!.accessors
                          ? resolveLabel(obj, def.array!.accessors.first)
                          : obj}
                      </Badge>
                      {def.array!.type == "object" &&
                        def.array!.accessors &&
                        def.array!.accessors.second && (
                          <div className="text-xs ml-2">
                            {resolveLabel(obj, def.array!.accessors.second)}
                          </div>
                        )}
                    </div>
                  ))}
            </ScrollArea>
          </HoverCardContent>
        </HoverCard>
      );
    }

    if (!def.first) return <></>;

    let first, second, right;
    first = def.first.accessor
      ? resolveLabel(rowObject, def.first.accessor)
      : "";
    second = def.second
      ? def.second &&
        (def.second.accessor
          ? resolveLabel(rowObject, def.second.accessor)
          : "")
      : "";
    right = def.right
      ? def.right &&
        (def.right.accessor ? resolveLabel(rowObject, def.right.accessor) : "")
      : "";

    if (def.first.transform) first = def.first.transform(first);
    if (def.second && def.second.transform)
      second = def.second.transform(second);
    if (def.right && def.right.transform) right = def.right.transform(right);

    // ------------------------------------------------------------- with accessor: by value of object[accessor]
    // if (def.first?.type === "options" && def.first.list && def.first.accessor) {

    //     const key = resolvePath(rowObject, def.first.accessor)

    //     if (!key) return <></>;

    //     return (
    //         <div className="p-2">
    //             {def.first.transform ?
    //                 <div className="font-medium text-wrap">{def.first.transform(resolveLabel(rowObject, def.first.list?.[key]))}</div> :
    //                 <div className="font-medium text-wrap">{resolveLabel(rowObject, def.first.list?.[key])}</div>
    //             }
    //             {def.second &&
    //                 <div className="hidden text-sm text-muted-foreground md:inline">
    //                     {second}
    //                 </div>
    //             }
    //         </div>
    //     )
    // }
    // --------------------------------------------------------------

    // ------------------------------------------------------------- by value of object[accessor], except when it has a tag, then it shows the tag.
    if (
      def.first?.type === "options" &&
      def.first.list &&
      def.first.accessor &&
      def.first.listTag
    ) {
      const tag = resolvePath(rowObject, "tag");

      const key = resolvePath(rowObject, def.first.accessor);

      const mode = resolvePath(rowObject, "mode");
      // const key = keys.find((item) => {
      //     if (resolvePath(rowObject, item)) return resolvePath(rowObject, item)
      // })

      if (!key) return <></>;

      const category =
        def.first.listTag[resolvePath(rowObject, def.first.accessor)];

      const handleShowDialogTag = () => {
        dialogHelpers?.showDialog({
          props: { tag: rowObject.tag, row: rowObject, category: category },
          onSuccess(result: any) {},
          onCancel() {},
        });
      };

      if (tag) {
        return (
          <div className="grid p-1 pl-2">
            <div className="flex gap-2 items-center">
              {mode && (
                <Badge className="p-1" variant={"outline"}>
                  {mode == "include" ? (
                    <div className="flex gap-2 items-center pr-1">
                      <Plus size={12} />
                      <div>Incluye</div>
                    </div>
                  ) : (
                    <div className="flex gap-2 items-center pr-1">
                      <Minus size={12} />
                      <div>Excluye</div>
                    </div>
                  )}
                </Badge>
              )}
              <Badge
                className="text-black text-sm cursor-pointer w-fit"
                style={{
                  backgroundColor: `${rowObject.tag.color}${
                    rowObject.tag.color.length === 7 ? "70" : ""
                  }`,
                  borderColor: rowObject.tag.color,
                  textShadow: "0 0 2px #fff",
                }}
                onClick={handleShowDialogTag}
              >
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>{rowObject.tag.name}</TooltipTrigger>
                    <TooltipContent className="bg-secondary mb-1 text-black font-medium border">
                      <p className="text-sm underline">
                        {rowObject.tag.description}
                      </p>
                      <p>*Click para ver los correspondientes a la etiqueta</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </Badge>
            </div>
            {def.second && (
              <div className="hidden text-sm text-muted-foreground md:inline">
                {second}
              </div>
            )}
          </div>
        );
      } else
        return (
          <div className="flex  items-center">
            <div className="p-2 py-1">
              {def.first.transform ? (
                <div className="flex gap-2 items-center">
                  {mode && (
                    <Badge className="p-1" variant={"outline"}>
                      {mode == "include" ? (
                        <div className="flex gap-2 items-center pr-1">
                          <Plus size={12} />
                          <div>Incluye</div>
                        </div>
                      ) : (
                        <div className="flex gap-2 items-center pr-1">
                          <Minus size={12} />
                          <div>Excluye</div>
                        </div>
                      )}
                    </Badge>
                  )}
                  <div className="font-medium text-wrap">
                    {def.first.transform(
                      resolveLabel(rowObject, def.first.list?.[key])
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex gap-2 items-center justify-between">
                  {mode && (
                    <Badge className="p-1" variant={"outline"}>
                      {mode == "include" ? (
                        <div className="flex gap-2 items-center pr-1">
                          <Plus size={12} />
                          <div>Incluye</div>
                        </div>
                      ) : (
                        <div className="flex gap-2 items-center pr-1">
                          <Minus size={12} />
                          <div>Excluye</div>
                        </div>
                      )}
                    </Badge>
                  )}
                  <div className="font-medium text-wrap">
                    {resolveLabel(rowObject, def.first.list?.[key])}
                  </div>
                  {/* {mode && <Badge variant={"outline"} className="p-1">{mode == "include" ? "Incluye" : "Excluye"}</Badge>} */}
                </div>
              )}
              {def.second && (
                <div className="hidden text-sm text-muted-foreground md:inline">
                  {second}
                </div>
              )}
            </div>
          </div>
        );
    }
    // --------------------------------------------------------------

    // only first text
    if (def.first?.type === "text" && !def.second && !def.right) {
      return (
        <div className="font-medium text-wrap">
          {href ? (
            <Link href={href}>
              {def.first.hover ? (
                <HoverCard openDelay={50}>
                  <HoverCardTrigger className="hover:underline hover:cursor-default">
                    {first}
                  </HoverCardTrigger>
                  <HoverCardContent>
                    {resolveLabel(rowObject, def.first.hover)}
                  </HoverCardContent>
                </HoverCard>
              ) : (
                first
              )}
            </Link>
          ) : def.onAction && (onAction || onActionObject) ? (
            <div
              className="p-2 hover:cursor-pointer w-min flex"
              onClick={(event) => {
                event.preventDefault();
                onAction?.(def.onAction!, rowObject.id);
                onActionObject?.(def.onAction!, rowObject);
              }}
            >
              {def.first.hover ? (
                <HoverCard openDelay={50}>
                  <HoverCardTrigger className="hover:underline hover:cursor-default">
                    {first}
                  </HoverCardTrigger>
                  <HoverCardContent>
                    {resolveLabel(rowObject, def.first.hover)}
                  </HoverCardContent>
                </HoverCard>
              ) : (
                first
              )}
            </div>
          ) : (
            first
          )}
        </div>
      );
    }

    if (
      def.first?.type === "text" &&
      def.second?.type === "text" &&
      !def.right
    ) {
      return href ? (
        <Link href={href} className="">
          <div className="font-medium">
            {def.first.hover ? (
              <HoverCard openDelay={50}>
                <HoverCardTrigger className="hover:underline hover:cursor-default">
                  {first}
                </HoverCardTrigger>
                <HoverCardContent>
                  {resolveLabel(rowObject, def.first.hover)}
                </HoverCardContent>
              </HoverCard>
            ) : (
              first
            )}
          </div>
          {def.second && (
            <div
              className={
                second
                  ? "hidden text-sm text-muted-foreground md:inline"
                  : "hidden text-sm text-muted-foreground md:inline p-2"
              }
            >
              {second}
            </div>
          )}
        </Link>
      ) : def.onAction && (onAction || onActionObject) ? (
        <div
          className="p-2 hover:cursor-pointer grid grid-cols-1"
          onClick={(event) => {
            event.preventDefault();
            onAction?.(def.onAction!, rowObject.id);
            onActionObject?.(def.onAction!, rowObject.id);
          }}
        >
          <div className="font-medium">
            {def.first.hover ? (
              <HoverCard openDelay={50}>
                <HoverCardTrigger className="hover:underline hover:cursor-default">
                  {first}
                </HoverCardTrigger>
                <HoverCardContent>
                  {resolveLabel(rowObject, def.first.hover)}
                </HoverCardContent>
              </HoverCard>
            ) : (
              first
            )}
          </div>
          {def.second && (
            <div
              className={
                second
                  ? "hidden text-sm text-muted-foreground md:inline"
                  : "hidden text-sm text-muted-foreground md:inline p-2"
              }
            >
              {second}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="font-medium">
            {def.first.hover ? (
              <HoverCard openDelay={50}>
                <HoverCardTrigger className="hover:underline hover:cursor-default">
                  {first}
                </HoverCardTrigger>
                <HoverCardContent>
                  {resolveLabel(rowObject, def.first.hover)}
                </HoverCardContent>
              </HoverCard>
            ) : (
              first
            )}
          </div>
          {def.second && (
            <div
              className={
                second
                  ? "hidden text-sm text-muted-foreground md:inline"
                  : "hidden text-sm text-muted-foreground md:inline p-2"
              }
            >
              {second}
            </div>
          )}
        </>
      );
    }

    // first + right
    if (
      def.first?.type === "text" &&
      def.right?.type === "text" &&
      !def.second
    ) {
      return (
        <div className="flex items-center w-full gap-6">
          <div className="font-medium ">
            {href ? (
              <Link href={href}>
                {def.first.hover ? (
                  <HoverCard openDelay={50}>
                    <HoverCardTrigger className="hover:underline hover:cursor-default">
                      {first}
                    </HoverCardTrigger>
                    <HoverCardContent>
                      {resolveLabel(rowObject, def.first.hover)}
                    </HoverCardContent>
                  </HoverCard>
                ) : (
                  first
                )}
              </Link>
            ) : def.onAction && (onAction || onActionObject) ? (
              <div
                className="hover:cursor-pointer"
                onClick={(event) => {
                  event.preventDefault();
                  onAction?.(def.onAction!, rowObject.id);
                  onActionObject?.(def.onAction!, rowObject.id);
                }}
              >
                {def.first.hover ? (
                  <HoverCard openDelay={50}>
                    <HoverCardTrigger className="hover:underline hover:cursor-default">
                      {first}
                    </HoverCardTrigger>
                    <HoverCardContent>
                      {resolveLabel(rowObject, def.first.hover)}
                    </HoverCardContent>
                  </HoverCard>
                ) : (
                  first
                )}
              </div>
            ) : (
              <>
                {def.first.hover ? (
                  <HoverCard openDelay={50}>
                    <HoverCardTrigger className="hover:underline hover:cursor-default">
                      {first}
                    </HoverCardTrigger>
                    <HoverCardContent>
                      {resolveLabel(rowObject, def.first.hover)}
                    </HoverCardContent>
                  </HoverCard>
                ) : (
                  first
                )}
              </>
            )}
          </div>
          <div className="text-sm text-muted-foreground ">{right}</div>
        </div>
      );
    }

    return <></>;
  };

  return {
    id,
    header,
    cell,
    meta: def,
  };
}

export function EneTable<TData, TValue>({
  actions,
  menu,
  filters,
  columns,
  contextActions,
  topContextActions,
  contextFunction,
  objectContextFunction,
  onSelect,
  data,
  pageInfo,
  onAction,
  onActionObject,
  onRowSelected,
  className,
  focused = true,
  noResults,
  getRowColor,
  getTextColor,
  onRowChecked,
  hidePageSizeSelector,
  idsState,
  disableClearSelection = false
}: DataTableProps<TData, TValue>) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [rowSelection, setRowSelection] = useState({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [localIds, setLocalIds] = useState<Set<number>>(new Set<number>());
  const selectedRows = idsState?.ids ?? localIds;
  const setSelectedRows = idsState?.setIds ?? setLocalIds;
  const [selectedRowObjects, setSelectedRowObjects] = useState<any[]>([]);

  let NoResultMessage = "No hay resultados.";
  if (noResults) NoResultMessage = noResults;

  const handleRowSelection = (row: any) => {
    if (onRowSelected) onRowSelected(row);
  };

  const { showDialog: showDialog, renderDialog: renderDialog } = useDialogList({
    title: "",
    component: TagsTable,
    height: 800,
    width: 1000,
  });

  const colsdefs: ColumnDef<any>[] = columns.map((column) =>
    makeColumnDef(
      column,
      onAction,
      onActionObject,
      {
        showDialog: (dialogProps: any) => showDialog(dialogProps),
        renderDialog,
      },
    )
  );

  const [pagination, setPagination] = useState({
    pageIndex: pageInfo?.pageNumber ?? 0,
    pageSize: pageInfo?.size ?? 10,
  });

  // contadores para evitar doble carga por los eventos que lanza reactable
  const [paginationCount, setPaginationCount] = useState(0);
  const [filterCount, setFilterCount] = useState(0);

  const table = useReactTable({
    data: data,
    columns: colsdefs,
    enableRowSelection: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    manualFiltering: true,
    manualPagination: true,
    rowCount: pageInfo?.totalSize,
    onPaginationChange: pageInfo ? setPagination : undefined,
    //pageCount: dataQuery.data?.pageCount, //alternatively directly pass in pageCount instead of rowCount
    //onStateChange: handleChange,
    state: {
      columnFilters,
      pagination: pageInfo ? pagination : undefined,
    },
  });

  const updateUrl = useCallback(() => {
    if (!pageInfo) return;

    const params = new URLSearchParams(searchParams);
    const tableState = table.getState();
    const currentFilters = tableState.columnFilters;
    const currentFilterIds = currentFilters.map((f) => f.id);
    const previousFilterIds = Array.from(searchParams.keys()).filter((key) =>
      filters.some((f) => f.id === key)
    );

    // Remove filters no longer active
    filters.forEach((filter) => {
      if (!currentFilterIds.includes(filter.id)) {
        params.delete(filter.id);
      }
    });

    // Set filters in URL
    currentFilters.forEach((item) => {
      const key = item.id;
      const value = item.value;

      if (Array.isArray(value)) {
        params.set(key, value.toString());
      } else if (value) {
        params.set(key, String(value));
      }
    });

    // Get current pagination
    const currentPage = tableState.pagination.pageIndex;
    const currentSize = tableState.pagination.pageSize;

    // Get pagination from URL
    const urlPage = Number(params.get("page")) || 0;
    const urlSize = Number(params.get("size")) || 10;

    // Set new pagination values
    params.set("page", currentPage.toString());
    params.set("size", currentSize.toString());

    // Detect removed filters
    const removedFilters = previousFilterIds.some(
      (id) => !currentFilterIds.includes(id)
    );

    // Detect changed filters
    const filtersChanged = currentFilters.some((item) => {
      const urlValue = searchParams.get(item.id);
      if (Array.isArray(item.value)) {
        return urlValue !== item.value.toString();
      }
      return urlValue !== String(item.value);
    });

    // Detect page size change
    const pageSizeChanged = currentSize !== urlSize;

    // 🧼 Clear selection if filters removed/changed, or page size changed
    if (filtersChanged || removedFilters || pageSizeChanged) {
      setSelectedRows(new Set());
      setSelectedRowObjects([]);
    }

    // Update the URL
    replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }, [table, pageInfo, filters, pathname, searchParams, replace]);

  //useEffect(() => {
  //    if (pageInfo) {
  //        console.log("column filter set pageindex to 0!!!!!!!!!!!");
  //        table.getState().pagination.pageIndex = 0;
  //    }
  //}, [columnFilters]);

  useEffect(() => {
    if (filterCount > 0) {
      table.getState().pagination.pageIndex = 0;
      updateUrl();
    }
    setFilterCount(filterCount + 1);
  }, [columnFilters]);

  useEffect(() => {
    if (paginationCount > 0) {
      updateUrl();
    }
    setPaginationCount(paginationCount + 1);
  }, [pagination]);

  const router = useRouter();
  let defaultHref: string | undefined = "";
  {
    let cols = columns.filter((x) => x.onEnter);
    if (cols.length > 1) throw new Error("More than one onEnter column.");
    if (cols.length) defaultHref = cols[0].href;
  }

  const [focusedRowIndex, setFocusedRowIndex] = useState<number | null>(null);
  const focusedRowRef = useRef<HTMLTableRowElement | null>(null);
  const [isKeyboardNavigation, setIsKeyboardNavigation] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollToTop = () => {
    if (scrollRef.current) {
      // Set a timeout to delay the scroll by 500ms (half a second)
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }, 50); // 500 milliseconds delay
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!focused) return;
    setIsKeyboardNavigation(true);
    if (event.key === "ArrowDown" || event.key === "Tab") {
      event.preventDefault();
      setFocusedRowIndex((prev) => {
        if (prev === null) return 0;
        if (prev === table.getRowModel().rows.length - 1) {
          if (pageInfo) {
            if (
              pagination.pageIndex <
              Math.ceil(pageInfo?.totalSize / pagination.pageSize) - 1
            ) {
              setPagination((prev) => ({
                ...prev,
                pageIndex: Math.min(
                  prev.pageIndex + 1,
                  Math.ceil(pageInfo.totalSize / prev.pageSize) - 1
                ),
              }));
              return 0;
            }
          }
        }
        return Math.min(prev + 1, table.getRowModel().rows.length - 1);
      });
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setFocusedRowIndex((prev) => {
        if (prev === null) return 0;
        if (prev === 1) {
          scrollToTop();
        }
        if (prev === 0) {
          if (pageInfo) {
            if (pagination.pageIndex > 0) {
              setPagination((prev) => ({
                ...prev,
                pageIndex: Math.max(prev.pageIndex - 1, 0),
              }));
              return pagination.pageSize - 1;
            }
          }
        }
        return Math.max(prev - 1, 0);
      });
    } else if (event.key === "Enter" && focusedRowIndex !== null) {
      const selectedRow = table.getRowModel().rows[focusedRowIndex];
      if (selectedRow) {
        if (defaultHref) {
          let href = defaultHref.replaceAll(":id", selectedRow.original.id);
          router.push(href);
        } else handleRowSelection(selectedRow.original);
      }
    } else if (pageInfo && event.key === "PageDown") {
      // Av Pág
      // Cambia a la siguiente página si no es la última
      setPagination((prev) => ({
        ...prev,
        pageIndex: Math.min(
          prev.pageIndex + 1,
          Math.ceil(pageInfo?.totalSize / prev.pageSize) - 1
        ),
      }));
    } else if (pageInfo && event.key === "PageUp") {
      // Re Pág
      // Cambia a la página anterior si no es la primera
      setPagination((prev) => ({
        ...prev,
        pageIndex: Math.max(prev.pageIndex - 1, 0),
      }));
    }
  };

  const handleMouseMove = () => {
    setIsKeyboardNavigation(false); // Rehabilitar la navegación por mouse
  };

  const handleMouseEnter = (index: number) => {
    if (!isKeyboardNavigation) {
      setFocusedRowIndex(index); // Solo actualizar si no está en modo de navegación por teclado
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [focusedRowIndex, focused]);

  useEffect(() => {
    if (focusedRowRef.current) {
      focusedRowRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [focusedRowIndex]);

  const rowColor = getRowColor
    ? getRowColor(table.getRowModel().rows[0]?.original)
    : undefined;
  const textColor = getTextColor
    ? getTextColor(table.getRowModel().rows[0]?.original)
    : undefined;

  const addToArray = (array: any[], object: any): any[] => {
    return array.filter((x: any) => x.id == object.id).length
      ? array
      : (() => {
          array.push(object);
          return array;
        })();
  };

  const removeFromArray = (array: any[], object: any): any[] => {
    return array.filter((x: any) => x.id != object.id);
  };

  return (
    <div
      className={
        "flex flex-col p-1 pb-2 max-h-full gap-1 overflow-hidden " +
        (className ?? "")
      }
    >
      <div className="flex w-full gap-3 justify-between">
        <EneFilters table={table} filters={filters} />
        <div className="flex gap-3">
          {
            selectedRows.size > 0 || disableClearSelection && <Button
              variant={"link"}
              onClick={(event) => {
                event.preventDefault();
                setSelectedRows(new Set());
                setSelectedRowObjects([]);
              }}
            >
              Limp. Selección
            </Button>
          }
          {topContextActions && ( //amir
            <div className="flex flex-row gap-3 ">
              {topContextActions.map((x, index) => (
                  <Button
                    variant={x.variant ?? "link"}
                    onClick={(event) => {
                      event.preventDefault();
                      if (contextFunction && selectedRows.size > 0) {
                        const res = contextFunction(
                          x.id,
                          Array.from(selectedRows)
                        );
                        if (res) setSelectedRows(new Set<number>());
                      }
                      if (objectContextFunction && selectedRows.size > 0) {
                        const res = objectContextFunction(
                          x.id,
                          Array.from(selectedRows),
                          Array.from(selectedRowObjects)
                        );
                        if (res) setSelectedRowObjects([]);
                      }
                    }}
                    disabled={x.disabled || selectedRows.size == 0}
                    className="py-1 px-2 flex gap-1 "
                  >
                    {x.iconLeft}
                    {x.title}
                    {x.iconRight}
                  </Button>
              ))}
            </div>
          )}
          <Actions actions={actions} menu={menu}></Actions>
        </div>
      </div>

      <div className="flex flex-row gap-3 w-full">
        {contextActions &&
          contextActions.map((x, index) => (
            <Button
              key={x.title + index}
              variant={"link"}
              onClick={(event) => {
                event.preventDefault();
                if (contextFunction && selectedRows.size > 0) {
                  const res = contextFunction(x.id, Array.from(selectedRows));
                  if (res) {
                    setSelectedRows(new Set<number>());
                    setSelectedRowObjects([]);
                  }
                }
                if (objectContextFunction && selectedRows.size > 0) {
                  const res = objectContextFunction(
                    x.id,
                    Array.from(selectedRows),
                    Array.from(selectedRowObjects)
                  );
                  if (res) {
                    setSelectedRows(new Set<number>());
                    setSelectedRowObjects([]);
                  }
                }
              }}
              disabled={x.disabled || selectedRows.size == 0}
              className="py-1 px-2"
            >
              {x.iconLeft}
              {x.title}
              {x.iconRight}
            </Button>
          ))}
      </div>

      {/* <ScrollArea ref={scrollRef} className="flex flex-col h-full gap-3 rounded-md border relative"> */}
      <div
        ref={scrollRef}
        className="h-full w-full overflow-y-scroll border border-primary/20"
      >
        {/* <TableHeader className="sticky top-0 bg-secondary z-50"> */}
        <Table>
          <TableHeader className="bg-secondary">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow className="bg-primary text-secondary uppercase" key={headerGroup.id}>
                {contextActions || topContextActions ? (
                  <TableHead className="p-4 text-xs font-black uppercase tracking-widest text-secondary ">
                    <div className="flex justify-center">
                      <Checkbox
                        checked={table
                          .getRowModel()
                          .rows.some((row) =>
                            selectedRows.has(Number(row.original.id))
                          )}
                        onClick={(event) => {
                          event.preventDefault();
                          const rows = table.getRowModel().rows;
                          const objects = rows.map((x) => x.original);
                          const ids = objects.map((x) => Number(x.id));

                          const anySelected = ids.some((id) =>
                            selectedRows.has(id)
                          );

                          if (!anySelected) {
                            const newSelectedIds = new Set<number>(
                              selectedRows
                            );
                            const newSelectedObjects = [...selectedRowObjects];
                            ids.forEach((id) => newSelectedIds.add(id));
                            objects.forEach((obj) =>
                              addToArray(newSelectedObjects, obj)
                            );

                            setSelectedRows(newSelectedIds);
                            setSelectedRowObjects(newSelectedObjects);
                            if (onSelect) onSelect(Array.from(newSelectedIds));
                          } else {
                            const newSelectedIds = new Set<number>(
                              selectedRows
                            );
                            ids.forEach((id) => newSelectedIds.delete(id));

                            const newSelectedObjects =
                              selectedRowObjects.filter(
                                (obj) => !ids.includes(Number(obj.id))
                              );

                            setSelectedRows(newSelectedIds);
                            setSelectedRowObjects(newSelectedObjects);
                            if (onSelect) onSelect(Array.from(newSelectedIds));
                          }
                        }}
                      />
                    </div>
                  </TableHead>
                ) : (
                  <TableHead className="w-1"></TableHead>
                )}
                {headerGroup.headers.map((header) => {
                  const show =
                    (header.column.columnDef.meta as any)?.show ?? "always";
                  const classname =
                    show == "always"
                      ? ""
                      : show == "hidden"
                      ? cn(["hidden"])
                      : cn(["hidden", show + ":table-cell"]);

                  return (
                    <TableHead key={header.id} className={classname}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="bg-black/40">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row, index) => {
                const rowColor = getRowColor
                  ? getRowColor(row.original)
                  : undefined;
                const textColor = getTextColor
                  ? getTextColor(row.original)
                  : undefined;
                return (
                  <TableRow
                    ref={focusedRowIndex === index ? focusedRowRef : null}
                    className={cn(
                      focusedRowIndex === index ? "table-row-focused" : "",
                      rowColor && rowColor.startsWith("bg-") ? rowColor : "",
                      textColor && textColor.startsWith("text-")
                        ? textColor
                        : ""
                    )}
                    style={
                      rowColor && !rowColor.startsWith("bg-")
                        ? { backgroundColor: rowColor }
                        : undefined
                    }
                    onMouseOver={() => handleMouseEnter(index)}
                    onMouseMove={() => handleMouseMove()}
                    onMouseEnter={() => handleMouseEnter(index)}
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {contextActions || topContextActions ? (
                      <TableCell className="w-4 [&:has([role=checkbox])]:pr-2">
                        <div className="flex justify-center pl-0.5">
                          <Checkbox
                            checked={selectedRows.has(Number(row.original.id))}
                            onClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();

                              const id = Number(row.original.id);
                              const isSelected = selectedRows.has(id);
                              const newSelectedIds = new Set<number>(
                                selectedRows
                              );
                              let newSelectedObjects = [...selectedRowObjects];

                              if (!isSelected) {
                                newSelectedIds.add(id);
                                newSelectedObjects = addToArray(
                                  newSelectedObjects,
                                  row.original
                                );
                              } else {
                                newSelectedIds.delete(id);
                                newSelectedObjects = removeFromArray(
                                  newSelectedObjects,
                                  row.original
                                );
                              }

                              setSelectedRows(newSelectedIds);
                              setSelectedRowObjects(newSelectedObjects);

                              if (onRowChecked) onRowChecked(row.original);
                              if (onSelect)
                                onSelect(Array.from(newSelectedIds));
                            }}
                          />
                        </div>
                      </TableCell>
                    ) : (
                      <TableCell className="w-1"></TableCell>
                    )}
                    {row.getVisibleCells().map((cell) => {
                      const show =
                        (cell.column.columnDef.meta as any)?.show ?? "always";
                      const classname =
                        show == "always"
                          ? ""
                          : show == "hidden"
                          ? cn(["hidden"])
                          : cn(["hidden", show + ":table-cell"]);
                      return (
                        <TableCell
                          key={cell.id}
                          className={classname}
                          onClick={() => handleRowSelection(row.original)}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + Number(contextActions != undefined)}
                  className="h-24 text-center"
                >
                  {NoResultMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {pageInfo && (
        <div className="w-full">
          <DataTablePagination
            table={table}
            hidePageSizeSelector={hidePageSizeSelector}
          />
        </div>
      )}
      {renderDialog()}
    </div>
  );
}