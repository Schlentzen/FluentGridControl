// ComponentFramework wird als globaler Namespace definiert
// kein Import nötig

type Column = ComponentFramework.PropertyHelper.DataSetApi.Column;
type EntityRecord = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
type EntityReference = ComponentFramework.EntityReference;

// Re-export the types that might be needed by other files
export type { Column, EntityRecord, EntityReference };

export const sampleColumns: Column[] = (() => {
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

export const sampleRecords: EntityRecord[] = (() => {
    const r1: EntityRecord = {
        getRecordId() { return "1"; },
        getFormattedValue(colName: string) {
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

    const r2: EntityRecord = {
        getRecordId() { return "2"; },
        getFormattedValue(colName: string) {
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