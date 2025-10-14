// app/routes/+types/home/index.ts

// 1. Tipos para a lógica do Sensor
export type SensorStatus = 'ATIVO' | 'INATIVO' | 'DETECTADO';

export interface Sensor {
  id: string;
  name: string;
  status: SensorStatus;
  lastDetection: Date | null;
}

// 2. Tipos para as Áreas da Casa
export type AreaName = 'Sala de Estar' | 'Quarto';

export interface HouseArea {
  name: AreaName;
  sensor: Sensor;
  // Poderia incluir mais coisas, como controle de luzes (ligado/desligado)
}

// 3. O Tipo 'Route' (Mantendo o padrão de MetaArgs e adicionando o tipo para dados)
export interface Route {
  MetaArgs: {
    // Parâmetros injetados pelo React Router (como no seu código original)
    params: Record<string, string | undefined>;
    data: unknown; 
  };
  // Podemos definir o tipo de dados que essa rota carregaria (se usasse um 'loader')
  LoaderData: {
    houseState: HouseArea[];
  }
}