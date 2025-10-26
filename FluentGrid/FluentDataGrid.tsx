import * as React from 'react';
import {
  SaveRegular,
  DismissRegular
} from "@fluentui/react-icons";
import {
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
} from "@fluentui/react-components";

// import { sampleColumns, sampleRecords } from './sampleData';

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type EntityRecord = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;

export interface IFluentGridProps {
  name?: string;
  dataSet: DataSet;
  webAPI: ComponentFramework.WebApi;
}

export const FluentDataGrid: React.FC<IFluentGridProps> = (props) => {

  const [editingItem, setEditingItem] = React.useState<EntityRecord | undefined>(undefined);
  const [hoveredItem, setHoveredItem] = React.useState<EntityRecord | undefined>(undefined);
  const [changedAttributes, setChangedAttributes] = React.useState<Record<string, any>>({});

  const webAPI = props.webAPI;
  const dataSet = props.dataSet;
  const dataSetColumns = props.dataSet.columns;
  // const dataSetColumns = sampleColumns;

  const records: Record<string, EntityRecord> = dataSet.records;
  const items: EntityRecord[] = Object.values(records);
  // const items: EntityRecord[] = sampleRecords;

  const onClickRecord = (item: EntityRecord) => {
    setEditingItem(item);
    setChangedAttributes({});
  }

  const onSaveButtonClick = (item: EntityRecord) => {
    setEditingItem(undefined);
    if (webAPI) {
      webAPI.updateRecord(dataSet.getTargetEntityType(), item.getRecordId(), changedAttributes);
    }
    console.log(dataSet.getTargetEntityType(), item.getRecordId(), changedAttributes);
    setChangedAttributes({});
  }
  const onDismissButtonClick = () => {
    setEditingItem(undefined);
    setChangedAttributes({});
  }
  const onInputChange = (columnName: string, item: EntityRecord, ev: React.ChangeEvent<HTMLInputElement>, data: InputProps) => {
    const newValue = data.value;
    // create a new object with all previous values plus the new value
    setChangedAttributes(prev => ({
      ...prev,                    // copy previous attributes
      [columnName]: newValue      // overwrite the changed column
    }));
  }
  const columns: TableColumnDefinition<EntityRecord>[] = dataSetColumns.map(col =>
    createTableColumn<EntityRecord>({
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
    createTableColumn<EntityRecord>({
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
        items={items}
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
        <DataGridBody<EntityRecord>>

          {({ item, rowId }) => (
            <DataGridRow<EntityRecord>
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
