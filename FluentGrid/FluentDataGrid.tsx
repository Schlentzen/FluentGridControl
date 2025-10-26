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
  // A JSON object containing key: value pairs, where key is the property of the table and value is the value of the property you want to update.
  // setValue?: (columnName: string, value: any) => void;
  // data?: Record<string, any>;
  // save?: () => void; // experimental in api, this is a custom implementation
};

// Helper function to convert EntityRecord to FluentEntityRecord
// const toFluentEntityRecord = (record: EntityRecord): FluentEntityRecord => ({
//   ...record,
//   setValue(columnName: string, value: any) {
//     (this.data as any)[columnName] = value;
//   },
//   data: {},
//   save() {
//     console.log(`Saving record ${this.getRecordId()} with data:`, this.data);
//   }
// });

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

  const [editingItem, setEditingItem] = React.useState<FluentEntityRecord | undefined>(undefined);
  const [hoveredItem, setHoveredItem] = React.useState<FluentEntityRecord | undefined>(undefined);
  const [changedAttributes, setChangedAttributes] = React.useState<Record<string, any>>({});


  // const dataSetColumns = props.columns;
  const dataSetColumns = sampleColumns;

  // const fluentItems: FluentEntityRecord[] = props.records
  //   ? Object.values(props.records).map(toFluentEntityRecord)
  //   : sampleRecords;
  const fluentItems: FluentEntityRecord[] = sampleRecords;

  const onClickRecord = (item: FluentEntityRecord) => {
    setEditingItem(item);
    setChangedAttributes({});
  }

  const onSaveButtonClick = (item: FluentEntityRecord) => {
    setEditingItem(undefined);
    console.log(`Saving record ${item.getRecordId()}`);
    console.log('Changed attributes:', changedAttributes);
    setChangedAttributes({});
  }
  const onDismissButtonClick = () => {
    setEditingItem(undefined);
    setChangedAttributes({});
  }
  const onInputChange = (columnName: string, item: FluentEntityRecord, ev: React.ChangeEvent<HTMLInputElement>, data: InputProps) => {
    const newValue = data.value;
    // create a new object with all previous values plus the new value
    setChangedAttributes(prev => ({
      ...prev,                    // copy previous attributes
      [columnName]: newValue      // overwrite the changed column
    }));
  }
  const columns: TableColumnDefinition<FluentEntityRecord>[] = dataSetColumns.map(col =>
    createTableColumn<FluentEntityRecord>({
      columnId: col.name,
      compare: (a, b) => 0,
      renderHeaderCell: () => col.displayName,
      renderCell: (item) => (
        <TableCellLayout>
          {(editingItem !== item) && item.getFormattedValue(col.name).toString()}
          {editingItem === item && < Input defaultValue={item.getFormattedValue(col.name)} onChange={(ev, data) => (onInputChange(col.name, item, ev, data))} />}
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
          {/* {editingItem === undefined && hoveredItem === item && <Button appearance="transparent" onClick={() => onEditButtonClick(item)} icon={<EditRegular />}></Button>} */}
          {editingItem === item && < Button appearance="transparent" onClick={() => onSaveButtonClick(item)} icon={<SaveRegular />}></Button>}
          {editingItem === item && <Button appearance="transparent" onClick={() => onDismissButtonClick()} icon={< DismissRegular />}></Button >}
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
              onClick={() => { editingItem === undefined && onClickRecord(item) }}
            >
              {({ renderCell }) => (
                <DataGridCell
                >{renderCell(item)}</DataGridCell>
              )}
            </DataGridRow>
          )}
        </DataGridBody>
      </DataGrid>
    </FluentProvider>
  );
}
