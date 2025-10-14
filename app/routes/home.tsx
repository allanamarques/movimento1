// app/routes/home.tsx

// A importação agora aponta para o novo tipo 'Route' corrigido
import type { Route } from "./+types/home"; 
import HouseDashboard from "../components/HouseDashboard"; // Importa o novo componente

export function meta({}: Route['MetaArgs']) { 
  return [
    { title: "SCDM - Painel de Controle" },
    { name: "description", content: "Sistema de Controle e Detecção de Movimentos." },
  ];
}

export default function Home() {
  // A rota agora renderiza o painel de controle
  return <HouseDashboard />;
}