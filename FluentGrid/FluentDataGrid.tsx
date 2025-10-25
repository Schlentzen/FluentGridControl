import * as React from 'react';
import {
  FolderRegular,
  EditRegular,
  OpenRegular,
  DocumentRegular,
  PeopleRegular,
  DocumentPdfRegular,
  VideoRegular,
  SaveRegular,
  DismissRegular
} from "@fluentui/react-icons";
import {
  PresenceBadgeStatus,
  Avatar,
  DataGridBody,
  DataGridRow,
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridCell,
  TableCellLayout,
  TableColumnDefinition,
  createTableColumn,
  FluentProvider,
  webLightTheme,
  Button,
  Text,
  TableRowId,
  Input,
  TableColumnSizingOptions
} from "@fluentui/react-components";

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type EntityRecord = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
type Column = ComponentFramework.PropertyHelper.DataSetApi.Column;


export interface IFluentGridProps {
  name?: string;
  columns: Column[];
  records: Record<string, EntityRecord>;
}




export const FluentDataGrid: React.FC<IFluentGridProps> = (props) => {

  const [selectedItem, setSelectedItem] = React.useState<TableRowId | undefined>(undefined);
  const [isEditing, setIsEditing] = React.useState<boolean>(false);
  const [hoveredItem, setHoveredItem] = React.useState<string | undefined>(undefined);
  const records = props.records;

  const dataSetColumns = props.columns;
  const items: EntityRecord[]  = records ? Object.values(records) : [];

  const columns: TableColumnDefinition<EntityRecord>[] = dataSetColumns.map(col =>
    createTableColumn<EntityRecord>({
      columnId: col.name,
      compare: (a, b) => 0,
      renderHeaderCell: () => col.displayName,
      renderCell: (item) => (
        <TableCellLayout>
          {item.getFormattedValue(col.name).toString()}
        </TableCellLayout>
      ),
    })
  );
  return (
    <FluentProvider theme={webLightTheme}>
      <DataGrid
        items={items}
        columns={columns}
        sortable
        resizableColumnsOptions={{
          autoFitColumns: false,
        }}
        // selectionMode="single"
        // subtleSelection
        // selectionAppearance="none"
        getRowId={(item) => item.getRecordId()}
        focusMode="composite"
      // style={{ minWidth: "550px" }}
      >
        <DataGridHeader>
          <DataGridRow
          // selectionCell={{
          //   checkboxIndicator: { "aria-label": "Select all rows" },
          // }}
          >
            {({ renderHeaderCell }) => (
              <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
            )}
          </DataGridRow>
        </DataGridHeader>
        <DataGridBody<EntityRecord>>
          {({ item, rowId }) => (
            <DataGridRow<EntityRecord>
              key={rowId}
            // onClick={() => { }}
            // selectionCell={{ radioIndicator: { "aria-label": "Select row" } }}
            >
              {({ renderCell }) => (
                <DataGridCell>{renderCell(item)}</DataGridCell>
              )}
            </DataGridRow>
          )}
        </DataGridBody>
      </DataGrid>
    </FluentProvider>
  );
}
