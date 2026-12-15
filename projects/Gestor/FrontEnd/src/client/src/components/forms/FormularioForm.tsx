import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Plus } from 'lucide-react';
import { formularioSchema, type FormularioInput } from '@/schemas';
import type { Formulario } from '@/types';

interface FormularioFormProps {
  onSubmit: (data: Formulario) => void;
  onCancel: () => void;
  initial?: Formulario | null;
}

export function FormularioForm({ onSubmit, onCancel, initial }: FormularioFormProps) {
  const { handleSubmit, formState: { errors }, control } = useForm<FormularioInput>({
    resolver: zodResolver(formularioSchema),
    defaultValues: initial ? {
      nome: initial.nome || '',
      descricao: initial.descricao || '',
    } : {
      nome: '',
      descricao: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        name="nome"
        control={control}
        render={({ field }) => (
          <Input 
            label="Nome *" 
            error={errors.nome?.message} 
            {...field} 
          />
        )}
      />

      <Controller
        name="descricao"
        control={control}
        render={({ field }) => (
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Descrição</label>
            <textarea
              className="flex w-full rounded-md border border-border-primary bg-background-primary px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-1 focus:ring-accent-primary resize-none"
              rows={3}
              maxLength={300}
              placeholder="Descreva a função deste formulário"
              {...field}
            />
            {errors.descricao?.message && (
              <p className="mt-1 text-xs text-red-500">{errors.descricao.message}</p>
            )}
          </div>
        )}
      />

      <div className="flex justify-center gap-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit"><Plus size={16} /> Salvar</Button>
      </div>
    </form>
  );
}
