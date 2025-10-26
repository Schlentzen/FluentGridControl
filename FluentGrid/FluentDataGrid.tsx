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

import { sampleColumns, sampleRecords } from './sampleData';

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type EntityRecord = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
type Column = ComponentFramework.PropertyHelper.DataSetApi.Column;
type EntityReference = ComponentFramework.EntityReference;

export interface IFluentGridProps {
  name?: string;
  columns: Column[];
  records: Record<string, EntityRecord>;
  webAPI?: ComponentFramework.WebApi;
}

type FluentEntityRecord = EntityRecord & {
};

export const FluentDataGrid: React.FC<IFluentGridProps> = (props) => {

  const [editingItem, setEditingItem] = React.useState<FluentEntityRecord | undefined>(undefined);
  const [hoveredItem, setHoveredItem] = React.useState<FluentEntityRecord | undefined>(undefined);
  const [changedAttributes, setChangedAttributes] = React.useState<Record<string, any>>({});

  const webAPI = props.webAPI;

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
    if (webAPI) {
      webAPI.updateRecord("contact", item.getRecordId(), changedAttributes);
    }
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
      compare: (a, b) => a.getFormattedValue(col.name).toString().localeCompare(b.getFormattedValue(col.name).toString()),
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
