import { ArrowLeft, FileText, Download } from "lucide-react";
import { Link } from "react-router";
import { jsPDF } from "jspdf";
import { useState } from "react";

export function Reportes() {
  const [generando, setGenerando] = useState(false);

  const generarPDF = (tipoReporte: string) => {
    setGenerando(true);
    
    setTimeout(() => {
      const doc = new jsPDF();
      
      // Título
      doc.setFontSize(22);
      doc.setTextColor(37, 99, 235); // Blue-600
      doc.text("ClimaSmart", 105, 20, { align: "center" });
      
      doc.setFontSize(16);
      doc.setTextColor(30, 58, 138); // Blue-900
      doc.text(`Reporte ${tipoReporte}`, 105, 35, { align: "center" });
      
      // Fecha
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text("Fecha: 24 de febrero, 2026", 105, 45, { align: "center" });
      
      // Línea divisoria
      doc.setDrawColor(147, 197, 253); // Blue-300
      doc.line(20, 50, 190, 50);
      
      // Contenido del reporte
      doc.setFontSize(12);
      doc.setTextColor(30, 58, 138);
      
      let yPos = 65;
      
      doc.text("Resumen Ejecutivo", 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      
      if (tipoReporte === "Semanal") {
        doc.text("Periodo: 18 - 24 de febrero, 2026", 20, yPos);
        yPos += 10;
        doc.text("Temperatura promedio: 24C", 20, yPos);
        yPos += 7;
        doc.text("Humedad promedio: 66%", 20, yPos);
        yPos += 7;
        doc.text("Precipitacion total: 86mm", 20, yPos);
        yPos += 7;
        doc.text("Alertas emitidas: 5", 20, yPos);
        yPos += 15;
        
        doc.setFontSize(12);
        doc.setTextColor(30, 58, 138);
        doc.text("Condiciones por Zona", 20, yPos);
        yPos += 10;
        
        doc.setFontSize(10);
        doc.setTextColor(71, 85, 105);
        doc.text("Zona Norte: Condiciones favorables, lluvia moderada", 20, yPos);
        yPos += 7;
        doc.text("Zona Sur: Condiciones optimas para cultivo", 20, yPos);
        yPos += 7;
        doc.text("Zona Este: Alta precipitacion, riesgo de inundacion", 20, yPos);
        yPos += 7;
        doc.text("Zona Oeste: Condiciones secas, considerar riego", 20, yPos);
      } else if (tipoReporte === "Mensual") {
        doc.text("Periodo: Febrero 2026", 20, yPos);
        yPos += 10;
        doc.text("Temperatura promedio: 24.25C", 20, yPos);
        yPos += 7;
        doc.text("Humedad promedio: 66%", 20, yPos);
        yPos += 7;
        doc.text("Precipitacion total: 163mm", 20, yPos);
        yPos += 7;
        doc.text("Alertas emitidas: 12", 20, yPos);
      } else if (tipoReporte === "Alertas") {
        doc.text("Alertas activas: 3", 20, yPos);
        yPos += 10;
        doc.text("1. Tormenta Severa - Zona Este (Alta severidad)", 20, yPos);
        yPos += 7;
        doc.text("2. Lluvia Intensa - Zona Norte (Media severidad)", 20, yPos);
        yPos += 7;
        doc.text("3. Vientos Fuertes - Zona Oeste (Media severidad)", 20, yPos);
      }
      
      yPos += 15;
      doc.setFontSize(12);
      doc.setTextColor(30, 58, 138);
      doc.text("Recomendaciones", 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text("- Monitorear condiciones en Zona Este", 20, yPos);
      yPos += 7;
      doc.text("- Planificar riego en Zona Oeste", 20, yPos);
      yPos += 7;
      doc.text("- Revisar sistemas de drenaje", 20, yPos);
      
      // Footer
      doc.setDrawColor(147, 197, 253);
      doc.line(20, 270, 190, 270);
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text("ClimaSmart - Sistema Inteligente de Prediccion Climatica", 105, 280, { align: "center" });
      
      // Guardar PDF
      doc.save(`Reporte_${tipoReporte}_${Date.now()}.pdf`);
      
      setGenerando(false);
    }, 1000);
  };

  const tiposReporte = [
    {
      titulo: "Reporte Semanal",
      descripcion: "Resumen completo de la última semana",
      periodo: "18 - 24 de febrero",
      tipo: "Semanal"
    },
    {
      titulo: "Reporte Mensual",
      descripcion: "Análisis del mes completo",
      periodo: "Febrero 2026",
      tipo: "Mensual"
    },
    {
      titulo: "Reporte de Alertas",
      descripcion: "Todas las alertas y eventos climáticos",
      periodo: "Últimos 30 días",
      tipo: "Alertas"
    },
    {
      titulo: "Reporte Personalizado",
      descripcion: "Configure su propio reporte",
      periodo: "Personalizado",
      tipo: "Personalizado"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="w-5 h-5" />
          Volver al Dashboard
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-blue-900">Exportar Reportes</h1>
              <p className="text-blue-600 text-sm">Descargue reportes climáticos en formato PDF</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {tiposReporte.map((reporte) => (
              <div 
                key={reporte.tipo}
                className="bg-blue-50 rounded-lg p-6 border border-blue-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-blue-900 mb-2">{reporte.titulo}</h3>
                    <p className="text-blue-600 text-sm mb-1">{reporte.descripcion}</p>
                    <p className="text-blue-500 text-xs">{reporte.periodo}</p>
                  </div>
                  <FileText className="w-8 h-8 text-blue-500" />
                </div>
                <button
                  onClick={() => generarPDF(reporte.tipo)}
                  disabled={generando}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
                >
                  <Download className="w-5 h-5" />
                  {generando ? "Generando..." : "Descargar PDF"}
                </button>
              </div>
            ))}
          </div>

          <div className="bg-blue-100 rounded-lg p-6 border border-blue-300">
            <h3 className="text-blue-900 mb-3">Información de los Reportes</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Los reportes incluyen datos de temperatura, humedad y precipitaciones</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Se generan gráficos y estadísticas detalladas por zona</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Incluye recomendaciones específicas para cada zona geográfica</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Los reportes pueden ser exportados y compartidos con su equipo</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
