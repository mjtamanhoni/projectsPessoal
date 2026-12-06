import autoTable from 'jspdf-autotable';
import { buildPDFWithHeader, viewPDF } from './pdf';
import { horaLocal, rotuloTipo, type ItemHistorico } from './calculadoraHistorico';

function formatarData(iso: string): string {
  const data = new Date(iso);
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${data.getFullYear()}`;
}

export function imprimirHistorico(
  itens: ItemHistorico[],
  titulo = 'Histórico da Calculadora'
): void {
  if (itens.length === 0) return;

  const ordenados = [...itens].sort(
    (a, b) => Date.parse(a.criadoEm) - Date.parse(b.criadoEm)
  );

  const doc = buildPDFWithHeader(
    {
      title: titulo,
      emissionDate: new Date().toLocaleDateString('pt-BR'),
      filters: [`Total: ${ordenados.length} cálculo(s)`],
    },
    (d, drawPageHeader) => {
      if (drawPageHeader) drawPageHeader(d);
      autoTable(d, {
        head: [['Data', 'Hora', 'Calculadora', 'Expressão', 'Resultado']],
        body: ordenados.map((item) => [
          formatarData(item.criadoEm),
          horaLocal(item.criadoEm),
          rotuloTipo(item.tipo),
          item.expressao,
          item.resultado,
        ]),
        startY: 42,
        margin: { bottom: 15 },
        theme: 'striped',
        headStyles: { fillColor: [45, 94, 58] },
        styles: { fontSize: 8, cellPadding: 1.5 },
        columnStyles: {
          0: { cellWidth: 20 },
          1: { cellWidth: 14 },
          2: { cellWidth: 26 },
          4: { cellWidth: 32 },
        },
        willDrawPage: (data: any) => {
          if (data.pageNumber > 1 && drawPageHeader) {
            drawPageHeader(d);
            if (data.cursor) data.cursor.y = 42;
          }
        },
      });
    }
  );

  viewPDF(doc);
}
