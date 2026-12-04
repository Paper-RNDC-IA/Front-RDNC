import { httpRequest } from './http';

export type AiChatRole = 'user' | 'assistant' | 'system';

export type AiChatMessage = {
  role: AiChatRole;
  content: string;
};

export type AiChatChartPoint = {
  label: string;
  value: number;
};

export type AiChatChart = {
  chart_type: 'bar' | 'line';
  title: string;
  distance: AiChatChartPoint[];
  speed: AiChatChartPoint[];
};

export type AiChatResult = {
  text: string;
  chart: AiChatChart | null;
  turnoId: string | null;
};

export async function sendAiChat(messages: AiChatMessage[]): Promise<AiChatResult> {
  const data = await httpRequest<{
    response?: string;
    chart?: AiChatChart | null;
    turno_id?: string;
  }>(
    '/api/ai/chat',
    {
      method: 'POST',
      body: JSON.stringify({ messages }),
    },
    { timeoutMs: 60000 },
  );

  if (!data.response) throw new Error('La respuesta del asistente llegó vacía.');
  return { text: data.response, chart: data.chart ?? null, turnoId: data.turno_id ?? null };
}

export type MotivoValoracion =
  | 'cifra_incorrecta'
  | 'no_respondio'
  | 'no_entendio'
  | 'fuera_de_alcance'
  | 'otro';

export async function enviarValoracion(
  turnoId: string,
  valor: 1 | -1,
  motivo?: MotivoValoracion,
  comentario?: string,
): Promise<void> {
  await httpRequest('/api/ai/valoracion', {
    method: 'POST',
    body: JSON.stringify({ turno_id: turnoId, valor, motivo, comentario }),
  });
}

export type AiChatHistoryEntry = {
  role: AiChatRole;
  content: string;
  chart: AiChatChart | null;
  created_at: string | null;
};

export async function getAiChatHistory(): Promise<AiChatHistoryEntry[]> {
  return httpRequest<AiChatHistoryEntry[]>('/api/ai/chat/history', { method: 'GET' });
}
