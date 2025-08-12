import React, { useMemo, useState } from "react";

const Mobile = ({ children }) => (
  <div className="mx-auto my-6 w-[380px] max-w-full rounded-[2rem] bg-slate-50 shadow-xl ring-1 ring-slate-200">
    <div className="h-10 rounded-t-[2rem] bg-slate-200/70" />
    <div className="px-4 pb-6">{children}</div>
  </div>
);

const SectionTitle = ({ overline, title, subtitle }) => (
  <div className="mt-4 mb-2">
    {overline && (
      <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">{overline}</p>
    )}
    <h2 className="text-xl font-bold text-slate-900">{title}</h2>
    {subtitle && <p className="text-sm text-slate-600">{subtitle}</p>}
  </div>
);

const Card = ({ children, onClick }) => (
  <div
    onClick={onClick}
    className={`rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${
      onClick ? "cursor-pointer transition hover:shadow-md" : ""
    }`}
  >
    {children}
  </div>
);

const Pill = ({ children }) => (
  <span className="rounded-full bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 ring-1 ring-sky-200">
    {children}
  </span>
);

const Btn = ({ children, onClick, variant = "primary", className = "" }) => {
  const base =
    "w-full rounded-xl px-4 py-3 text-center text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2";
  const styles = {
    primary:
      "bg-sky-600 text-white hover:bg-sky-700 focus:ring-sky-600 disabled:bg-sky-300",
    ghost:
      "bg-white text-slate-900 ring-1 ring-slate-300 hover:bg-slate-50 focus:ring-slate-400",
    subtle:
      "bg-sky-50 text-sky-800 ring-1 ring-sky-200 hover:bg-sky-100 focus:ring-sky-300",
  };
  return (
    <button onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Input = ({ label, placeholder, type = "text" }) => (
  <label className="block">
    <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
    />
  </label>
);

const Toggle = ({ label, checked, onChange }) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-sm text-slate-700">{label}</span>
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
        checked ? "bg-sky-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
          checked ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  </div>
);

const Icon = ({ name, className = "h-5 w-5" }) => {
  const map = {
    home: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z" />
      </svg>
    ),
    route: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 24a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM7 6h5a5 5 0 0 1 5 5v6a3 3 0 0 0 3 3h3" />
      </svg>
    ),
    bus: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3h14a2 2 0 0 1 2 2v9c0 1.1-.9 2-2 2v3a1 1 0 0 1-1 1h-2v-4H8v4H6a1 1 0 0 1-1-1v-3c-1.1 0-2-.9-2-2V5a2 2 0 0 1 2-2Zm2 3v5h10V6H7Z" />
      </svg>
    ),
    taxi: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 10h10l2 5v6a1 1 0 0 1-1 1h-1l-1-2H8l-1 2H6a1 1 0 0 1-1-1v-6l2-5Zm3-7h4l1 3H9l1-3Z" />
      </svg>
    ),
    heart: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21s-7-4.35-9.33-8.18A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.33 6.82C19 16.65 12 21 12 21Z" />
      </svg>
    ),
    alert: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M1 21h22L12 2 1 21Zm12-3h-2v2h2v-2Zm0-8h-2v6h2v-6Z" />
      </svg>
    ),
    user: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5C21 16.5 17 14 12 14Z" />
      </svg>
    ),
    check: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4Z" />
      </svg>
    ),
    send: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="m2 21 20-9L2 3v7l14 2-14 2v7Z" />
      </svg>
    ),
    info: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 15h-2v-6h2Zm0-8h-2V7h2Z" />
      </svg>
    ),
  };
  return map[name] ?? null;
};

const Header = ({ onGoHome }) => (
  <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center justify-between bg-gradient-to-r from-sky-600 to-sky-700 px-4 py-4 text-white">
    <div onClick={onGoHome} className="flex cursor-pointer items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
        <span className="text-lg font-extrabold tracking-tight">A</span>
      </div>
      <div className="leading-tight">
        <div className="text-sm font-bold tracking-widest">AMORE</div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-sky-100">Ayuda a la MOvilidad REducida</div>
      </div>
    </div>
    <div className="flex items-center gap-3 text-sky-100">
      <span className="rounded-full bg-sky-50/20 px-2 py-0.5 text-xs font-medium ring-1 ring-white/20">
        Red ecosistémica
      </span>
    </div>
  </div>
);

const BottomNav = ({ current, setCurrent }) => {
  const items = [
    { id: "home", label: "Inicio", icon: "home" },
    { id: "ruteo", label: "Ruteo", icon: "route" },
    { id: "colectivo", label: "Colectivo", icon: "bus" },
    { id: "taxis", label: "Taxis", icon: "taxi" },
    { id: "solidaridad", label: "Solid", icon: "heart" },
  ];
  return (
    <div className="sticky bottom-0 -mx-4 mt-4 grid grid-cols-5 gap-1 border-t border-slate-200 bg-white/70 px-1 py-2 backdrop-blur">
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => setCurrent(it.id)}
          className={`flex flex-col items-center rounded-xl px-2 py-1 text-[11px] ${
            current === it.id ? "text-sky-700" : "text-slate-500"
          }`}
        >
          <Icon name={it.icon} className="h-5 w-5" />
          <span className="mt-1 font-medium">{it.label}</span>
        </button>
      ))}
    </div>
  );
};

function Login({ onLogin, goSignup }) {
  return (
    <div className="space-y-4">
      <SectionTitle overline="Bienvenido" title="Inicia sesión" subtitle="Accedé a todos los módulos de AMORE" />
      <Card>
        <div className="space-y-3">
          <Input label="Correo" placeholder="tucorreo@ejemplo.com" type="email" />
          <Input label="Contraseña" placeholder="••••••••" type="password" />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300" /> Recuérdame
            </label>
            <button className="text-xs font-semibold text-sky-700">Olvidé mi contraseña</button>
          </div>
          <Btn onClick={onLogin}>Ingresar</Btn>
          <Btn onClick={goSignup} variant="ghost">Crear cuenta</Btn>
        </div>
      </Card>
      <Card>
        <div className="flex items-start gap-3 text-sm text-slate-600">
          <Icon name="info" className="mt-0.5 h-5 w-5 text-sky-600" />
          <p>
            También podés acceder con tu <strong>ID Uruguay</strong> cuando esté disponible la autenticación estatal.
          </p>
        </div>
      </Card>
    </div>
  );
}

function Signup({ onDone }) {
  const [prefs, setPrefs] = useState({ pisoBajo: true, elevador: true, rampas: true });
  return (
    <div className="space-y-4">
      <SectionTitle overline="Crear cuenta" title="Tus datos y preferencias" subtitle="Personalizá la accesibilidad" />
      <Card>
        <div className="space-y-3">
          <Input label="Nombre" placeholder="Nombre y apellido" />
          <Input label="Correo" placeholder="tucorreo@ejemplo.com" type="email" />
          <Input label="Contraseña" placeholder="••••••••" type="password" />
        </div>
      </Card>
      <Card>
        <p className="mb-2 text-sm font-semibold text-slate-700">Preferencias de accesibilidad</p>
        <Toggle label="Priorizar piso bajo" checked={prefs.pisoBajo} onChange={(v)=>setPrefs({...prefs, pisoBajo:v})} />
        <Toggle label="Necesito elevador o rampa" checked={prefs.elevador} onChange={(v)=>setPrefs({...prefs, elevador:v})} />
        <Toggle label="Evitar pendientes pronunciadas" checked={prefs.rampas} onChange={(v)=>setPrefs({...prefs, rampas:v})} />
      </Card>
      <Btn onClick={onDone}>Crear mi cuenta</Btn>
    </div>
  );
}

function Home({ go }) {
  const modules = [
    {
      id: "ruteo",
      title: "Ruteo para movilidad activa",
      desc:
        "Encontrá el camino más amigable entre origen y destino, priorizando rampas, veredas accesibles y cruces seguros.",
      chip: "Módulo 1",
      icon: "route",
    },
    {
      id: "colectivo",
      title: "Transporte público colectivo",
      desc:
        "Mirá el arribo en tiempo real, accesibilidad de la parada y del bus (piso bajo, elevador) y nivel de ocupación.",
      chip: "Módulo 3",
      icon: "bus",
    },
    {
      id: "mides",
      title: "Transporte accesible (MIDES)",
      desc: "Agendá viajes con el servicio accesible: fecha, hora, origen y destino, con confirmación.",
      chip: "Módulo 2",
      icon: "check",
    },
    {
      id: "taxis",
      title: "Taxis y apps",
      desc: "Pedí un taxi accesible o vehículo por app y recibí datos del conductor, patente y ETA.",
      chip: "Módulo 4",
      icon: "taxi",
    },
    {
      id: "solidaridad",
      title: "Red de solidaridad",
      desc:
        "Solicitá/Ofrecé ayuda comunitaria para trayectos que no cubren los servicios formales, con sistema de reputación.",
      chip: "Módulo 5",
      icon: "heart",
    },
  ];
  return (
    <div className="space-y-3">
      <SectionTitle overline="Inicio" title="¿Qué necesitás hoy?" subtitle="Todo en una sola app" />
      {modules.map((m) => (
        <Card key={m.id} onClick={() => go(m.id)}>
          <div className="flex items-start gap-3">
            <div className="mt-0.5">
              <Icon name={m.icon} className="h-6 w-6 text-sky-700" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">{m.title}</h3>
                <Pill>{m.chip}</Pill>
              </div>
              <p className="mt-1 text-sm text-slate-600">{m.desc}</p>
            </div>
          </div>
        </Card>
      ))}
      <Card onClick={() => go("reclamos")}> 
        <div className="flex items-center gap-3">
          <Icon name="alert" className="h-6 w-6 text-amber-600" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Hacer un reclamo</p>
            <p className="text-sm text-slate-600">Si el bus no paró o la rampa/elevador no funcionó.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Ruteo() {
  return (
    <div className="space-y-3">
      <SectionTitle overline="Módulo 1" title="Ruteo accesible" subtitle="Ruta más amigable, no solo la más corta" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <Input label="Origen" placeholder="Mi ubicación actual" />
          <Input label="Destino" placeholder="Dirección o lugar" />
          <div className="grid grid-cols-2 gap-2">
            <Btn variant="ghost">Opciones de accesibilidad</Btn>
            <Btn>Calcular ruta</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <div className="space-y-2 text-sm text-slate-700">
          <p className="font-semibold">Resumen de ruta (ejemplo)</p>
          <ul className="list-inside list-disc">
            <li>Distancia: 1,8 km • Tiempo estimado: 14 min</li>
            <li>Rampas confirmadas: 6 • Pendientes fuertes evitadas</li>
            <li>Cruces semaforizados accesibles: 3</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}

function Colectivo({ goReclamo }) {
  return (
    <div className="space-y-3">
      <SectionTitle overline="Módulo 3" title="Transporte colectivo" subtitle="Tiempo real y accesibilidad" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <Input label="Parada" placeholder="Ej. 1234 - 18 de Julio y Río Branco" />
          <Input label="Línea" placeholder="Ej. 121 / D1" />
          <Btn variant="ghost">Ver paradas accesibles cercanas</Btn>
        </div>
      </Card>
      <Card>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900">Línea 121 • ETA 4 min</p>
              <p className="text-slate-600">Unidad: 121-345 • Ocupación: Media</p>
            </div>
            <Pill>Piso bajo</Pill>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-slate-700">Parada con rampa y refugio</p>
            <Pill>Accesible</Pill>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Btn variant="subtle" onClick={goReclamo}>No me paró</Btn>
            <Btn variant="subtle" onClick={goReclamo}>Rampa no funcionó</Btn>
          </div>
        </div>
      </Card>
    </div>
  );
}

function MIDES() {
  return (
    <div className="space-y-3">
      <SectionTitle overline="Módulo 2" title="Transporte accesible (MIDES)" subtitle="Solicitud y confirmación" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <Input label="Fecha" placeholder="DD/MM/AAAA" />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Hora" placeholder="09:30" />
            <Input label="Duración aprox." placeholder="30 min" />
          </div>
          <Input label="Origen" placeholder="Dirección o lugar" />
          <Input label="Destino" placeholder="Dirección o lugar" />
          <Btn>Solicitar vehículo accesible</Btn>
        </div>
      </Card>
      <Card>
        <div className="flex items-start gap-3 text-sm text-slate-600">
          <Icon name="info" className="mt-0.5 h-5 w-5 text-sky-600" />
          <p>
            La confirmación se mostrará aquí y se notificará por la app. Integración vía API con el sistema de reservas.
          </p>
        </div>
      </Card>
    </div>
  );
}

function Taxis() {
  return (
    <div className="space-y-3">
      <SectionTitle overline="Módulo 4" title="Taxis y apps" subtitle="Vehículos accesibles" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <Input label="Dirección de recogida" placeholder="Mi ubicación" />
          <Input label="Destino" placeholder="Dirección o lugar" />
          <div className="grid grid-cols-2 gap-2">
            <Btn variant="ghost">Opciones (silla, rampa)</Btn>
            <Btn>Pedir taxi accesible</Btn>
          </div>
        </div>
      </Card>
      <Card>
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-slate-900">Conductor asignado</p>
          <p className="text-slate-600">María P. • Patente SBT-1234 • ETA 5 min • Vehículo con rampa</p>
        </div>
      </Card>
    </div>
  );
}

function Solidaridad() {
  return (
    <div className="space-y-3">
      <SectionTitle overline="Módulo 5" title="Red de solidaridad" subtitle="Solicitá u ofrecé ayuda" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <Input label="Trayecto" placeholder="Ej. Goes → Hospital Español" />
          <Input label="Fecha y hora" placeholder="12/09 • 10:30" />
          <Btn>Publicar pedido de ayuda</Btn>
        </div>
      </Card>
      <Card>
        <div className="space-y-2 text-sm">
          <p className="font-semibold text-slate-900">Ofertas y pedidos cercanos</p>
          <ul className="space-y-2">
            <li className="flex items-center justify-between">
              <div>
                <p className="font-medium">Centro → Tres Cruces • 17:00</p>
                <p className="text-slate-600">Voluntaria: Ana • 4.9⭐</p>
              </div>
              <Btn variant="subtle" className="w-auto px-3">Contactar</Btn>
            </li>
            <li className="flex items-center justify-between">
              <div>
                <p className="font-medium">Cordón → Ciudad Vieja • 09:15</p>
                <p className="text-slate-600">Pedido de Luis • silla de ruedas</p>
              </div>
              <Btn variant="ghost" className="w-auto px-3">Ofrecer ayuda</Btn>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
}

function Reclamos() {
  return (
    <div className="space-y-3">
      <SectionTitle overline="Canal de reclamos" title="Reportar incidente" subtitle="Tu reporte mejora el sistema" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Tipo de incidente</span>
            <select className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500">
              <option>No me paró</option>
              <option>Rampa/Elevador no funcionó</option>
              <option>Parada inaccesible</option>
              <option>Otro</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input label="Línea" placeholder="Ej. 121" />
            <Input label="Unidad" placeholder="Ej. 121-345" />
          </div>
          <Input label="Parada" placeholder="Código y/o calle" />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Fecha" placeholder="DD/MM/AAAA" />
            <Input label="Hora" placeholder="HH:MM" />
          </div>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Detalle</span>
            <textarea className="h-20 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Contanos qué pasó" />
          </label>
          <Btn variant="ghost">Adjuntar foto</Btn>
          <Btn>
            <div className="flex items-center justify-center gap-2">
              <Icon name="send" className="h-5 w-5" /> Enviar reclamo
            </div>
          </Btn>
        </div>
      </Card>
      <Card>
        <div className="flex items-start gap-3 text-sm text-slate-600">
          <Icon name="info" className="mt-0.5 h-5 w-5 text-sky-600" />
          <p>
            El reclamo se deriva al operador correspondiente y queda trazado. Podrás hacer seguimiento desde tu perfil.
          </p>
        </div>
      </Card>
    </div>
  );
}

function Perfil() {
  const [noti, setNoti] = useState(true);
  const [data, setData] = useState(true);
  return (
    <div className="space-y-3">
      <SectionTitle overline="Cuenta" title="Mi perfil" subtitle="Datos, accesibilidad y notificaciones" />
      <Card>
        <div className="grid grid-cols-1 gap-3">
          <Input label="Nombre" placeholder="Leonardo K." />
          <Input label="Correo" placeholder="leo@ejemplo.com" />
          <Toggle label="Notificaciones push" checked={noti} onChange={setNoti} />
          <Toggle label="Compartir datos anónimos para mejorar el ruteo" checked={data} onChange={setData} />
          <Btn variant="ghost">Cerrar sesión</Btn>
        </div>
      </Card>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("login");
  const [tab, setTab] = useState("home");

  const go = (id) => {
    setTab(id);
    setScreen("main");
  };

  const content = useMemo(() => {
    if (screen === "login") return <Login onLogin={()=>setScreen("main")} goSignup={()=>setScreen("signup")} />;
    if (screen === "signup") return <Signup onDone={()=>setScreen("main")} />;

    if (tab === "home") return <Home go={go} />;
    if (tab === "ruteo") return <Ruteo />;
    if (tab === "colectivo") return <Colectivo goReclamo={()=>setTab("reclamos")} />;
    if (tab === "taxis") return <Taxis />;
    if (tab === "solidaridad") return <Solidaridad />;
    if (tab === "reclamos") return <Reclamos />;
    if (tab === "perfil") return <Perfil />;
    return null;
  }, [screen, tab]);

  return (
    <Mobile>
      <Header onGoHome={() => { setScreen("main"); setTab("home"); }} />
      {content}
      {screen === "main" && <BottomNav current={tab} setCurrent={setTab} />}
      {screen !== "main" && (
        <div className="mt-4">
          <Btn variant="ghost" onClick={()=>{ setScreen("main"); setTab("home"); }}>Ir al inicio</Btn>
        </div>
      )}
      {screen === "main" && (
        <div className="mt-3 text-center">
          <button onClick={()=>setTab("perfil")} className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Icon name="user" /> Mi perfil
          </button>
        </div>
      )}
    </Mobile>
  );
}