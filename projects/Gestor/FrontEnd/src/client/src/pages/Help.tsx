import { useState, useCallback } from 'react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Layout } from '@/components/ui/Layout';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { HelpContent, HelpItem, HelpNote, HelpSection } from '@/components/ui/HelpContent';
import { viewPDF, downloadPDF } from '@/lib/pdf';
import { useModule } from '@/context/ModuleContext';
import { useAppMode } from '@/context/AppModeContext';
import { getModuleIcon, getModuleImage } from '@/lib/moduleIcons';
import { helpModules } from '@/lib/helpContent';
import {
  ChevronDown, ChevronRight, HelpCircle, ListOrdered, ShieldOff, FileDown, ClipboardList,
} from 'lucide-react';

function normalizeKey(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

const MODE_MODULE_MAP: Record<string, string> = {
  gestor: 'Gestor',
  horas: 'Horas Trabalhadas',
  producao: 'Producao',
};

export function Help() {
  const { selectedModule, menuData } = useModule();
  const appMode = useAppMode();

  const allowedNames = new Set(menuData.map((m) => normalizeKey(m.nome)));
  const hasModuleAccess = (name: string) => allowedNames.has(normalizeKey(name));

  const preferredIndex = () => {
    if (appMode) {
      const name = MODE_MODULE_MAP[appMode];
      const idx = helpModules.findIndex((m) => m.name === name);
      if (idx >= 0) return idx;
    }
    if (selectedModule) {
      const idx = helpModules.findIndex((m) => m.name === selectedModule.nome);
      if (idx >= 0) return idx;
    }
    return 0;
  };

  const [tab, setTab] = useState(preferredIndex);
  const [expandedForm, setExpandedForm] = useState<number | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pdfDoc, setPdfDoc] = useState<jsPDF | null>(null);

  const module = helpModules[tab];
  if (!module) return null;

  const mi = getModuleIcon(module.name);
  const hasAccess = hasModuleAccess(module.name);
  const pdfFilename = `ajuda-${module.name.toLowerCase().replace(/\s+/g, '-')}.pdf`;

  const buildPdf = useCallback(() => {
    const d = new jsPDF({ format: 'a4', unit: 'mm' });
    const pageW = 190;
    let y = 20;

    const addTitle = (text: string, size: number) => {
      d.setFontSize(size);
      d.text(text, pageW / 2, y, { align: 'center' });
      y += size * 0.5;
    };

    const addText = (text: string, size = 10, indent = 0) => {
      d.setFontSize(size);
      const lines = d.splitTextToSize(text, pageW - indent * 2);
      for (const line of lines) {
        if (y > 275) { d.addPage(); y = 20; }
        d.text(line, 10 + indent, y);
        y += size * 0.45;
      }
    };

    const bold = (size: number) => { d.setFontSize(size); d.setFont('helvetica', 'bold'); };
    const normal = (size: number) => { d.setFontSize(size); d.setFont('helvetica', 'normal'); };
    const checkPage = () => { if (y > 275) { d.addPage(); y = 20; } };

    addTitle(`Ajuda - ${module.name}`, 18);
    y += 4;
    addText(`Descricao: ${module.description}`, 10);
    y += 2;
    addText(`Objetivo: ${module.objective}`, 10);
    y += 4;

    if (module.workflow) {
      checkPage();
      bold(13);
      d.text('Fluxo de Trabalho', 10, y);
      normal(10);
      y += 6;
      module.workflow.forEach((step, i) => {
        checkPage();
        addText(`${i + 1}. ${step.title}`, 10, 5);
        addText(step.text, 9, 10);
        y += 2;
      });
      y += 3;
    }

    checkPage();
    bold(13);
    d.text('Formularios do Modulo', 10, y);
    normal(10);
    y += 6;

    module.forms.forEach((form) => {
      checkPage();
      bold(11);
      d.text(form.name, 10, y);
      normal(9);
      y += 5;

      addText(`Objetivo: ${form.purpose}`, 9, 5);
      if (form.howTo) addText(`Como usar: ${form.howTo}`, 9, 5);

      if (form.fields) {
        autoTable(d, {
          startY: y + 2,
          margin: { left: 15 },
          tableWidth: pageW - 10,
          styles: { fontSize: 8 },
          head: [['Campo', 'Descricao']],
          body: form.fields.map((f) => [f.label, f.desc]),
        });
        y = (d as typeof d & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 4;
      }

      if (form.tips) {
        addText('Dicas:', 9, 5);
        form.tips.forEach((tip) => addText(`- ${tip}`, 8, 10));
        y += 2;
      }
    });

    return d;
  }, [module]);

  const handleExport = useCallback(() => {
    const doc = buildPdf();
    setPdfDoc(doc);
    setShowConfirm(true);
  }, [buildPdf]);

  const handleView = useCallback(() => {
    if (pdfDoc) viewPDF(pdfDoc);
    setShowConfirm(false);
  }, [pdfDoc]);

  const handleDownload = useCallback(() => {
    if (pdfDoc) downloadPDF(pdfDoc, pdfFilename);
    setShowConfirm(false);
  }, [pdfDoc, pdfFilename]);

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-border-subtle bg-bg-card shadow-sm">
              <img src={getModuleImage(module.name, mi.color)} alt="" className="h-full w-full" />
            </div>
            <div>
              <h1 className="text-xl font-heading font-bold text-text-primary">Ajuda</h1>
              <p className="text-sm text-text-secondary">Guia de uso dos modulos do sistema</p>
            </div>
          </div>
          <Button onClick={handleExport} variant="secondary" className="self-start sm:self-auto">
            <FileDown size={16} /> Exportar PDF
          </Button>
        </div>

        <div className="mb-6 flex gap-1 overflow-x-auto pb-1">
          {helpModules.map((m, i) => {
            const active = i === tab;
            const mi2 = getModuleIcon(m.name);
            const permitted = hasModuleAccess(m.name);
            return (
              <button
                key={m.name}
                onClick={() => { setTab(i); setExpandedForm(null); }}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-accent-primary text-text-inverse'
                    : permitted
                      ? 'bg-bg-muted text-text-secondary hover:bg-border-subtle'
                      : 'bg-bg-muted text-text-muted/50 hover:bg-border-subtle'
                }`}
              >
                <span
                  className={`h-6 w-6 shrink-0 overflow-hidden rounded-md border bg-bg-card ${
                    active ? 'border-text-inverse/40' : 'border-border-subtle'
                  } ${!permitted ? 'opacity-60' : ''}`}
                >
                  <img src={getModuleImage(m.name, mi2.color)} alt="" className="h-full w-full" />
                </span>
                {m.name}
                {!permitted && <ShieldOff size={12} className="opacity-50" />}
              </button>
            );
          })}
        </div>

        {!hasAccess && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-accent-red/30 bg-accent-red/10 px-4 py-3 text-sm text-accent-red">
            <ShieldOff size={16} className="shrink-0" />
            Sua empresa nao possui acesso ao modulo <strong>{module.name}</strong>. Consulte o administrador do sistema para liberar o acesso.
          </div>
        )}

        <HelpContent>
          <HelpSection title="Sobre o módulo" icon={<HelpCircle size={18} />}>
            <HelpItem term="Descrição">{module.description}</HelpItem>
            <HelpItem term="Objetivo">{module.objective}</HelpItem>
          </HelpSection>

          {module.workflow && (
            <HelpSection title="Fluxo de trabalho" icon={<ListOrdered size={18} />}>
              <div className="space-y-3">
                {module.workflow.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-primary text-xs font-bold text-text-inverse">
                        {i + 1}
                      </div>
                      {i < module.workflow!.length - 1 && (
                        <div className="my-1 w-px flex-1 bg-border-subtle" />
                      )}
                    </div>
                    <div className="pb-3">
                      <h3 className="text-sm font-medium text-text-primary">{step.title}</h3>
                      <p className="mt-0.5 text-sm text-text-secondary">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </HelpSection>
          )}

          <HelpSection title="Formulários do módulo" icon={<ClipboardList size={18} />}>
            <div className="space-y-2">
              {module.forms.map((form, i) => {
                const fi = getModuleIcon(form.name);
                const FIcon = fi.icon;
                const open = expandedForm === i;

                return (
                  <div key={i} className="overflow-hidden rounded-lg border border-border-subtle">
                    <button
                      onClick={() => setExpandedForm(open ? null : i)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent-light/50"
                    >
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${fi.bgGradient}`}>
                        <FIcon size={14} style={{ color: fi.color }} />
                      </div>
                      <span className="flex-1 text-sm font-medium text-text-primary">{form.name}</span>
                      {open ? (
                        <ChevronDown size={16} className="text-text-muted" />
                      ) : (
                        <ChevronRight size={16} className="text-text-muted" />
                      )}
                    </button>

                    {open && (
                      <div className="space-y-3 border-t border-border-subtle px-4 pb-4">
                        <div className="pt-3">
                          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-accent-primary">Objetivo</p>
                          <p className="text-sm text-text-secondary">{form.purpose}</p>
                        </div>

                        {form.howTo && (
                          <div>
                            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-accent-primary">Como usar</p>
                            <p className="text-sm text-text-secondary">{form.howTo}</p>
                          </div>
                        )}

                        {form.fields && (
                          <div>
                            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-accent-primary">Campos</p>
                            <div className="space-y-1">
                              {form.fields.map((field, j) => (
                                <div key={j} className="flex items-start gap-2 text-sm">
                                  <span className="w-28 shrink-0 font-medium text-accent-primary">{field.label}:</span>
                                  <span className="text-text-secondary">{field.desc}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {form.tips && (
                          <HelpNote>
                            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-accent-primary">Dicas</p>
                            <ul className="space-y-1">
                              {form.tips.map((tip, j) => (
                                <li key={j} className="flex items-start gap-1.5 text-sm text-foreground-primary">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-primary" />
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </HelpNote>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </HelpSection>
        </HelpContent>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={handleDownload}
        onConfirm={handleView}
        title="Visualizar Ajuda"
        message={`Deseja visualizar a ajuda do modulo "${module.name}" em uma nova aba?`}
        confirmLabel="Visualizar"
      />
    </Layout>
  );
}
