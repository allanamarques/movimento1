// app/components/HouseDashboard.tsx

import React, { useState, useEffect } from 'react';
import type { HouseArea } from '../routes/+types/home/index'; // Importa os tipos
import type { SensorStatus } from '../routes/+types/home/index'; // Importa os tipos
import SensorCard from './SensorCard'; // Componente SensorCard (a ser criado)

// Estado inicial do sistema de controle
const INITIAL_HOUSE_STATE: HouseArea[] = [
  {
    name: 'Sala de Estar',
    sensor: { id: 'S1', name: 'Sensor Sala', status: 'ATIVO', lastDetection: null },
  },
  {
    name: 'Quarto',
    sensor: { id: 'Q1', name: 'Sensor Quarto', status: 'ATIVO', lastDetection: null },
  },
];

export default function HouseDashboard() {
  const [houseState, setHouseState] = useState<HouseArea[]>(INITIAL_HOUSE_STATE);
  
  // Função que simula uma detecção de movimento
  const simulateDetection = (areaName: 'Sala de Estar' | 'Quarto') => {
    setHouseState(prev => prev.map(area => {
      if (area.name === areaName) {
        // Altera o status para DETECTADO e atualiza o horário
        return {
          ...area,
          sensor: {
            ...area.sensor,
            status: 'DETECTADO' as SensorStatus,
            lastDetection: new Date(),
          },
        };
      }
      return area;
    }));

    // Simula o sensor voltando a ATIVO após 3 segundos
    setTimeout(() => {
      setHouseState(prev => prev.map(area => {
        if (area.name === areaName && area.sensor.status === 'DETECTADO') {
          return {
            ...area,
            sensor: {
              ...area.sensor,
              status: 'ATIVO' as SensorStatus,
            },
          };
        }
        return area;
      }));
    }, 3000);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Sistema de Movimento da Casa</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {houseState.map((area) => (
          // Usamos um componente SensorCard para visualização
          <SensorCard 
            key={area.name}
            area={area}
            onSimulate={() => simulateDetection(area.name)}
          />
        ))}
      </div>
      <p className="mt-8 text-gray-500">
        Status geral: {houseState.some(a => a.sensor.status === 'DETECTADO') ? 'ALARME ATIVADO' : 'Monitoramento OK'}
      </p>
    </div>
  );
}