// app/components/SensorCard.tsx

import React from 'react';
import type { HouseArea } from '../routes/+types/home/index';

interface SensorCardProps {
  area: HouseArea;
  onSimulate: () => void;
}

const getStatusColor = (status: HouseArea['sensor']['status']) => {
  switch (status) {
    case 'DETECTADO': return 'bg-red-600';
    case 'ATIVO': return 'bg-green-500';
    case 'INATIVO': return 'bg-gray-400';
    default: return 'bg-gray-200';
  }
};

export default function SensorCard({ area, onSimulate }: SensorCardProps) {
  const statusColor = getStatusColor(area.sensor.status);

  return (
    <div className={`p-5 rounded-lg shadow-lg border-l-4 ${area.sensor.status === 'DETECTADO' ? 'border-red-600' : 'border-blue-400'}`}>
      <h2 className="text-xl font-semibold mb-2">{area.name}</h2>
      
      <div className="flex items-center mb-4">
        <span className={`w-3 h-3 rounded-full mr-2 ${statusColor}`}></span>
        <p className="font-medium">Status: **{area.sensor.status}**</p>
      </div>
      
      {area.sensor.lastDetection && (
        <p className="text-sm text-gray-600">
          Última Detecção: {area.sensor.lastDetection.toLocaleTimeString()}
        </p>
      )}

      <button
        onClick={onSimulate}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        disabled={area.sensor.status === 'DETECTADO'}
      >
        Simular Movimento
      </button>
    </div>
  );
}