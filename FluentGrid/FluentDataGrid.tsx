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
  Input,
  InputProps,
  TableRowId,
  useId,
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Text
} from "@fluentui/react-components";

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type EntityRecord = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
type Column = ComponentFramework.PropertyHelper.DataSetApi.Column;
type EntityReference = ComponentFramework.EntityReference;

export interface IFluentGridProps {
  name?: string;
  columns: Column[];
  records: Record<string, EntityRecord>;
}

type FluentEntityRecord = EntityRecord & {
};

const sampleColumns: Column[] = (() => {
  const c1: Column = {
    name: "telephone1",
    displayName: "Telephone",
    dataType: "SingleLine.Text",
    alias: "contact_telephone1",
    order: 1,
    visualSizeFactor: 1,
    isHidden: false,
    isPrimary: false,
    disableSorting: false,
  };
  const c2: Column = {
    name: "name",
    displayName: "Name",
    dataType: "SingleLine.Text",
    alias: "contact_name",
    order: 1,
    visualSizeFactor: 1,
    isHidden: false,
    isPrimary: false,
    disableSorting: false,
  };
  return [c2, c1];
})();


const sampleRecords: FluentEntityRecord[] = (() => {
  const r1: FluentEntityRecord = {
    getRecordId() { return "1"; },
    getFormattedValue(this: FluentEntityRecord, colName: string) {
      switch (colName) {
        case "telephone1":
          return "123-456-7890";
        case "name":
          return this.getNamedReference().name;
        default:
          return "";
      }
    },
    getValue(name: string) { return this.getFormattedValue(name) },
    getNamedReference(): EntityReference {
      return { id: { guid: "1" }, etn: "contact", name: "Max Mustermann" };
    }
  };

  const r2: FluentEntityRecord = {
    getRecordId() { return "2"; },
    getFormattedValue(this: FluentEntityRecord, colName: string) {
      switch (colName) {
        case "telephone1":
          return "0-987-654-3210";
        case "name":
          return this.getNamedReference().name;
        default:
          return "";
      }
    },
    getValue(name: string) { return ("2") },
    getNamedReference(): EntityReference {
      return { id: { guid: "2" }, etn: "contact", name: "Jane Doe" };
    }
  };
  return [r1, r2];
})();

export const FluentDataGrid: React.FC<IFluentGridProps> = (props) => {

  const [selectedItem, setSelectedItem] = React.useState<FluentEntityRecord | undefined>(undefined);
  const [selectedColumn, setSelectedColumn] = React.useState<string | undefined>(undefined);
  const [isEditing, setIsEditing] = React.useState<boolean>(false);
  const [hoveredItem, setHoveredItem] = React.useState<FluentEntityRecord | undefined>(undefined);
  const [value, setValue] = React.useState("initial value");

  const records = props.records;

  const dataSetColumns = props.columns; // sampleColumns; 
  const fluentItems: FluentEntityRecord[] = records ? Object.values(records) : sampleRecords;

  const columns: TableColumnDefinition<FluentEntityRecord>[] = dataSetColumns.map(col =>
    createTableColumn<FluentEntityRecord>({
      columnId: col.name,
      compare: (a, b) => 0,
      renderHeaderCell: () => col.displayName,
      renderCell: (item) => (
        <TableCellLayout>
          {(selectedItem !== item) && item.getFormattedValue(col.name).toString()}
          {selectedItem === item && < Input defaultValue={item.getFormattedValue(col.name)} onChange={(ev, data) => setValue(data.value)} />}
        </TableCellLayout>
      ),
    })
  );

  columns.push(
    createTableColumn<FluentEntityRecord>({
      columnId: "customActions",
      compare: (a, b) => 0,
      renderHeaderCell: () => "",
      renderCell: (item) => (
        <TableCellLayout>
          {selectedItem === undefined && hoveredItem === item && <Button appearance="transparent" onClick={() => { setSelectedItem(item); setSelectedColumn("telephone1") }} icon={<EditRegular />}></Button>}
          {selectedItem === item && < Button appearance="transparent" onClick={() => setSelectedItem(undefined)} icon={<SaveRegular />}></Button>}
          {selectedItem === item && <Button appearance="transparent" onClick={() => setSelectedItem(undefined)} icon={< DismissRegular />}></Button >}
        </TableCellLayout >
      ),
    })
  );

  const columnSizingOptions = {
    customActions: {
      minWidth: 40,
      defaultWidth: 40,
      idealWidth: 40,
    },

  };
  return (
    <FluentProvider theme={webLightTheme}>

      <DataGrid
        items={fluentItems}
        columns={columns}
        sortable
        // resizableColumnsOptions={{
        //   autoFitColumns: false,
        // }}
        resizableColumns
        columnSizingOptions={columnSizingOptions}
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
        <DataGridBody<FluentEntityRecord>>

          {({ item, rowId }) => (
            <DataGridRow<FluentEntityRecord>
              key={rowId}
              // onClick={() => { }}
              // selectionCell={{ radioIndicator: { "aria-label": "Select row" } }}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(undefined)}
            >
              {({ renderCell }) => (
                <DataGridCell
                >{renderCell(item)}</DataGridCell>
              )}
            </DataGridRow>
          )}
        </DataGridBody>
      </DataGrid>
      <br />
      <br />
      <br />
      {selectedItem && <Text>Editing record: {selectedItem.getRecordId()}</Text>} <br />
      {selectedColumn && <Text>Editing column: {selectedColumn}</Text>}<br />
      {hoveredItem && <Text>Hovering over: {hoveredItem.getRecordId()}</Text>}
    </FluentProvider>
  );
}
