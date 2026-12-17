import type { EditorView } from "prosemirror-view";
import type { Schema, NodeType } from "prosemirror-model";
import { TextSelection } from "prosemirror-state";

export function insertTable(schema: Schema, view: EditorView, rows: number, cols: number): boolean {
  const { table, table_row, table_header, table_cell } = schema.nodes;
  if (!table || !table_row || !table_cell) return false;
  const headerType = table_header || table_cell;
  const makeRow = (cellType: NodeType) => table_row.create(null,
    Array.from({ length: cols }, () => cellType.createAndFill()!));
  const tableNode = table.create(null, [
    makeRow(headerType),
    ...Array.from({ length: rows - 1 }, () => makeRow(table_cell)),
  ]);
  const tr = view.state.tr.replaceSelectionWith(tableNode);
  // The default replacement selection lands after the table. Locate the
  // actual inserted node even when fitting split the surrounding paragraph.
  tr.doc.descendants((node, pos) => {
    if (node === tableNode) tr.setSelection(TextSelection.create(tr.doc, pos + 3));
    return !node.isTextblock && node !== tableNode;
  });
  view.dispatch(tr.scrollIntoView());
  return tr.docChanged && view.state.doc.eq(tr.doc);
}
