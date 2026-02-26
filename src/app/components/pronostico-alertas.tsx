import { ArrowLeft, Cloud, Droplets, MapPin, AlertTriangle, Wind, Zap, Snowflake, CloudRain, Info, ThermometerSun } from "lucide-react";
import { Link } from "react-router";

export function PronosticoYAlertas() {
  const zonas = [
    {
      nombre: "Zona Norte",
      probabilidad: 20,
      precipitacion: "2-5mm",
      clima: "Nublado",
      alerta: {
        activa: false
      }
    },
    {
      nombre: "Zona Sur",
      probabilidad: 5,
      precipitacion: "0-1mm",
      clima: "Despejado",
      alerta: {
        activa: false
      }
    },
    {
      nombre: "Zona Este",
      probabilidad: 95,
      precipitacion: "60-80mm",
      clima: "Tormenta Fuerte",
      alerta: {
        activa: true,
        tipo: "Tormenta Severa",
        severidad: "alta",
        descripcion: "Tormentas eléctricas con ráfagas de viento de 65 km/h",
        icon: Zap
      }
    },
    {
      nombre: "Zona Oeste",
      probabilidad: 60,
      precipitacion: "20-35mm",
      clima: "Lluvia Moderada",
      alerta: {
        activa: true,
        tipo: "Lluvia Constante",
        severidad: "media",
        descripcion: "Acumulaciones de agua que pueden afectar siembras cortas",
        icon: CloudRain
      }
    }
  ];

  const pronosticoDiario = [
    { dia: "Lun", temp: "26°C", humedad: "85%" },
    { dia: "Mar", temp: "28°C", humedad: "70%" },
    { dia: "Mié", temp: "27°C", humedad: "65%" },
    { dia: "Jue", temp: "24°C", humedad: "80%" },
    { dia: "Vie", temp: "22°C", humedad: "90%" },
    { dia: "Sáb", temp: "25°C", humedad: "75%" },
    { dia: "Dom", temp: "26°C", humedad: "72%" }
  ];

  const getSeveridadColor = (severidad?: string) => {
    switch (severidad) {
      case "alta":
        return "bg-red-500 border-red-600 text-white";
      case "media":
        return "bg-amber-500 border-amber-600 text-white";
      case "baja":
        return "bg-blue-500 border-blue-600 text-white";
      default:
        return "bg-gray-100 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="w-5 h-5" />
          Volver al Dashboard
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-200">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900">Pronósticos y Alertas</h1>
                <p className="text-blue-600 text-sm">Monitoreo meteorológico por zonas geográficas</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 flex items-start gap-4 shadow-sm">
            <Info className="w-6 h-6 text-blue-500 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-blue-900">¿Qué indica la precipitacion esperada (mm)?</h4>
              <p className="text-blue-700 text-sm mt-1">Los milímetros (mm) equivalen a litros de agua acumulados por cada metro cuadrado de tierra durante el evento de lluvia.</p>
            </div>
          </div>

          <div className="mb-8 border border-blue-100 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-blue-50 p-4 border-b border-blue-100">
              <h3 className="font-semibold text-blue-900 text-lg flex items-center gap-2">
                <ThermometerSun className="w-5 h-5 text-blue-600" /> Pronóstico Diario (Tem./Hum.)
              </h3>
            </div>
            <div className="bg-white p-4">
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                {pronosticoDiario.map((p) => (
                  <div key={p.dia} className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-center transition hover:bg-slate-100">
                    <div className="font-bold text-slate-800 mb-2">{p.dia}</div>
                    <div className="text-blue-600 font-bold text-lg">{p.temp}</div>
                    <div className="text-cyan-600 text-sm flex items-center justify-center gap-1 mt-1">
                      <Droplets className="w-3 h-3" /> {p.humedad}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h3 className="text-xl font-bold text-blue-900 mb-4 px-2">Estado por Zonas Geográficas</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {zonas.map((zona) => (
              <div key={zona.nombre} className="bg-white rounded-xl shadow-md border border-blue-100 overflow-hidden">
                {/* Header Zona */}
                <div className="bg-blue-50 p-4 border-b border-blue-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-blue-900 text-lg">{zona.nombre}</h3>
                  </div>
                  <span className="text-sm font-semibold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                    {zona.clima}
                  </span>
                </div>

                <div className="p-5 flex flex-col md:flex-row gap-6">
                  {/* Info Pronóstico de Lluvia */}
                  <div className="flex-1 space-y-4">
                    <h4 className="text-sm font-semibold text-blue-800 uppercase tracking-wider">Pronóstico de Lluvia</h4>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${zona.probabilidad > 50 ? 'bg-blue-100' : 'bg-slate-100'}`}>
                        <Droplets className={`w-8 h-8 ${zona.probabilidad > 50 ? 'text-blue-600' : 'text-slate-400'}`} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-900">{zona.probabilidad}%</div>
                        <div className="text-sm text-blue-600">Probabilidad</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1 text-blue-700">
                        <span>Precipitación esperada</span>
                        <span className="font-medium">{zona.precipitacion}</span>
                      </div>
                      <div className="w-full bg-blue-100 rounded-full h-2">
                        <div
                          className={`${zona.alerta.activa ? 'bg-red-500' : 'bg-blue-500'} h-2 rounded-full transition-all`}
                          style={{ width: `${zona.probabilidad}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Info Alerta (si existe) */}
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-blue-800 uppercase tracking-wider mb-4">Estado de Alerta</h4>
                    {zona.alerta.activa ? (
                      <div className={`${getSeveridadColor(zona.alerta.severidad)} rounded-lg p-4 h-full flex flex-col justify-center`}>
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-5 h-5" />
                          <span className="font-bold text-sm bg-white/20 px-2 py-0.5 rounded uppercase">
                            Severidad {zona.alerta.severidad}
                          </span>
                        </div>
                        <h5 className="font-bold text-lg mb-1">{zona.alerta.tipo}</h5>
                        <p className="text-sm opacity-90 leading-tight">{zona.alerta.descripcion}</p>
                      </div>
                    ) : (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 h-full flex flex-col items-center justify-center text-center">
                        <div className="bg-green-100 p-2 rounded-full mb-2">
                          <Cloud className="w-6 h-6 text-green-600" />
                        </div>
                        <span className="font-medium text-green-800">Sin alertas activas</span>
                        <p className="text-xs text-green-600 mt-1">Condiciones seguras</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
