// Plain facts table: a label column and one or more value columns. On a phone
// each row stacks (label, then its cells underneath) and the header row hides,
// so the column name comes back as a prefix on each cell.
// Used by service pages and the job pages under /portfolio/[slug].
export default function FactsTable({ columns, rows }) {
  const wide = rows[0].length > 2;
  return (
    <table className="mt-6 w-full border-collapse text-left text-[15px]">
      {columns && (
        <thead className="hidden sm:table-header-group">
          <tr className="border-b-2 border-ink">
            {columns.map((c, i) => (
              <th key={i} scope="col" className="py-2.5 pr-5 font-semibold text-ink">{c}</th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map((r, n) => (
          <tr key={`${r[0]}-${n}`} className="block border-b border-fog py-3 align-top sm:table-row sm:py-0">
            <th scope="row" className={`block pr-5 font-semibold text-ink sm:table-cell sm:py-3 ${wide ? "" : "sm:w-[34%]"}`}>{r[0]}</th>
            {r.slice(1).map((cell, i) => (
              <td key={i} className={`block pr-5 pt-1 leading-relaxed text-steel sm:table-cell sm:py-3 ${wide && i === 0 ? "font-medium text-ink sm:whitespace-nowrap" : ""}`}>
                {columns && wide && i > 0 && columns[i + 1] && <span className="font-medium text-ink sm:hidden">{columns[i + 1]}: </span>}
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
