import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { Layout } from '@/components/ui/Layout';
import { Button } from '@/components/ui/Button';
import { viewPDF } from '@/lib/pdf';
import { useModule } from '@/context/ModuleContext';
import { getModuleIcon, getModuleImage } from '@/lib/moduleIcons';
import { helpModules } from '@/lib/helpContent';
import { ArrowLeft, BookOpen, FileDown } from 'lucide-react';

function normalizeKey(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function resolveHelpName(name: string) {
  return helpModules.find((m) => normalizeKey(m.name) === normalizeKey(name))?.name ?? name;
}

interface ModuleDescription {
  name: string;
  description: string;
}

export function Help() {
  const { menuData, menuLoading } = useModule();
  const navigate = useNavigate();

  const modules = useMemo<ModuleDescription[]>(() => {
    return menuData.map((mod) => {
      const fallback = helpModules.find((m) => normalizeKey(m.name) === normalizeKey(mod.nome));
      const description = (mod.descricao ?? '').trim() || fallback?.description || '';
      return { name: mod.nome, description };
    });
  }, [menuData]);

  const buildPdf = useCallback(() => {
    const d = new jsPDF({ format: 'a4', unit: 'mm' });
    const marginX = 16;
    const contentW = 178;
    let y = 20;

    const ensureSpace = (needed: number) => {
      if (y + needed > 280) { d.addPage(); y = 20; }
    };

    d.setFont('helvetica', 'bold');
    d.setFontSize(18);
    d.text('Ajuda - Módulos', 105, y, { align: 'center' });
    y += 6;
    d.setFont('helvetica', 'normal');
    d.setFontSize(9);
    d.setTextColor(110);
    d.text('Descrição dos módulos disponíveis para a sua empresa', 105, y, { align: 'center' });
    d.setTextColor(0);
    y += 12;

    modules.forEach((mod) => {
      ensureSpace(20);
      d.setFont('helvetica', 'bold');
      d.setFontSize(13);
      d.text(mod.name, marginX, y);
      y += 7;

      d.setFont('helvetica', 'normal');
      d.setFontSize(10);
      const text = mod.description || 'Sem descrição cadastrada.';
      const lines = d.splitTextToSize(text, contentW);
      for (const line of lines) {
        ensureSpace(6);
        d.text(line, marginX, y);
        y += 5;
      }
      y += 7;
    });

    return d;
  }, [modules]);

  const handleExport = useCallback(() => {
    viewPDF(buildPdf());
  }, [buildPdf]);

  const handleBack = useCallback(() => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate('/');
  }, [navigate]);

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border-subtle bg-bg-card text-accent-primary shadow-sm">
              <BookOpen size={26} />
            </div>
            <div>
              <h1 className="text-xl font-heading font-bold text-text-primary">Ajuda</h1>
              <p className="text-sm text-text-secondary">Conheça os módulos disponíveis para a sua empresa</p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button onClick={handleBack} variant="secondary">
              <ArrowLeft size={16} /> Voltar
            </Button>
            {modules.length > 0 && (
              <Button onClick={handleExport} variant="secondary">
                <FileDown size={16} /> Exportar PDF
              </Button>
            )}
          </div>
        </div>

        {menuLoading && modules.length === 0 ? (
          <div className="flex justify-center py-16">
            <div className="h-6 w-6 animate-spin rounded-full border-b-2 border-accent-primary" />
          </div>
        ) : modules.length === 0 ? (
          <div className="rounded-xl border border-border-subtle bg-bg-card px-6 py-10 text-center text-sm text-text-secondary">
            Nenhum módulo associado à sua empresa.
          </div>
        ) : (
          <div className="space-y-4">
            {modules.map((mod) => {
              const helpName = resolveHelpName(mod.name);
              const info = getModuleIcon(helpName);
              return (
                <section
                  key={mod.name}
                  className="rounded-xl border border-border-subtle bg-bg-card p-4 shadow-sm transition-all duration-200 hover:border-accent-primary/30 hover:shadow-lg sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-bg-muted">
                      <img src={getModuleImage(helpName, info.color)} alt="" className="h-full w-full" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-heading text-base font-semibold text-text-primary">{mod.name}</h2>
                      <p className="mt-1 text-sm leading-6 text-text-secondary">
                        {mod.description || 'Sem descrição cadastrada para este módulo.'}
                      </p>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
