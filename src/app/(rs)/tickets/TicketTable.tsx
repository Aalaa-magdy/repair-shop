"use client"

import type { TicketSearchResultsType } from "@/lib/queries/getTicketSearchResults"

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
    getPaginationRowModel
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"

import {
    CircleCheckIcon,
    CircleXIcon
} from "lucide-react"

import {useRouter} from "next/navigation"
import { Button } from "@/components/ui/button"


type Props= {
    data : TicketSearchResultsType,
}

type RowType = TicketSearchResultsType[0]

export default function TicketTable({data}:Props){   

     const router = useRouter()
     const columnHeaderArray : Array <keyof RowType>=[
        "ticketDate",
        "title",
        "tech",
        "firstName",
        "lastName",
        "email",
        "completed"
        
     ]

     const columnHelper = createColumnHelper<RowType>()

     const columns= columnHeaderArray.map((columnName)=>{
         return columnHelper.accessor((row)=>{
            const value = row[columnName]
            if(columnName === 'ticketDate' && value instanceof Date ){
                return value.toLocaleDateString('en-US',{
                    year : 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                })
            }
            if(columnName === 'completed'){
                return value ? "COMPLETED":"OPEN"
            }
            return value
         },{
            id:columnName,
            header: columnName[0].toUpperCase() + columnName.slice(1),
            cell: ({ getValue})=>{
                const value = getValue()
                if(columnName === "completed"){
                    return (
                        <div className="grid place-content-center">
                            {value === 'OPEN'?<CircleXIcon className="opacity-25"/>
                            :<CircleCheckIcon className="text-green-600"/> }
                        </div>
                    )
                }
                return value
            }
         })
     })
     
     const table = useReactTable({
        data,
        columns,
        initialState:{
            pagination:{
                pageSize : 10
            }
        },
        getCoreRowModel : getCoreRowModel(),
        getPaginationRowModel :getPaginationRowModel()
     })

     return (
        <div className="flex flex-col gap-4 mt-6">
        <div className='overflow-hidden border rounded-lg border-border'>
          <Table className='border'>
              <TableHeader>
                   {table.getHeaderGroups().map((headerGroup)=>(
                    <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header)=>{
                      return(
                        <TableHead key={header.id} className="bg-seconday ">

                             <div>
                                 {
                                    header.isPlaceholder?null : flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )
                                 }
                             </div>
                        </TableHead>
                      )})}
                     </TableRow>
                   ))}
              </TableHeader>
              <TableBody>
                  {
                    table.getRowModel().rows.map((row)=>(
                        <TableRow 
                          key={row.id}
                          className="cursor-pointer hover:bg-border/25 dark:hover:bg-ring/40"
                          onClick={()=>router.push(`/tickets/form?ticketId=${row.original.id}`)} > 
                            {row.getVisibleCells().map((cell)=>(
                                <TableCell key={cell.id} className='border'>
                                     {
                                        flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )
                                     }
                                </TableCell>
                            ))}
                        </TableRow>
                    ))
                  }
              </TableBody>
          </Table>
          </div>
          <div className="flex items-center justify-between">
              <div className="flex items-center basis-1/3">
                  <p className="font-bold whitespace-nowrap">
                     {`Page ${table.getState().pagination.pageIndex +1 } of ${table.getPageCount()}`}
                     &nbsp; &nbsp;
                     {`[${table.getFilteredSelectedRowModel().rows.length}
                      ${table.getFilteredRowModel().rows.length !== 1 ? "total results":"result" }]`}
                  </p>       
              </div>
              <div className="space-x-1">
                  <Button 
                     variant="outline"
                     onClick={()=> table.previousPage()}
                     disabled={!table.getCanPreviousPage()}>
                        Previous
                  </Button>

                  <Button 
                     variant="outline"
                     onClick={()=> table.nextPage()}
                     disabled={!table.getCanNextPage()}>
                        Next
                  </Button>
              </div>
          </div>
        </div>
     ) 
}