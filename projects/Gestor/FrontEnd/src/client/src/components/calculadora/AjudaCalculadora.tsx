import type { ReactNode } from 'react';

interface AjudaCalculadoraProps {
  onVoltar: () => void;
}

function Secao({
  titulo,
  descricao,
  children,
}: {
  titulo: string;
  descricao?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border-subtle bg-bg-card p-4">
      <h3 className="mb-1 text-sm font-semibold text-accent-primary">{titulo}</h3>
      {descricao && <p className="mb-3 text-xs leading-relaxed text-text-muted">{descricao}</p>}
      <div className="space-y-2 text-sm text-text-secondary">{children}</div>
    </section>
  );
}

function Item({ termo, children }: { termo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <code className="shrink-0 font-mono text-xs font-semibold text-text-primary sm:w-32">
        {termo}
      </code>
      <span className="text-xs leading-relaxed">{children}</span>
    </div>
  );
}

function Formula({ children }: { children: ReactNode }) {
  return (
    <div className="rounded bg-bg-muted px-2 py-1 font-mono text-xs text-text-primary">
      {children}
    </div>
  );
}

function Destaque({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-md border border-accent-primary/40 bg-accent-light px-3 py-2 text-xs leading-relaxed text-accent-primary">
      {children}
    </div>
  );
}

export function AjudaCalculadora({ onVoltar }: AjudaCalculadoraProps) {
  return (
    <div className="space-y-5 text-sm text-text-secondary">
      <div className="flex flex-col gap-2 rounded-lg border border-accent-primary/40 bg-accent-light px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-accent-primary">
          <strong>Teclado:</strong> <code>Enter</code> ou <code>=</code> calcula ·{' '}
          <code>Backspace</code> apaga o último caractere · <code>C</code> limpa ·{' '}
          <code>Esc</code> fecha a ajuda/calculadora.
        </p>
        <button type="button" onClick={onVoltar} className="btn-primary shrink-0 px-3 py-1.5 text-xs">
          Voltar
        </button>
      </div>

      <Secao titulo="Visão geral das abas">
        <Item termo="Padrão">As quatro operações, parênteses, decimais e sinal. É a calculadora do dia a dia.</Item>
        <Item termo="Científica">
          Expressões com funções (seno, log, raiz...), potência, fatorial, constantes e ângulo em DEG ou RAD.
        </Item>
        <Item termo="Programador">
          Contas com inteiros em HEX, DEC, OCT e BIN, em 8/16/32/64 bits, além de operações bit a bit (AND, OR, XOR, NOT e deslocamentos).
        </Item>
        <Item termo="Datas">
          Diferença entre duas datas (em dias, meses, anos e anos/meses/dias reais) ou soma/subtração de dias, meses ou anos.
        </Item>
        <Item termo="Horas">
          Diferença entre dois horários ou soma/subtração de horas, minutos e segundos, com virada de dia.
        </Item>
        <Item termo="Conversões">
          Converte comprimento, massa, volume, área, tempo, dados e temperatura.
        </Item>
        <Item termo="Histórico">
          Lista dos cálculos salvos, com remoção por item/dia e impressão em PDF.
        </Item>
      </Secao>

      <Secao
        titulo="Calculadora Padrão"
        descricao="Aceita + − × ÷, parênteses e vírgula decimal. A multiplicação e a divisão são resolvidas antes da soma e da subtração."
      >
        <Formula>2 + 3 × 4 = 14 · (2 + 3) × 4 = 20</Formula>
        <Item termo="C">Limpa todo o visor e o resultado. Também funciona pela tecla física C.</Item>
        <Item termo="⌫ (Backspace)">
          Apaga o último caractere digitado.
        </Item>
        <Item termo="±">Troca o sinal do número/expressão atual.</Item>
        <Item termo="=">
          Calcula. Pressionar <strong>=</strong> de novo usa o resultado anterior como base de um novo cálculo; operadores continuam a conta e números começam uma conta nova.
        </Item>
        <Item termo="Enviar">
          Leva o resultado para o campo do formulário que estava selecionado antes de abrir a calculadora.
        </Item>
      </Secao>

      <Secao
        titulo="Calculadora Científica"
        descricao="Use DEG/RAD para escolher a unidade dos ângulos. A vírgula vale como separador decimal e a multiplicação implícita é aceita: 2π, 2(3+4), 2sin(30)."
      >
        <Item termo="sin(x), cos(x), tan(x)">
          Seno, cosseno e tangente. O resultado respeita o modo DEG/RAD.
        </Item>
        <Item termo="asin(x), acos(x), atan(x)">
          Funções inversas. O resultado sai em DEG ou RAD. asin/acos só aceitam valores entre −1 e 1.
        </Item>
        <Item termo="log(x)">Logaritmo na base 10 (x &gt; 0). Ex.: log(100) = 2.</Item>
        <Item termo="ln(x)">Logaritmo natural, base e (x &gt; 0).</Item>
        <Item termo="sqrt(x) / raiz(x) / √">
          Raiz quadrada (x ≥ 0). O botão √ insere sqrt(.
        </Item>
        <Item termo="cbrt(x)">Raiz cúbica.</Item>
        <Item termo="abs(x)">Valor absoluto (módulo).</Item>
        <Item termo="exp(x)">e elevado a x.</Item>
        <Item termo="x^y">Potência. É associativa à direita: 2^3^2 = 2^(3^2) = 512.</Item>
        <Item termo="x!">Fatorial de inteiros de 0 a 170. Ex.: 5! = 120.</Item>
        <Item termo="π e e">Constantes pi (3,14159...) e número de Euler (2,71828...).</Item>
        <Item termo="x%">
          Operador pós-fixo: divide o número imediatamente anterior por 100. Veja a seção de percentual.
        </Item>
        <Destaque>
          As funções podem ser digitadas ou inseridas pelos botões. Como a tecla C limpa o visor, ao digitar
          nomes de função a letra C é preservada quando você está no meio de um nome (ex.: cbrt, acos).
        </Destaque>
      </Secao>

      <Secao
        titulo="Calculadora Programador"
        descricao="Trabalha com números inteiros dentro do tamanho escolhido. Ao estourar o tamanho, o valor dá a volta (complemento de dois)."
      >
        <Item termo="HEX · DEC · OCT · BIN">
          Bases 16, 10, 8 e 2. Clique na base para ver o mesmo valor nas quatro.
        </Item>
        <Item termo="QWORD · DWORD · WORD · BYTE">
          64, 32, 16 e 8 bits. Em DEC o valor aparece com sinal (complemento de dois); nas demais bases aparecem os bits mascarados.
        </Item>
        <Item termo="AND (&)">
          E bit a bit: o bit só é 1 quando os dois operandos têm 1. Ex.: 10 AND 12 = 8.
        </Item>
        <Item termo="OR (|)">
          OU bit a bit: o bit é 1 quando pelo menos um operando tem 1. Ex.: 10 OR 12 = 14.
        </Item>
        <Item termo="XOR (^)">
          OU exclusivo: o bit é 1 quando os operandos são diferentes. Ex.: 10 XOR 12 = 6.
        </Item>
        <Item termo="NOT (~)">
          Inverte todos os bits dentro do tamanho escolhido (operador de um só operando).
        </Item>
        <Item termo="LSH (<<)">
          Desloca os bits para a esquerda, preenchendo com zero. O deslocamento é limitado ao tamanho da palavra.
        </Item>
        <Item termo="RSH (>>)">
          Desloca os bits para a direita, preenchendo com zero. O deslocamento é limitado ao tamanho da palavra.
        </Item>
        <Item termo="+ − × ÷">
          Também funcionam, com arredondamento/estouro dentro do tamanho escolhido.
        </Item>
        <Destaque>
          Pelo teclado, os dígitos válidos dependem da base. Na base HEX, a tecla C insere o dígito hexadecimal C;
          nas outras bases, a tecla C limpa o visor (como o botão C). O botão C da tela sempre limpa.
        </Destaque>
      </Secao>

      <Secao titulo="Datas e Horas">
        <Item termo="Datas · Diferença">
          Informe a data inicial e a final. O resultado traz dias totais, meses totais, anos e a forma real em anos/meses/dias.
        </Item>
        <Item termo="Datas · Somar/Subtrair">
          Informe a data base, a operação, a unidade (dias, meses ou anos) e a quantidade. O resultado mostra a data final e o dia da semana.
        </Item>
        <Item termo="Horas · Diferença">
          Informe hora inicial e final no formato hh:mm:ss. O resultado traz o total em horas, minutos e segundos e no formato hh:mm:ss.
        </Item>
        <Item termo="Horas · Somar/Subtrair">
          Informe a hora base, a operação, a unidade (horas, minutos ou segundos) e a quantidade. Se passar de 24h, o resultado mostra a virada de dias.
        </Item>
        <Item termo="Salvar no histórico">
          Datas, horas e conversões só entram no histórico quando você clica em Salvar no histórico.
        </Item>
      </Secao>

      <Secao
        titulo="Percentual (%) — como funciona"
        descricao="Esta é a parte que mais gera confusão. O símbolo % é um operador pós-fixo: ele apenas divide o número anterior por 100. Ele não sabe qual é o 'valor base' sozinho."
      >
        <p className="text-xs leading-relaxed">
          Na calculadora, <code>%</code> transforma o número imediatamente antes dele em uma fração:
          <code> 5% = 5/100 = 0,05</code>. Por isso os resultados dependem de onde o <code>%</code> aparece:
        </p>
        <Formula>10 × 5% = 10 × 0,05 = 0,50</Formula>
        <Formula>10 + 5% = 10 + 0,05 = 10,05</Formula>
        <Formula>10 − 5% = 10 − 0,05 = 9,95</Formula>
        <p className="text-xs leading-relaxed">
          <strong>Por que 10 + 5% dá 10,05 e não 10,50?</strong> Porque em <code>10 × 5%</code> o 10 é a base
          do percentual (5% de 10 = 0,50). Já em <code>10 + 5%</code> não existe multiplicação: o 5% vira
          simplesmente 0,05 e é somado a 10. O <code>%</code> não "pega 5% de 10" quando está depois de um
          sinal de mais ou de menos.
        </p>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-left text-text-muted">
                <th className="py-1.5 pr-3 font-semibold">Objetivo</th>
                <th className="py-1.5 pr-3 font-semibold">Fórmula correta</th>
                <th className="py-1.5 pr-3 font-semibold">Exemplo (10 e 5%)</th>
                <th className="py-1.5 font-semibold">Resultado</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              <tr className="border-b border-border-subtle/60">
                <td className="py-1.5 pr-3 font-sans">Valor do percentual</td>
                <td className="py-1.5 pr-3">valor × taxa / 100</td>
                <td className="py-1.5 pr-3">10 × 5 / 100</td>
                <td className="py-1.5">0,50</td>
              </tr>
              <tr className="border-b border-border-subtle/60">
                <td className="py-1.5 pr-3 font-sans">Percentual acrescido (aumento)</td>
                <td className="py-1.5 pr-3">valor × (1 + taxa/100)</td>
                <td className="py-1.5 pr-3">10 × (1 + 5/100)</td>
                <td className="py-1.5">10,50</td>
              </tr>
              <tr>
                <td className="py-1.5 pr-3 font-sans">Percentual subtraído (desconto)</td>
                <td className="py-1.5 pr-3">valor × (1 − taxa/100)</td>
                <td className="py-1.5 pr-3">10 × (1 − 5/100)</td>
                <td className="py-1.5">9,50</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs leading-relaxed">
          Equivalentes que dão o mesmo resultado e podem ser digitados na calculadora científica:
        </p>
        <Formula>10 × (1 + 5/100) = 10 × 1,05 = 10,50</Formula>
        <Formula>10 + 10 × 5/100 = 10 + 0,50 = 10,50</Formula>
        <Formula>10 × (1 − 5/100) = 10 × 0,95 = 9,50</Formula>
        <Formula>10 − 10 × 5/100 = 10 − 0,50 = 9,50</Formula>

        <Destaque>
          <strong>Regra prática para financeiro/contabilidade:</strong> sempre parta do valor base e aplique a
          taxa explicitamente. Para aumento use <code>base × (1 + taxa/100)</code>; para desconto use{' '}
          <code>base × (1 − taxa/100)</code>. Evite a notação ambígua <code>base + taxa%</code>, porque
          calculadoras diferentes a interpretam de formas diferentes (científicas costumam tratar % como /100;
          calculadoras comerciais costumam calcular a taxa sobre a base).
        </Destaque>

        <p className="mt-1 text-xs leading-relaxed">
          <strong>Margem × markup:</strong> em contabilidade, margem costuma ser calculada sobre o preço de
          venda: <code>margem% = (preço − custo) / preço × 100</code>. Markup é calculado sobre o custo:{' '}
          <code>markup% = (preço − custo) / custo × 100</code>. São conceitos diferentes de simplesmente
          somar um percentual ao valor.
        </p>
      </Secao>
    </div>
  );
}
