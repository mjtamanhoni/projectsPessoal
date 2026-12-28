import autoTable from 'jspdf-autotable';
import { buildPDFWithHeader, viewPDF } from './pdf';

export interface PrintColumn {
  header: string;
  accessor: (row: Record<string, unknown>) => string | number;
  align?: 'left' | 'center' | 'right';
}

export interface SubRow {
  columns: PrintColumn[];
  data: Record<string, unknown>[];
  label?: string;
}

export interface PrintSummaryBlock {
  title?: string;
  headers: string[];
  values: string[];
}

function drawSummaryBlocks(doc: any, blocks: PrintSummaryBlock[], startY: number): number {
  let y = startY;
  for (const block of blocks) {
    if (block.title) {
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0);
      doc.text(block.title, 14, y);
      y += 5;
    }
    autoTable(doc, {
      head: [block.headers],
      body: [block.values],
      startY: y,
      margin: { left: 14, right: 14 },
      theme: 'grid',
      headStyles: { fillColor: [45, 94, 58], fontSize: 8, halign: 'center' },
      bodyStyles: { fontSize: 9, halign: 'center', fontStyle: 'bold' },
      styles: { cellPadding: 2 },
    });
    y = (doc.lastAutoTable?.finalY ?? y) + 6;
  }
  return y;
}

function columnStylesFor(columns: PrintColumn[]): Record<number, { halign: 'left' | 'center' | 'right' }> {
  const styles: Record<number, { halign: 'left' | 'center' | 'right' }> = {};
  columns.forEach((col, idx) => {
    if (col.align) styles[idx] = { halign: col.align };
  });
  return styles;
}

function pdfFilename(title: string): string {
  const slug = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
  return `${slug || 'relatorio'}.pdf`;
}

export function imprimirCadastro(
  title: string,
  data: unknown[],
  columns: PrintColumn[],
  expandData?: (row: Record<string, unknown>) => SubRow | null,
  summary?: PrintSummaryBlock[],
  targetWindow?: Window | null,
) {
  const doc = buildPDFWithHeader(
    {
      title,
      emissionDate: new Date().toLocaleDateString('pt-BR'),
      filters: [`${data.length} registro(s)`],
    },
    (d, drawPageHeader) => {
      if (drawPageHeader) drawPageHeader(d);

      let startY = 42;
      if (summary && summary.length > 0) {
        startY = drawSummaryBlocks(d, summary, startY);
      }

      if (!expandData) {
        autoTable(d, {
          head: [columns.map((c) => c.header)],
          body: data.map((row) =>
            columns.map((c) => {
              const val = c.accessor(row as Record<string, unknown>);
              return val != null && val !== '' ? String(val) : '-';
            }),
          ),
          startY,
          margin: { bottom: 15 },
          theme: 'striped',
          headStyles: { fillColor: [34, 197, 94] },
          columnStyles: columnStylesFor(columns),
          styles: { fontSize: 8 },
          willDrawPage: (dp: any) => {
            if (dp.pageNumber > 1 && drawPageHeader) {
              drawPageHeader(d);
              if (dp.cursor) dp.cursor.y = 42;
            }
          },
        });
        return;
      }

      const headRow = [columns.map((c) => c.header)];
      const body: (string | number)[][] = [];
      const subRowIndices: number[] = [];

      data.forEach((row) => {
        const r = row as Record<string, unknown>;
        body.push(
          columns.map((c) => {
            const val = c.accessor(r);
            return val != null && val !== '' ? String(val) : '-';
          }),
        );

        const sub = expandData(r);
        if (sub && sub.data.length > 0) {
          subRowIndices.push(body.length - 1);
          sub.data.forEach((subRow) => {
            body.push([
              '  ' + sub.columns.map((c) => {
                const val = c.accessor(subRow);
                return val != null && val !== '' ? String(val) : '-';
              }).join('  |  '),
            ]);
          });
        }
      });

      autoTable(d, {
        head: headRow,
        body,
        startY,
        margin: { bottom: 15 },
        theme: 'striped',
        headStyles: { fillColor: [34, 197, 94] },
        columnStyles: columnStylesFor(columns),
        styles: { fontSize: 8 },
        didParseCell: (hookData) => {
          const idx = hookData.row.index;
          if (subRowIndices.includes(idx)) {
            hookData.cell.styles.fontStyle = 'bold';
            hookData.cell.styles.fillColor = [240, 240, 240];
          }
          if (hookData.row.raw && Array.isArray(hookData.row.raw)) {
            const firstCell = String(hookData.row.raw[0] ?? '');
            if (firstCell.startsWith('  ')) {
              hookData.cell.styles.fontStyle = 'italic';
              hookData.cell.styles.textColor = [100, 100, 100];
              hookData.cell.styles.fontSize = 7;
            }
          }
        },
        willDrawPage: (dp: any) => {
          if (dp.pageNumber > 1 && drawPageHeader) {
            drawPageHeader(d);
            if (dp.cursor) dp.cursor.y = 42;
          }
        },
      });
    },
  );

  viewPDF(doc, { filename: pdfFilename(title), targetWindow });
}
