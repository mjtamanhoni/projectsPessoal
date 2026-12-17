package handlers

import (
	"testing"
	"time"
)

func TestCalcularHorasPonto(t *testing.T) {
	entrada := func(dia, hora string, id int) pontoLancamento {
		data, _ := time.Parse("2006-01-02", dia)
		h, _ := time.Parse("15:04", hora)
		return pontoLancamento{ID: id, Data: data, Hora: h, Tipo: "E"}
	}
	saida := func(dia, hora string, id int) pontoLancamento {
		data, _ := time.Parse("2006-01-02", dia)
		h, _ := time.Parse("15:04", hora)
		return pontoLancamento{ID: id, Data: data, Hora: h, Tipo: "S"}
	}

	casos := []struct {
		nome        string
		lancamentos []pontoLancamento
		esperado    float64
	}{
		{
			nome: "dois pares no mesmo dia",
			lancamentos: []pontoLancamento{
				entrada("2026-12-01", "08:00", 1),
				saida("2026-12-01", "12:00", 2),
				entrada("2026-12-01", "13:00", 3),
				saida("2026-12-01", "17:00", 4),
			},
			esperado: 8,
		},
		{
			nome: "periodo que atravessa a meia-noite",
			lancamentos: []pontoLancamento{
				entrada("2026-12-01", "22:00", 1),
				saida("2026-12-01", "02:00", 2),
			},
			esperado: 4,
		},
		{
			nome: "marcacoes fora de ordem",
			lancamentos: []pontoLancamento{
				saida("2026-12-01", "17:00", 2),
				entrada("2026-12-01", "08:00", 1),
			},
			esperado: 9,
		},
		{
			nome: "saida sem entrada e ignorada",
			lancamentos: []pontoLancamento{
				saida("2026-12-01", "12:00", 1),
				entrada("2026-12-01", "13:00", 2),
				saida("2026-12-01", "17:00", 3),
			},
			esperado: 4,
		},
		{
			nome: "entrada sem saida e ignorada",
			lancamentos: []pontoLancamento{
				entrada("2026-12-01", "08:00", 1),
				saida("2026-12-01", "12:00", 2),
				entrada("2026-12-01", "13:00", 3),
			},
			esperado: 4,
		},
		{
			nome: "entradas nao sao pareadas entre dias",
			lancamentos: []pontoLancamento{
				entrada("2026-12-01", "22:00", 1),
				saida("2026-12-02", "02:00", 2),
			},
			esperado: 0,
		},
		{
			nome:        "sem marcacoes",
			lancamentos: nil,
			esperado:    0,
		},
	}

	for _, caso := range casos {
		t.Run(caso.nome, func(t *testing.T) {
			if obtido := calcularHorasPonto(caso.lancamentos); obtido != caso.esperado {
				t.Fatalf("calcularHorasPonto() = %v, esperado %v", obtido, caso.esperado)
			}
		})
	}
}

func TestParesHorasPonto(t *testing.T) {
	entrada := func(dia, hora string, id int) pontoLancamento {
		data, _ := time.Parse("2006-01-02", dia)
		h, _ := time.Parse("15:04", hora)
		return pontoLancamento{ID: id, Data: data, Hora: h, Tipo: "E"}
	}
	saida := func(dia, hora string, id int) pontoLancamento {
		data, _ := time.Parse("2006-01-02", dia)
		h, _ := time.Parse("15:04", hora)
		return pontoLancamento{ID: id, Data: data, Hora: h, Tipo: "S"}
	}

	casos := []struct {
		nome        string
		lancamentos []pontoLancamento
		esperados   [][2]string
	}{
		{
			nome: "dois pares no mesmo dia",
			lancamentos: []pontoLancamento{
				entrada("2026-12-01", "08:00", 1),
				saida("2026-12-01", "12:15", 2),
				entrada("2026-12-01", "13:33", 3),
				saida("2026-12-01", "18:05", 4),
			},
			esperados: [][2]string{{"08:00", "12:15"}, {"13:33", "18:05"}},
		},
		{
			nome: "periodo que atravessa a meia-noite",
			lancamentos: []pontoLancamento{
				entrada("2026-12-01", "22:00", 1),
				saida("2026-12-01", "02:00", 2),
			},
			esperados: [][2]string{{"22:00", "02:00"}},
		},
		{
			nome: "saida sem entrada e ignorada",
			lancamentos: []pontoLancamento{
				saida("2026-12-01", "12:00", 1),
				entrada("2026-12-01", "13:00", 2),
				saida("2026-12-01", "17:00", 3),
			},
			esperados: [][2]string{{"13:00", "17:00"}},
		},
	}

	for _, caso := range casos {
		t.Run(caso.nome, func(t *testing.T) {
			pares := paresHorasPonto(caso.lancamentos)
			if len(pares) != len(caso.esperados) {
				t.Fatalf("paresHorasPonto() retornou %d pares, esperado %d", len(pares), len(caso.esperados))
			}
			for i, esperado := range caso.esperados {
				obtido := [2]string{pares[i].Entrada.Format("15:04"), pares[i].Saida.Format("15:04")}
				if obtido != esperado {
					t.Fatalf("par %d = %v, esperado %v", i, obtido, esperado)
				}
			}
		})
	}
}

func TestArredondarHoraParaMinuto(t *testing.T) {
	casos := []struct {
		nome     string
		entrada  string
		esperado string
	}{
		{"segundos 00 mantem", "13:25:00", "13:25:00"},
		{"segundos 29 desce", "13:25:29", "13:25:00"},
		{"segundos 30 sobe", "13:25:30", "13:26:00"},
		{"segundos 59 sobe", "13:25:59", "13:26:00"},
		{"virada de hora", "13:59:45", "14:00:00"},
		{"virada de dia", "23:59:40", "00:00:00"},
	}
	for _, caso := range casos {
		t.Run(caso.nome, func(t *testing.T) {
			entrada, _ := time.Parse("15:04:05", caso.entrada)
			if obtido := arredondarHoraParaMinuto(entrada).Format("15:04:05"); obtido != caso.esperado {
				t.Fatalf("arredondarHoraParaMinuto(%s) = %s, esperado %s", caso.entrada, obtido, caso.esperado)
			}
		})
	}
}

func TestNormalizarHoraLancamento(t *testing.T) {
	casos := []struct {
		entrada  string
		esperado string
		ok       bool
	}{
		{"13:25", "13:25:00", true},
		{"13:25:29", "13:25:00", true},
		{"13:25:30", "13:26:00", true},
		{" 08:07:31 ", "08:08:00", true},
		{"12:00:00", "12:00:00", true},
		{"invalido", "invalido", false},
	}
	for _, caso := range casos {
		obtido, ok := normalizarHoraLancamento(caso.entrada)
		if ok != caso.ok || obtido != caso.esperado {
			t.Fatalf("normalizarHoraLancamento(%q) = (%q, %v), esperado (%q, %v)",
				caso.entrada, obtido, ok, caso.esperado, caso.ok)
		}
	}
}
