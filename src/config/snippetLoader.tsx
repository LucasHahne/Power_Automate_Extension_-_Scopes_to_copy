import type { ListItem, SnippetCategory } from "../types";
import { categories, snippets } from "./snippetManifest";
import { getIcon, hasIcon } from "./iconRegistry";

// Static imports for all snippet data (path key must match manifest dataPath)
import booleanJson from "../data/variables/boolean.json";
import integerJson from "../data/variables/integer.json";
import floatJson from "../data/variables/float.json";
import stringJson from "../data/variables/string.json";
import objectJson from "../data/variables/object.json";
import arrayJson from "../data/variables/array.json";
import basicErrorJson from "../data/errorHandling/basicErrorHandling.json";
import errorMailTerminateJson from "../data/errorHandling/basicErrorHandlingMailTerminate.json";
import errorReturnMailTerminateJson from "../data/errorHandling/basicErrorHandlingReturnMailTerminate.json";
import errorReturnMailTerminateCondensedJson from "../data/errorHandling/basicErrorHandlingReturnMailTerminateCondensed.json";
import requestManagerApprovalJson from "../data/sharepoint/requestManagerApproval.json";
import getFilesByNameAndNoFolderTxt from "../data/sharepoint/getFilesByNameAndNoFolder.txt?raw";
import getFilesByNameAndNoFolderJson from "../data/sharepoint/getFilesByNameAndNoFolder.json";
import getFolderByNameTxt from "../data/sharepoint/getFolderByName.txt?raw";
import getFolderByNameJson from "../data/sharepoint/getFolderByName.json";
import getFileByFiletypeJson from "../data/sharepoint/getFileByFiletype.json";
import getFileByFiletypeTxt from "../data/sharepoint/getFileByFiletype.txt?raw";
import sendPicturesEmbeddedViaMailJson from "../data/dataverse/sendPicturesEmbeddedViaMail.json";
import getTableRowsWhichContainDataJson from "../data/excel/getTableRowsWhichContainData.json";
import csvToJsonUnder100kCellsJson from "../data/excel/csvToJsonUnder100kCells.json";
import csvToJsonFrom100kCellsJson from "../data/excel/csvToJsonFrom100kCells.json";
import saveAttachementToSharepointJson from "../data/outlook/saveAttachementToSharepoint.json";
import batchCreateItemsInSharepointListJson from "../data/sharepoint/batchCreateItemsInSharepointList.json";
import batchUpdateItemsInSharepointListJson from "../data/sharepoint/batchUpdateItemsInSharepointList.json";
import batchDeleteItemsInSharepointListJson from "../data/sharepoint/batchDeleteItemsInSharepointList.json";
import saveWordAsPDFToSharepointJson from "../data/word/saveWordAsPDFToSharepoint.json";
import populateWordTemplateAndSaveAsPDFToSharepointJson from "../data/word/populateWordTemplateAndSaveAsPDFToSharepoint.json";

const dataByPath: Record<string, unknown> = {
  "word/saveWordAsPDFToSharepoint.json": saveWordAsPDFToSharepointJson,
  "word/populateWordTemplateAndSaveAsPDFToSharepoint.json":
    populateWordTemplateAndSaveAsPDFToSharepointJson,
  "variables/boolean.json": booleanJson,
  "variables/integer.json": integerJson,
  "variables/float.json": floatJson,
  "variables/string.json": stringJson,
  "variables/object.json": objectJson,
  "variables/array.json": arrayJson,
  "errorHandling/basicErrorHandling.json": basicErrorJson,
  "errorHandling/basicErrorHandlingMailTerminate.json": errorMailTerminateJson,
  "errorHandling/basicErrorHandlingReturnMailTerminate.json":
    errorReturnMailTerminateJson,
  "errorHandling/basicErrorHandlingReturnMailTerminateCondensed.json":
    errorReturnMailTerminateCondensedJson,
  "sharepoint/requestManagerApproval.json": requestManagerApprovalJson,
  "sharepoint/getFilesByNameAndNoFolder.txt": getFilesByNameAndNoFolderTxt,
  "sharepoint/getFilesByNameAndNoFolder.json": getFilesByNameAndNoFolderJson,
  "sharepoint/getFolderByName.txt": getFolderByNameTxt,
  "sharepoint/getFolderByName.json": getFolderByNameJson,
  "sharepoint/getFileByFiletype.json": getFileByFiletypeJson,
  "sharepoint/getFileByFiletype.txt": getFileByFiletypeTxt,
  "dataverse/sendPicturesEmbeddedViaMail.json": sendPicturesEmbeddedViaMailJson,
  "excel/getTableRowsWhichContainData.json": getTableRowsWhichContainDataJson,
  "excel/csvToJsonUnder100kCells.json": csvToJsonUnder100kCellsJson,
  "excel/csvToJsonFrom100kCells.json": csvToJsonFrom100kCellsJson,
  "outlook/saveAttachementToSharepoint.json": saveAttachementToSharepointJson,
  "sharepoint/batchCreateItemsInSharepointList.json":
    batchCreateItemsInSharepointListJson,
  "sharepoint/batchUpdateItemsInSharepointList.json":
    batchUpdateItemsInSharepointListJson,
  "sharepoint/batchDeleteItemsInSharepointList.json":
    batchDeleteItemsInSharepointListJson,
  "": {},
};

function getData(dataPath: string): unknown {
  return dataByPath[dataPath] ?? {};
}

export function getSnippets(): SnippetCategory[] {
  return categories.map((category) => {
    const categorySnippets = snippets.filter(
      (s) => s.categoryId === category.id,
    );
    const items: ListItem[] = categorySnippets.map((snippet) => {
      const icon = hasIcon(snippet.iconKey) ? getIcon(snippet.iconKey) : null;
      const data = getData(snippet.dataPath);
      return {
        id: snippet.id,
        name: snippet.name,
        icon: icon ?? <span />,
        data,
        fileType: snippet.fileType,
      };
    });
    return {
      id: category.id,
      title: category.title,
      gradient: category.gradient,
      icon: hasIcon(category.iconKey) ? getIcon(category.iconKey, 32) : null,
      items,
    };
  });
}

export const availableSnippets: SnippetCategory[] = getSnippets();
