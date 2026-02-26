import { createBrowserRouter } from "react-router";
import { Dashboard } from "./components/dashboard";
import { PronosticoYAlertas } from "./components/pronostico-alertas";
import { Historial } from "./components/historial";
import { Reportes } from "./components/reportes";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Dashboard,
  },
  {
    path: "/pronostico-alertas",
    Component: PronosticoYAlertas,
  },
  {
    path: "/historial",
    Component: Historial,
  },
  {
    path: "/reportes",
    Component: Reportes,
  },
]);
