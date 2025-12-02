import * as React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Button, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridPaginationModel } from "@mui/x-data-grid";

type DynamicRow = {
  id: number | string;
  [key: string]: any;
};

interface ApiConfig {
  label: string;
  url: string;
}

const API_CONFIGS: ApiConfig[] = [
  { label: "Users", url: "https://jsonplaceholder.typicode.com/users" },
  { label: "Posts", url: "https://jsonplaceholder.typicode.com/posts" },
  { label: "Todos", url: "https://jsonplaceholder.typicode.com/todos" },
];

// Nicely format header names
const prettifyHeader = (key: string): string =>
  key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .replace(/^./, (c) => c.toUpperCase());

// Generate avatars dynamically using dicebear OR robohash
const generateAvatarUrl = (seed: string | number) =>
  `https://robohash.org/${seed}.png?size=80x80`;

const DynamicDataGrid: React.FC = () => {
  const [rows, setRows] = useState<DynamicRow[]>([]);
  const [columns, setColumns] = useState<GridColDef<DynamicRow>[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 5,
  });

  const [sourceLabel, setSourceLabel] = useState<string>("");

  useEffect(() => {
    const storageKey = "dynamic-grid-api-index";
    const storedIndex = window.localStorage.getItem(storageKey);
    const currentIndex = storedIndex ? Number(storedIndex) : 0;
    const nextIndex = (currentIndex + 1) % API_CONFIGS.length;
    window.localStorage.setItem(storageKey, String(nextIndex));

    const config = API_CONFIGS[currentIndex];
    setSourceLabel(config.label);
    setLoading(true);

    axios
      .get(config.url)
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : [];
        if (!data.length) return;

        // Create rows with avatar column
        const mappedRows: DynamicRow[] = data.map((item, index) => {
          const id = (item as any).id ?? index + 1;

          const row: DynamicRow = {
            id,
            avatar: generateAvatarUrl(id), // <--- NEW IMAGE FIELD
          };

          // Add remaining fields
          Object.keys(item).forEach((key) => {
            const value = (item as any)[key];
            if (value !== null && typeof value === "object") {
              row[key] = JSON.stringify(value);
            } else {
              row[key] = value;
            }
          });

          return row;
        });

        setRows(mappedRows);

        // Build dynamic columns
        const firstRow = mappedRows[0];
        const colDefs: GridColDef<DynamicRow>[] = Object.keys(firstRow).map(
          (key) => {
            if (key === "avatar")
              return {
                field: "avatar",
                headerName: "Avatar",
                width: 100,
                sortable: false,
                renderCell: (params) => (
                  <img
                    src={params.value}
                    alt="avatar"
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "8px",
                      objectFit: "cover",
                    }}
                  />
                ),
              };

            return {
              field: key,
              headerName: prettifyHeader(key),
              flex: key === "id" ? 0 : 1,
              minWidth: key === "id" ? 80 : 150,
            };
          }
        );

        setColumns(colDefs);
      })
      .finally(() => setLoading(false));
  }, []);

  // ---- PRINT HELPERS ----
  const openPrintWindow = (
    printRows: DynamicRow[],
    printColumns: GridColDef<DynamicRow>[],
    title: string
  ) => {
    const printWindow = window.open("", "", "height=700,width=900");
    if (!printWindow) return;

    const headerHtml = printColumns
      .map((c) => `<th>${c.headerName}</th>`)
      .join("");

    const rowsHtml = printRows
      .map((row) => {
        const tds = printColumns
          .map((col) => {
            const val = row[col.field];
            if (col.field === "avatar") {
              return `<td><img src="${val}" width="60" height="60" /></td>`;
            }
            return `<td>${val ?? ""}</td>`;
          })
          .join("");
        return `<tr>${tds}</tr>`;
      })
      .join("");

    printWindow.document.write(`
      <html>
      <head>
        <title>${title}</title>
        <style>
          table { width: 100%; border-collapse: collapse; font-size: 14px }
          th, td { border: 1px solid #000; padding: 8px; text-align: left; }
          th { background: #f4f4f4; }
        </style>
      </head>
      <body>
        <h2>${title}</h2>
        <table>
          <thead><tr>${headerHtml}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.print();
  };

  const handlePrintCurrent = () => {
    const { page, pageSize } = paginationModel;
    const start = page * pageSize;
    const end = start + pageSize;
    openPrintWindow(
      rows.slice(start, end),
      columns,
      `${sourceLabel} - Current Page`
    );
  };

  const handlePrintAll = () => {
    openPrintWindow(rows, columns, `${sourceLabel} - All Data`);
  };

  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          mb: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">
          Dynamic DataGrid — {sourceLabel} (with Images)
        </Typography>

        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={handlePrintCurrent}>
            Print Current Page
          </Button>
          <Button variant="contained" onClick={handlePrintAll}>
            Print All Pages
          </Button>
        </Stack>
      </Box>

      <Box sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          loading={loading}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[5, 10, 20]}
          checkboxSelection
        />
      </Box>
    </Box>
  );
};

export default DynamicDataGrid;
