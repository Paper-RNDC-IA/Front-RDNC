import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';

import { enviarValoracion } from '../../services/ai-chat.service';
import type { MotivoValoracion } from '../../services/ai-chat.service';

const MOTIVOS: { valor: MotivoValoracion; texto: string }[] = [
  { valor: 'cifra_incorrecta', texto: 'La cifra es incorrecta' },
  { valor: 'no_respondio', texto: 'No respondió lo que pregunté' },
  { valor: 'no_entendio', texto: 'No entendió la pregunta' },
  { valor: 'fuera_de_alcance', texto: 'Está fuera de lo que puede responder' },
  { valor: 'otro', texto: 'Otro motivo' },
];

const caja: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 6,
  marginTop: 6,
  fontSize: 12,
};

const boton: CSSProperties = {
  border: '1px solid #cbd5e1',
  borderRadius: 999,
  background: '#ffffff',
  color: '#334155',
  padding: '3px 10px',
  fontSize: 12,
  cursor: 'pointer',
};

const marcado: CSSProperties = { ...boton, borderColor: '#ea580c', color: '#ea580c' };

const campo: CSSProperties = {
  width: '100%',
  border: '1px solid #cbd5e1',
  borderRadius: 8,
  background: '#ffffff',
  color: '#334155',
  padding: '4px 8px',
  fontSize: 12,
};

export function ValoracionRespuesta({ turnoId }: { turnoId: string }): JSX.Element {
  const [valor, setValor] = useState<1 | -1 | null>(null);
  const [motivo, setMotivo] = useState<MotivoValoracion>('cifra_incorrecta');
  const [comentario, setComentario] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [fallo, setFallo] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (valor === -1) formulario.current?.scrollIntoView({ block: 'nearest' });
  }, [valor]);

  const enviar = async (nuevo: 1 | -1) => {
    setEnviando(true);
    setFallo(false);
    try {
      await enviarValoracion(
        turnoId,
        nuevo,
        nuevo === -1 ? motivo : undefined,
        nuevo === -1 ? comentario : undefined,
      );
      setValor(nuevo);
      setEnviado(true);
    } catch {
      setFallo(true);
    } finally {
      setEnviando(false);
    }
  };

  if (enviado) {
    return (
      <p style={caja} role="status">
        {valor === 1 ? '¡Gracias por tu opinión!' : 'Gracias, lo revisaremos.'}
      </p>
    );
  }

  return (
    <div style={caja}>
      <button type="button" style={boton} disabled={enviando} onClick={() => void enviar(1)}>
        👍 Útil
      </button>
      <button
        type="button"
        style={valor === -1 ? marcado : boton}
        aria-expanded={valor === -1}
        disabled={enviando}
        onClick={() => setValor(valor === -1 ? null : -1)}
      >
        👎 No útil
      </button>
      {valor === -1 ? (
        <form
          ref={formulario}
          style={{ ...caja, width: '100%', marginTop: 0 }}
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            void enviar(-1);
          }}
        >
          <select
            style={campo}
            value={motivo}
            aria-label="Motivo"
            onChange={(e) => setMotivo(e.target.value as MotivoValoracion)}
          >
            {MOTIVOS.map((m) => (
              <option key={m.valor} value={m.valor}>
                {m.texto}
              </option>
            ))}
          </select>
          <input
            style={campo}
            value={comentario}
            maxLength={500}
            aria-label="Comentario opcional"
            placeholder="Comentario (opcional, sin datos personales)"
            onChange={(e) => setComentario(e.target.value)}
          />
          <button type="submit" style={marcado} disabled={enviando}>
            Enviar opinión
          </button>
        </form>
      ) : null}
      {fallo ? (
        <span role="alert" style={{ color: '#b91c1c' }}>
          No se pudo enviar, intenta de nuevo.
        </span>
      ) : null}
    </div>
  );
}
