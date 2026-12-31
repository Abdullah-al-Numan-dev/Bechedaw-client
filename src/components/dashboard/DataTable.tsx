import { Empty } from "./Parts";

export type Column<T> = [header: string, cell: (row: T) => React.ReactNode];

export function DataTable<T extends { _id: string }>({ rows, columns }: { rows: T[]; columns: Column<T>[] }) {
  if (!rows.length) return <Empty>Nothing found.</Empty>;

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-180 text-left text-sm">
        <thead className="bg-muted">
          <tr>{columns.map(([header]) => <th key={header} className="p-3">{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id} className="border-t align-top">
              {columns.map(([header, cell]) => <td key={header} className="p-3">{cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
