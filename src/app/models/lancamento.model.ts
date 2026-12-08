export interface LancamentoRequest {
  descricao: string;
  valor: number;
  dataLancamento: string; // yyyy-MM-dd
  observacao: string | null;
  categoriaId: number;
}

export interface LancamentoResponse extends LancamentoRequest {
  id: number;
  categoriaDescricao: string;
  usuarioId: number;
}

// Adicionando a interface que está causando o erro no terminal
export interface LancamentoLista {
  id: number;
  descricao: string;
  valor: number;
  dataLancamento: string;
  observacao: string | null;
  categoriaId: number;
  categoriaDescricao: string;
  usuarioId?: number; // Adicionado como opcional para resolver o erro
}