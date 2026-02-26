import { Cloud, Droplets, ThermometerSun, AlertTriangle, FileText, BarChart2, User, MapPin, Wind, Sun, Thermometer } from "lucide-react";
import { Link } from "react-router";

export function Dashboard() {
  const features = [
    {
      title: "Pronósticos y Alertas",
      description: "Lluvia por zona y alertas de riesgo en tiempo real",
      icon: Cloud,
      path: "/pronostico-alertas",
      color: "bg-blue-500"
    },
    {
      title: "Historial Climático",
      description: "Datos semanales y mensuales",
      icon: BarChart2,
      path: "/historial",
      color: "bg-blue-700"
    },
    {
      title: "Reportes",
      description: "Descarga reportes PDF",
      icon: FileText,
      path: "/reportes",
      color: "bg-blue-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* User Role Header */}
        <div className="flex justify-end mb-4">
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-blue-100 flex items-center gap-3">
            <div className="bg-blue-100 p-1.5 rounded-full">
              <User className="w-4 h-4 text-blue-700" />
            </div>
            <div className="text-sm">
              <span className="text-gray-500">ID: </span>
              <span className="font-medium text-blue-900 mr-3">PRD-8942</span>
              <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider">
                Rol: Productor
              </span>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cloud className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-blue-900">ClimaSmart</h1>
          </div>
          <p className="text-blue-700 text-lg">Sistema Inteligente de Predicción Climática</p>
        </div>

        {/* 6 Climatic Variables Summary (Temperature, Real Feel, Humidity, Wind, UV, Rain) */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-blue-900 mb-4 px-2">Condiciones Actuales (Zona Este)</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600 mb-3">
                <ThermometerSun className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">26°C</div>
              <div className="text-blue-600 text-xs font-medium uppercase">Temperatura</div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-red-100 p-3 rounded-full text-red-600 mb-3">
                <Thermometer className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">28°C</div>
              <div className="text-blue-600 text-xs font-medium uppercase">Sensación Real</div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-cyan-100 p-3 rounded-full text-cyan-600 mb-3">
                <Droplets className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">85%</div>
              <div className="text-blue-600 text-xs font-medium uppercase">Humedad</div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-teal-100 p-3 rounded-full text-teal-600 mb-3">
                <Wind className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">65 <span className="text-sm">km/h</span></div>
              <div className="text-blue-600 text-xs font-medium uppercase">Viento / Ráfagas</div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-yellow-100 p-3 rounded-full text-yellow-600 mb-3">
                <Sun className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">3 <span className="text-sm">(Bajo)</span></div>
              <div className="text-blue-600 text-xs font-medium uppercase">Índice UV</div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600 mb-3">
                <Cloud className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">95%</div>
              <div className="text-blue-600 text-xs font-medium uppercase">Prob. de Lluvia</div>
            </div>

          </div>
        </div>

        {/* Main Navigation (4 screens implicitly, 1 is Dashboard itself) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.path}
              to={feature.path}
              className="block bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-200"
            >
              <div className="p-6">
                <div className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 shadow-inner`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">{feature.title}</h3>
                <p className="text-blue-600 text-sm">{feature.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Active Alert Summary */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-4 shadow-sm">
          <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-red-800">1 Alerta Activa en su zona (Zona Este)</h4>
            <p className="text-red-600 text-sm mt-1">
              <strong>Tormenta Severa:</strong> Se registran ráfagas de viento de 65 km/h y una muy alta probabilidad de precipitación (95%). Revise Pronósticos y Alertas para más detalles.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
