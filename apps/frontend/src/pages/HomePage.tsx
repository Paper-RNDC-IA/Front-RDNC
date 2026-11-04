import { Link } from 'react-router-dom';

const problems = [
  {
    title: 'Un dato abierto difícil de usar',
    description:
      'El Registro Nacional de Despachos de Carga (RNDC) se publica como archivos mensuales agregados, con nombres de municipio que requieren depuración. Una fila no es un viaje: cada una agrupa varios. Contar filas distorsiona los resultados.',
  },
  {
    title: 'Empresas sin dónde analizar su propia operación',
    description:
      'Cada empresa tiene sus archivos de GPS y de despachos, pero no una herramienta que los convierta en rutas, paradas, eventos críticos y origen–destino, sin mezclarlos con los de otras empresas.',
  },
  {
    title: 'Una IA que no puede inventar cifras',
    description:
      'Preguntarle a un modelo de lenguaje por una cifra es riesgoso. Aquí cada número de la respuesta se verifica contra los datos y, si no se puede respaldar, el asistente se abstiene.',
  },
];

const modules = [
  {
    to: '/app/estadisticas',
    title: 'Estadísticas',
    description: 'Viajes, toneladas y calidad del dato 2022–2026. Distingue registros de viajes.',
  },
  {
    to: '/app/geografia',
    title: 'Geografía',
    description: 'Mapa por departamento de producción y demanda de carga.',
  },
  {
    to: '/app/manifiestos',
    title: 'Manifiestos y corredores',
    description: 'Rutas origen–destino, mercancías y comparación interanual.',
  },
  {
    to: '/app/telemetria',
    title: 'Telemetría GPS',
    description: 'Distancia, velocidad, paradas, viajes y eventos críticos por vehículo.',
  },
  {
    to: '/login',
    title: 'Portal privado y asistente',
    description:
      'Cada empresa carga su GPS o sus archivos RNDC y consulta a un asistente que verifica sus cifras.',
  },
];

export function HomePage(): JSX.Element {
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#101828]">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-5 lg:px-10 lg:pt-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#e5e7eb] bg-white px-5 py-4 shadow-card">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.025em] text-[#4a5565]">
              TransData RNDC
            </p>
            <h1 className="mt-1 text-xl font-medium tracking-tight">
              Plataforma inteligente para el RNDC
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg border border-[#d4d4d4] bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.025em] text-[#364153] hover:bg-[#f5f5f5]"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/app/estadisticas"
              className="rounded-lg bg-[#e42b0c] px-5 py-3 text-xs font-semibold uppercase tracking-[0.025em] text-white shadow-card hover:opacity-90"
            >
              Ver estadísticas
            </Link>
          </div>
        </header>

        <section className="rounded-lg border border-[#e5e7eb] bg-white p-8 shadow-card md:p-12">
          <p className="text-xs font-medium uppercase tracking-[0.025em] text-[#4a5565]">
            Registro Nacional de Despachos de Carga · Colombia
          </p>
          <h2 className="mt-3 max-w-4xl text-4xl font-light leading-[1.1] tracking-[-0.03em] md:text-5xl">
            Los datos del transporte de carga de Colombia, listos para consultar y respondidos sin
            inventar cifras.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#4a5565]">
            TransData depura y organiza los datos abiertos del RNDC, ofrece a cada empresa un portal
            privado para analizar sus archivos de GPS y de despachos, y un asistente de IA que solo
            responde lo que puede verificar.
          </p>
        </section>

        <h3 className="mb-4 mt-12 text-2xl font-normal tracking-tight">El problema que resuelve</h3>
        <section className="grid gap-4 md:grid-cols-3">
          {problems.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-card"
            >
              <h4 className="text-lg font-medium tracking-tight">{item.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-[#4a5565]">{item.description}</p>
            </article>
          ))}
        </section>

        <h3 className="mb-4 mt-12 text-2xl font-normal tracking-tight">Qué encuentra aquí</h3>
        <section className="grid gap-4 md:grid-cols-3">
          {modules.map((m) => (
            <Link
              key={m.to}
              to={m.to}
              className="rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-card transition-shadow hover:shadow-lift"
            >
              <h4 className="text-lg font-medium tracking-tight">{m.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-[#4a5565]">{m.description}</p>
            </Link>
          ))}
        </section>

        <section className="mt-8 rounded-lg border border-[#e5e7eb] bg-white p-6 shadow-card">
          <h4 className="text-lg font-medium tracking-tight">Qué no es</h4>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#4a5565]">
            <li>
              El RNDC público es agregado y anónimo: no permite análisis por empresa ni por
              vehículo.
            </li>
            <li>
              El asistente no inventa cifras: si no puede respaldarlas con los datos, lo dice y no
              responde.
            </li>
            <li>No es una fuente oficial: los datos son los publicados por el RNDC, depurados.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
