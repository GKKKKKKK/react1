import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import EditDetails from "./editDetails";
import { useState } from "react";
import { useTableCtx } from "../table/tableContext";
import S3Images from "../images/ImageGen";
import DeleteEntry from "./DeleteEntry";
import CreatePDF from "./CreatePDF";
import { useAuth } from "react-oidc-context";


const DetailsContainer = ({
  selectedRowData,
  setRows,
  showDetails,
  setSelectedRowData,
  setShowDetails,
  setSelectedRowId,
  fetchTableData,
}) => {
  const [editOpen, setEditOpen] = useState(false);
  const [editData, setEditData] = useState(selectedRowData);
  const { allColumns } = useTableCtx();

  const auth = useAuth();
  const isAdmin = auth.user?.profile?.["cognito:groups"]?.includes("Admin") || false;

  console.log(" User groups:", auth.user?.profile?.["cognito:groups"]);
  console.log(" isAdmin:", isAdmin);

  const handleEditEntry = () => {
    setEditData(selectedRowData);
  };


  const [imageUrls, setImageUrls] = useState([]);
  return (
    <Box sx={{ maxWidth: "900px", mx: "auto", mt: 4 }}>
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Button variant="outlined" onClick={() => setShowDetails(false)}>
          Back to Table
        </Button>
        <CreatePDF 
          selectedRowData={selectedRowData} 
          allColumns={allColumns} 
        />

        {isAdmin && (
          <>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => {
                setEditOpen((prev) => !prev);
                handleEditEntry();
              }}
            >
              Edit Entry
            </Button>

            <DeleteEntry
              selectedRowData={selectedRowData}
              setShowDetails={setShowDetails}
              setSelectedRowId={setSelectedRowId}
              setSelectedRowData={setSelectedRowData}
              fetchTableData={fetchTableData}
            />
          </>
        )}
      </Box>
      <Paper sx={{ p: 3 }}>
        <h2>
          {selectedRowData?.["Insight name"] ||
            selectedRowData?.ID ||
            "Details"}
        </h2>
        {selectedRowData ? (
          <Table size="small">
            <TableBody>
              {allColumns
                .filter((col) => col !== "ID") // hide ID
                .map((col) => {
                  // hide empty image rows
                  if (col.startsWith("Image") && !selectedRowData[col]) {
                    return null;
                  }

                  return (
                    <TableRow key={col}>
                      <TableCell sx={{ fontWeight: "bold", width: 220 }}>
                        {col}
                      </TableCell>
                      <TableCell>
                        {col.startsWith("Image") ? (
                          <S3Images 
                            keys={[selectedRowData[col]]}
                            
                          />
                        ) : (
                          selectedRowData[col] || ""
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}

            </TableBody>
          </Table>
        ) : (
          <div>No details found.</div>
        )}
      </Paper>
      {/* Edit Dialog */}
      <EditDetails
        allColumns={allColumns}
        setSelectedRowData={setSelectedRowData}
        setRows={setRows}
        showDetails={showDetails}
        editOpen={editOpen}
        setEditOpen={setEditOpen}
        editData={editData}
        setEditData={setEditData}
      ></EditDetails>
    </Box>
  );
};
export default DetailsContainer;
