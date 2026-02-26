import { ArrowLeft, Calendar } from "lucide-react";
import { Link } from "react-router";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from "recharts";
import { useState } from "react";

export function Historial() {
  const [vistaActiva, setVistaActiva] = useState<"semanal" | "mensual">("semanal");

  const dataSemanal = [
    { dia: "18 Feb", temp: 24, humedad: 68, lluvia: 12 },
    { dia: "19 Feb", temp: 26, humedad: 65, lluvia: 5 },
    { dia: "20 Feb", temp: 23, humedad: 72, lluvia: 25 },
    { dia: "21 Feb", temp: 22, humedad: 75, lluvia: 18 },
    { dia: "22 Feb", temp: 25, humedad: 60, lluvia: 8 },
    { dia: "23 Feb", temp: 27, humedad: 58, lluvia: 3 },
    { dia: "24 Feb", temp: 23, humedad: 65, lluvia: 15 }
  ];

  const dataMensual = [
    { semana: "Sem 1", temp: 22, humedad: 70, lluvia: 45 },
    { semana: "Sem 2", temp: 24, humedad: 65, lluvia: 38 },
    { semana: "Sem 3", temp: 26, humedad: 62, lluvia: 28 },
    { semana: "Sem 4", temp: 25, humedad: 67, lluvia: 52 }
  ];

  const dataActual = vistaActiva === "semanal" ? dataSemanal : dataMensual;
  const xAxisKey = vistaActiva === "semanal" ? "dia" : "semana";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="w-5 h-5" />
          Volver al Dashboard
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-700 w-12 h-12 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-blue-900">Historial Climático</h1>
              <p className="text-blue-600 text-sm">Datos históricos de clima</p>
            </div>
          </div>

          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setVistaActiva("semanal")}
              className={`px-6 py-3 rounded-lg transition-all ${
                vistaActiva === "semanal"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              Vista Semanal
            </button>
            <button
              onClick={() => setVistaActiva("mensual")}
              className={`px-6 py-3 rounded-lg transition-all ${
                vistaActiva === "mensual"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              Vista Mensual
            </button>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200 mb-6">
            <h3 className="text-blue-900 mb-4">Temperatura y Humedad</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dataActual}>
                <CartesianGrid strokeDasharray="3 3" stroke="#93c5fd" />
                <XAxis dataKey={xAxisKey} stroke="#1e3a8a" />
                <YAxis stroke="#1e3a8a" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#f0f9ff', border: '1px solid #93c5fd' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="temp" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  name="Temperatura (°C)"
                  dot={{ fill: '#ef4444', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="humedad" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  name="Humedad (%)"
                  dot={{ fill: '#2563eb', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200 mb-6">
            <h3 className="text-blue-900 mb-4">Precipitaciones (mm)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataActual}>
                <CartesianGrid strokeDasharray="3 3" stroke="#93c5fd" />
                <XAxis dataKey={xAxisKey} stroke="#1e3a8a" />
                <YAxis stroke="#1e3a8a" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#f0f9ff', border: '1px solid #93c5fd' }}
                />
                <Bar dataKey="lluvia" fill="#2563eb" radius={[8, 8, 0, 0]} name="Lluvia (mm)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-red-100 to-orange-100 rounded-lg p-6 border border-red-200">
              <h4 className="text-red-900 mb-2">Temp. Promedio</h4>
              <div className="text-3xl text-red-700">
                {vistaActiva === "semanal" ? "24°C" : "24.25°C"}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg p-6 border border-blue-300">
              <h4 className="text-blue-900 mb-2">Humedad Promedio</h4>
              <div className="text-3xl text-blue-700">
                {vistaActiva === "semanal" ? "66%" : "66%"}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg p-6 border border-blue-400">
              <h4 className="text-blue-900 mb-2">Precipitación Total</h4>
              <div className="text-3xl text-blue-800">
                {vistaActiva === "semanal" ? "86mm" : "163mm"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
