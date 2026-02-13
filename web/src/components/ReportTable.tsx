import React from 'react';

interface TableProps {
  headers: string[];
  data: any[];
}

export function ReportTable({ headers, data }: TableProps) {
  if (!data || data.length === 0) return <p>No hay datos.</p>;

  const keys = Object.keys(data[0]);

  return (
    <div className="table-wrapper">
      <table className="report-table">
        <thead>
          <tr>
            {headers.map((h) => <th key={h}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {keys.map((key, idx) => (
                <td key={idx} className={idx === 0 ? "text-left" : "text-center font-bold"}>
                  {row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}