import {
  BookOpen,
  Calculator,
  CalendarDays,
  Cpu,
  Keyboard,
  Percent,
  Sigma,
} from 'lucide-react';
import {
  HelpContent,
  HelpFormula,
  HelpItem,
  HelpKey,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

interface AjudaCalculadoraProps {
  onVoltar: () => void;
}

export function AjudaCalculadora({ onVoltar }: AjudaCalculadoraProps) {
  return (
    <HelpContent>
      <div className="help-hero">
        <div className="flex items-start gap-3">
          <span className="help-hero-icon" aria-hidden="true">
            <Keyboard size={20} />
          </span>
          <div className="min-w-0">
            <h3 className="help-hero-title">Atalhos de teclado</h3>
            <p className="help-hero-text">
              <HelpKey>Enter</HelpKey> ou <HelpKey>=</HelpKey> calcula · <HelpKey>Backspace</HelpKey> apaga o
              último caractere · <HelpKey>C</HelpKey> limpa · <HelpKey>Esc</HelpKey> fecha a ajuda/calculadora ·{' '}
              <HelpKey>Ctrl</HelpKey>+<HelpKey>Alt</HelpKey>+<HelpKey>C</HelpKey> abre a calculadora de dentro de
              qualquer campo.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onVoltar}
          className="btn-primary shrink-0 self-start px-4 py-2 text-sm sm:self-center"
        >
          Voltar
        </button>
      </div>

      <HelpSection
        title="Visão geral das abas"
        description="Cada aba resolve um tipo de cálculo. O histórico é compartilhado e pode ser impresso em PDF."
        icon={<BookOpen size={18} />}
      >
        <HelpItem term="Padrão">
          As quatro operações, parênteses, decimais e sinal. É a calculadora do dia a dia.
        </HelpItem>
        <HelpItem term="Científica">
          Expressões com funções (seno, log, raiz...), potência, fatorial, constantes e ângulo em DEG ou RAD.
        </HelpItem>
        <HelpItem term="Programador">
          Contas com inteiros em HEX, DEC, OCT e BIN, em 8/16/32/64 bits, além de operações bit a bit (AND, OR,
          XOR, NOT e deslocamentos).
        </HelpItem>
        <HelpItem term="Datas">
          Diferença entre duas datas (em dias, meses, anos e anos/meses/dias reais) ou soma/subtração de dias,
          meses ou anos.
        </HelpItem>
        <HelpItem term="Horas">
          Soma e diferença entre dois tempos (mesmo acima de 24h), multiplicação do tempo por um valor
          por hora e ajuste por quantidade de horas, minutos ou segundos.
        </HelpItem>
        <HelpItem term="Conversões">
          Converte comprimento, massa, volume, área, tempo, dados e temperatura.
        </HelpItem>
        <HelpItem term="Histórico">
          Lista dos cálculos salvos, com remoção por item/dia e impressão em PDF.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Calculadora Padrão"
        description="Aceita + − × ÷, parênteses e vírgula decimal. A multiplicação e a divisão são resolvidas antes da soma e da subtração."
        icon={<Calculator size={18} />}
      >
        <HelpFormula>2 + 3 × 4 = 14 · (2 + 3) × 4 = 20</HelpFormula>
        <HelpItem term="C">Limpa todo o visor e o resultado. Também funciona pela tecla física C.</HelpItem>
        <HelpItem term="⌫ (Backspace)">Apaga o último caractere digitado.</HelpItem>
        <HelpItem term="±">Troca o sinal do número/expressão atual.</HelpItem>
        <HelpItem term="=">
          Calcula. Pressionar <strong>=</strong> de novo usa o resultado anterior como base de um novo cálculo;
          operadores continuam a conta e números começam uma conta nova.
        </HelpItem>
        <HelpItem term="Enviar">
          Leva o resultado para o campo do formulário que estava selecionado antes de abrir a calculadora.
        </HelpItem>
        <HelpItem term="Ctrl + Alt + C">
          Abre a calculadora de dentro de qualquer campo de edição, em qualquer página. No Mac, use{' '}
          <HelpKey>⌘</HelpKey> + <HelpKey>Alt</HelpKey> + <HelpKey>C</HelpKey>. O campo em foco é lembrado como
          destino do botão <strong>Enviar</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Calculadora Científica"
        description="Use DEG/RAD para escolher a unidade dos ângulos. A vírgula vale como separador decimal e a multiplicação implícita é aceita: 2π, 2(3+4), 2sin(30)."
        icon={<Sigma size={18} />}
      >
        <HelpItem term="sin(x)">
          <strong>Seno:</strong> razão entre o cateto oposto ao ângulo e a hipotenusa (<code>sin θ = oposto / hipotenusa</code>),
          avaliada em graus (DEG) ou radianos (RAD). No círculo unitário, corresponde à coordenada <code>y</code>{' '}
          do ponto na circunferência e permanece sempre no intervalo <code>[−1, 1]</code>.
        </HelpItem>
        <HelpItem term="cos(x)">
          <strong>Cosseno:</strong> razão entre o cateto adjacente ao ângulo e a hipotenusa
          (<code>cos θ = adjacente / hipotenusa</code>), respeitando o modo DEG ou RAD. No círculo unitário,
          corresponde à coordenada <code>x</code> e assume valores apenas entre <code>[−1, 1]</code>.
        </HelpItem>
        <HelpItem term="tan(x)">
          <strong>Tangente:</strong> razão entre o cateto oposto e o cateto adjacente
          (<code>tan θ = oposto / adjacente = sin θ / cos θ</code>) no modo DEG ou RAD. Pode assumir qualquer
          número real, mas gera erro matemático quando <code>cos θ = 0</code> (como <code>90°</code> e{' '}
          <code>270°</code> em DEG, ou <code>π/2</code> e <code>3π/2</code> em RAD).
        </HelpItem>
        <HelpItem term="asin(x)">
          <strong>Arco seno:</strong> função inversa do seno que retorna o ângulo em DEG ou RAD cujo seno é igual
          a <code>x</code> (<code>arcsin(x) = θ ⇔ sin θ = x</code>). Exige <code>x ∈ [−1, 1]</code> e devolve
          ângulos no intervalo <code>[−90°, 90°]</code> em DEG ou <code>[−π/2, π/2]</code> em RAD.
        </HelpItem>
        <HelpItem term="acos(x)">
          <strong>Arco cosseno:</strong> função inversa do cosseno que retorna o ângulo em DEG ou RAD cujo cosseno
          é igual a <code>x</code> (<code>arccos(x) = θ ⇔ cos θ = x</code>). Aceita apenas <code>x ∈ [−1, 1]</code>{' '}
          e retorna ângulos em <code>[0°, 180°]</code> em DEG ou <code>[0, π]</code> em RAD.
        </HelpItem>
        <HelpItem term="atan(x)">
          <strong>Arco tangente:</strong> função inversa da tangente que retorna o ângulo em DEG ou RAD cuja
          tangente é igual a <code>x</code> (<code>arctan(x) = θ ⇔ tan θ = x</code>). Aceita qualquer número real{' '}
          <code>x</code> e retorna ângulos em <code>(−90°, 90°)</code> em DEG ou <code>(−π/2, π/2)</code> em RAD.
        </HelpItem>
        <HelpItem term="log(x)">
          <strong>Logaritmo decimal:</strong> logaritmo na base 10 (<code>log₁₀(x) = y ⇔ 10^y = x</code>),
          definido apenas para <code>x &gt; 0</code>. Ex.: <code>log(100) = 2</code>, enquanto zero ou valores
          negativos geram erro de domínio.
        </HelpItem>
        <HelpItem term="ln(x)">
          <strong>Logaritmo natural:</strong> logaritmo na base <code>e ≈ 2,71828</code>
          (<code>ln(x) = y ⇔ e^y = x</code>), válido apenas para <code>x &gt; 0</code>. Indica a qual potência o
          número de Euler deve ser elevado para resultar em <code>x</code>, com <code>ln(1) = 0</code> e{' '}
          <code>ln(e) = 1</code>.
        </HelpItem>
        <HelpItem term="sqrt(x) / raiz(x) / √">
          <strong>Raiz quadrada:</strong> calcula o valor não negativo que, multiplicado por si mesmo, resulta em{' '}
          <code>x</code> (<code>√x ≥ 0</code>), exigindo <code>x ≥ 0</code> nos números reais. Pressionar a tecla{' '}
          <code>√</code> insere <code>sqrt(</code>, e números negativos geram erro matemático.
        </HelpItem>
        <HelpItem term="cbrt(x)">
          <strong>Raiz cúbica:</strong> calcula o número real cujo cubo é igual a <code>x</code>
          (<code>∛x = y ⇔ y^3 = x</code>). Diferente da raiz quadrada, aceita números positivos, zero e negativos
          (ex.: <code>cbrt(−8) = −2</code>).
        </HelpItem>
        <HelpItem term="abs(x)">
          <strong>Valor absoluto / módulo:</strong> retorna a magnitude de <code>x</code> sem sinal
          (<code>|x|</code>), mantendo valores não negativos e invertendo o sinal de valores negativos (ex.:{' '}
          <code>|−7,5| = 7,5</code>). Corresponde à distância de <code>x</code> até a origem zero na reta
          numérica.
        </HelpItem>
        <HelpItem term="exp(x)">
          <strong>Exponencial natural:</strong> calcula o número de Euler elevado a <code>x</code>
          (<code>e^x</code>, onde <code>e ≈ 2,718281828</code>). Cresce rapidamente para valores positivos de{' '}
          <code>x</code> e tende a zero (sem nunca tocar zero) quando <code>x</code> assume valores negativos
          muito grandes.
        </HelpItem>
        <HelpItem term="x^y">
          <strong>Potenciação:</strong> eleva a base <code>x</code> ao expoente <code>y</code> (<code>x^y</code>).
          A expressão é associativa à direita, o que significa que <code>2^3^2</code> é avaliado de cima para
          baixo como <code>2^(3^2) = 2^9 = 512</code>, e não <code>(2^3)^2 = 64</code>.
        </HelpItem>
        <HelpItem term="x!">
          <strong>Fatorial:</strong> multiplica todos os inteiros positivos de 1 até <code>x</code>
          (<code>n! = n × (n − 1) × … × 1</code>), com definição padrão <code>0! = 1</code>. Funciona para
          inteiros de 0 a 170 (ex.: <code>5! = 120</code>); valores acima de 170 excedem o limite numérico padrão
          e causam estouro (overflow).
        </HelpItem>
        <HelpItem term="π · e">
          <strong>Constantes matemáticas:</strong> representam o número irracional <code>π ≈ 3,14159265…</code>{' '}
          (razão entre o perímetro e o diâmetro de uma circunferência) e a constante de Euler{' '}
          <code>e ≈ 2,71828182…</code> (base dos logaritmos naturais e crescimento contínuo). Podem entrar
          diretamente em multiplicações implícitas como <code>2π</code>.
        </HelpItem>
        <HelpItem term="x%">
          <strong>Percentual pós-fixo:</strong> operador que divide por 100 o número imediatamente anterior na
          expressão (<code>x/100</code>). Ex.: <code>50%</code> equivale a <code>0,5</code>, permitindo aplicar
          frações centesimais diretamente no fluxo da conta.
        </HelpItem>
        <HelpNote>
          A tecla C do teclado físico limpa todo o cálculo do visor. Use os botões para inserir as funções
          (sin, cos, tan, asin, acos, atan, log, ln, √, ∛, abs, exp, x^y, x!, π, e, %).
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Calculadora Programador"
        description="Trabalha com números inteiros dentro do tamanho escolhido. Ao estourar o tamanho, o valor dá a volta (complemento de dois)."
        icon={<Cpu size={18} />}
        tone="neutral"
      >
        <p>
          A tabela de conversão da calculadora ilustra como o mesmo padrão de bits muda de leitura entre binário,
          hexadecimal, decimal sem sinal e decimal em complemento de dois quando o bit mais significativo passa
          a indicar sinal negativo.
        </p>
        <HelpItem term="HEX · DEC · OCT · BIN">
          <strong>Bases numéricas:</strong> alternam e exibem o mesmo número inteiro nas bases 16 (hexadecimal,
          dígitos 0–9 e A–F), 10 (decimal), 8 (octal, dígitos 0–7) e 2 (binário, dígitos 0 e 1). Selecionar uma
          base permite visualizar ou digitar o valor naquela representação mantendo a equivalência numérica.
        </HelpItem>
        <HelpItem term="QWORD · DWORD · WORD · BYTE">
          <strong>Largura em bits:</strong> fixam o tamanho do registrador inteiro em 64 bits (QWORD), 32 bits
          (DWORD), 16 bits (WORD) ou 8 bits (BYTE). Em DEC, o valor é interpretado com sinal em complemento de
          dois; em HEX, OCT e BIN, os bits são mascarados dentro da largura escolhida e qualquer estouro dá a
          volta pelo complemento de dois.
        </HelpItem>
        <HelpItem term="AND (&)">
          <strong>E bit a bit:</strong> compara cada posição binária de dois operandos e produz <code>1</code>{' '}
          apenas quando ambos os bits são <code>1</code> (caso contrário, produz <code>0</code>). Ex.:{' '}
          <code>10 AND 12 = 8</code> (<code>1010</code> em binário com <code>1100</code> resulta em{' '}
          <code>1000</code>).
        </HelpItem>
        <HelpItem term="OR (|)">
          <strong>OU bit a bit:</strong> compara dois operandos posição por posição e produz <code>1</code>{' '}
          sempre que pelo menos um dos bits for <code>1</code> (produzindo <code>0</code> apenas quando ambos
          são <code>0</code>). Ex.: <code>10 OR 12 = 14</code> (<code>1010</code> com <code>1100</code> resulta
          em <code>1110</code>).
        </HelpItem>
        <HelpItem term="XOR (^)">
          <strong>OU exclusivo:</strong> resulta em <code>1</code> quando os bits correspondentes dos dois
          operandos são diferentes, e em <code>0</code> quando são iguais. Ex.: <code>10 XOR 12 = 6</code>
          (<code>1010</code> com <code>1100</code> resulta em <code>0110</code>).
        </HelpItem>
        <HelpItem term="NOT (~)">
          <strong>Inversão:</strong> operador unário que inverte cada bit do operando dentro da largura de bits
          ativa (<code>0</code> vira <code>1</code> e <code>1</code> vira <code>0</code>). Em complemento de
          dois, inverter todos os bits e somar <code>1</code> equivale a negar o sinal; isoladamente,{' '}
          <code>~x</code> altera todos os bits visíveis no tamanho escolhido (BYTE, WORD, DWORD ou QWORD).
        </HelpItem>
        <HelpItem term="LSH (<<)">
          <strong>Deslocamento à esquerda:</strong> move todos os bits de um valor para a esquerda por um número
          de posições especificado e preenche os bits vagos à direita com <code>0</code>. O deslocamento é
          limitado ao tamanho da palavra escolhida e cada passo à esquerda equivale a multiplicar por{' '}
          <code>2</code> até ocorrer estouro de bits.
        </HelpItem>
        <HelpItem term="RSH (>>)">
          <strong>Deslocamento à direita:</strong> move todos os bits de um valor para a direita por um número de
          posições especificado e preenche os bits vagos à esquerda com <code>0</code>. O deslocamento é limitado
          ao tamanho da palavra e cada passo à direita equivale a uma divisão inteira por <code>2</code> para
          valores não negativos.
        </HelpItem>
        <HelpItem term="+ − × ÷">
          <strong>Aritmética:</strong> também funciona, com arredondamento/estouro dentro do tamanho escolhido.
        </HelpItem>
        <HelpNote>
          A tecla C do teclado físico sempre limpa o visor. Para digitar o dígito hexadecimal C, use o botão C
          da tela quando a base HEX estiver ativa. Os demais dígitos seguem a base escolhida.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Datas e Horas"
        description="Compare datas e horários ou some/subtraia dias, meses, anos, horas, minutos e segundos, com virada de dia."
        icon={<CalendarDays size={18} />}
      >
        <HelpItem term="Datas · Diferença">
          Informe a data inicial e a final. O resultado traz dias totais, meses totais, anos e a forma real em
          anos/meses/dias.
        </HelpItem>
        <HelpItem term="Datas · Somar/Subtrair">
          Informe a data base, a operação, a unidade (dias, meses ou anos) e a quantidade. O resultado mostra a
          data final e o dia da semana.
        </HelpItem>
        <HelpItem term="Horas · Somar">
          Informe Tempo 1 e Tempo 2 no formato hh:mm:ss. As horas podem passar de 24. Ex.:{' '}
          <code>25:41:24 + 27:48:00 = 53:29:24</code>.
        </HelpItem>
        <HelpItem term="Horas · Diferença">
          Subtrai o Tempo 2 do Tempo 1, também com horas acima de 24. Ex.:{' '}
          <code>210:10:12 − 182:22:12 = 27:48:00</code>.
        </HelpItem>
        <HelpItem term="Horas · × Valor">
          Multiplica o tempo pelo valor de uma hora. Ex.: <code>53:29:24 × R$ 32,90 = R$ 1.759,82</code>.
          O resultado pode ser enviado para um campo de valor.
        </HelpItem>
        <HelpItem term="Horas · Quantidade">
          Informe a hora base, a operação, a unidade (horas, minutos ou segundos) e a quantidade. Se passar de
          24h, o resultado mostra a virada de dias.
        </HelpItem>
        <HelpItem term="Salvar no histórico">
          Datas, horas e conversões só entram no histórico quando você clica em Salvar no histórico.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Percentual (%) — como funciona"
        description="Esta é a parte que mais gera confusão. O símbolo % é um operador pós-fixo: ele apenas divide o número anterior por 100. Ele não sabe qual é o 'valor base' sozinho."
        icon={<Percent size={18} />}
        tone="danger"
      >
        <p>
          Na calculadora, <code>%</code> transforma o número imediatamente antes dele em uma fração:{' '}
          <code>5% = 5/100 = 0,05</code>. Por isso os resultados dependem de onde o <code>%</code> aparece:
        </p>
        <HelpFormula>10 × 5% = 10 × 0,05 = 0,50</HelpFormula>
        <HelpFormula>10 + 5% = 10 + 0,05 = 10,05</HelpFormula>
        <HelpFormula>10 − 5% = 10 − 0,05 = 9,95</HelpFormula>
        <p>
          <strong>Por que 10 + 5% dá 10,05 e não 10,50?</strong> Porque em <code>10 × 5%</code> o 10 é a base
          do percentual (5% de 10 = 0,50). Já em <code>10 + 5%</code> não existe multiplicação: o 5% vira
          simplesmente 0,05 e é somado a 10. O <code>%</code> não "pega 5% de 10" quando está depois de um
          sinal de mais ou de menos.
        </p>

        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Objetivo</th>
              <th scope="col">Fórmula correta</th>
              <th scope="col">Exemplo (10 e 5%)</th>
              <th scope="col">Resultado</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            <tr>
              <td>Valor do percentual</td>
              <td>valor × taxa / 100</td>
              <td>10 × 5 / 100</td>
              <td>0,50</td>
            </tr>
            <tr>
              <td>Percentual acrescido (aumento)</td>
              <td>valor × (1 + taxa/100)</td>
              <td>10 × (1 + 5/100)</td>
              <td>10,50</td>
            </tr>
            <tr>
              <td>Percentual subtraído (desconto)</td>
              <td>valor × (1 − taxa/100)</td>
              <td>10 × (1 − 5/100)</td>
              <td>9,50</td>
            </tr>
          </tbody>
        </HelpTable>

        <p>Equivalentes que dão o mesmo resultado e podem ser digitados na calculadora científica:</p>
        <HelpFormula>10 × (1 + 5/100) = 10 × 1,05 = 10,50</HelpFormula>
        <HelpFormula>10 + 10 × 5/100 = 10 + 0,50 = 10,50</HelpFormula>
        <HelpFormula>10 × (1 − 5/100) = 10 × 0,95 = 9,50</HelpFormula>
        <HelpFormula>10 − 10 × 5/100 = 10 − 0,50 = 9,50</HelpFormula>

        <HelpNote>
          <strong>Regra prática para financeiro/contabilidade:</strong> sempre parta do valor base e aplique a
          taxa explicitamente. Para aumento use <code>base × (1 + taxa/100)</code>; para desconto use{' '}
          <code>base × (1 − taxa/100)</code>. Evite a notação ambígua <code>base + taxa%</code>, porque
          calculadoras diferentes a interpretam de formas diferentes (científicas costumam tratar % como /100;
          calculadoras comerciais costumam calcular a taxa sobre a base).
        </HelpNote>

        <p>
          <strong>Margem × markup:</strong> em contabilidade, margem costuma ser calculada sobre o preço de
          venda: <code>margem% = (preço − custo) / preço × 100</code>. Markup é calculado sobre o custo:{' '}
          <code>markup% = (preço − custo) / custo × 100</code>. São conceitos diferentes de simplesmente
          somar um percentual ao valor.
        </p>
      </HelpSection>
    </HelpContent>
  );
}
