import { useState } from "react";
import Header from "./components/header";
import TopBar from "./components/TopBar";
import GraphPanel from "./components/GraphPanel";
import ControlPanel from "./components/ControlPanel";
import InfoBox from "./components/InfoBox";
import MatrixBox from "./components/MatrixBox";
import ThemeToggle from "./components/ThemeToggle";

export interface Resource {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface Process {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface Connection {
  id: string;
  fromId: string;
  fromType: 'resource' | 'process';
  toId: string;
  toType: 'resource' | 'process';
  color: string;
}

const CONNECTION_COLORS = [
  '#ef4444', // red
  '#f59e0b', // amber
  '#10b981', // emerald
  '#3b82f6', // blue
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#84cc16', // lime
  '#f97316', // orange
  '#6366f1', // indigo
];

export default function App() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [processes, setProcesses] = useState<Process[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);

  const addResource = () => {
    const newResource: Resource = {
      id: `R${resources.length + 1}`,
      name: `R${resources.length + 1}`,
      x: Math.random() * 70 + 10, // Random position between 10% and 80%
      y: Math.random() * 70 + 10,
    };
    setResources([...resources, newResource]);
  };

  const deleteResource = (id: string) => {
    setResources(resources.filter((resource) => resource.id !== id));
  };

  const updateResourcePosition = (id: string, x: number, y: number) => {
    setResources(resources.map((resource) =>
      resource.id === id ? { ...resource, x, y } : resource
    ));
  };

  const addProcess = () => {
    const newProcess: Process = {
      id: `P${processes.length + 1}`,
      name: `P${processes.length + 1}`,
      x: Math.random() * 70 + 10, // Random position between 10% and 80%
      y: Math.random() * 70 + 10,
    };
    setProcesses([...processes, newProcess]);
  };

  const deleteProcess = (id: string) => {
    setProcesses(processes.filter((process) => process.id !== id));
  };

  const updateProcessPosition = (id: string, x: number, y: number) => {
    setProcesses(processes.map((process) =>
      process.id === id ? { ...process, x, y } : process
    ));
  };

  const addConnection = (fromId: string, fromType: 'resource' | 'process', toId: string, toType: 'resource' | 'process') => {
    // Check if connection already exists
    const exists = connections.some(
      conn => (conn.fromId === fromId && conn.toId === toId) || (conn.fromId === toId && conn.toId === fromId)
    );
    
    if (exists || fromId === toId) return;

    const colorIndex = connections.length % CONNECTION_COLORS.length;
    const newConnection: Connection = {
      id: `conn-${connections.length + 1}`,
      fromId,
      fromType,
      toId,
      toType,
      color: CONNECTION_COLORS[colorIndex],
    };
    setConnections([...connections, newConnection]);
  };

  const deleteConnection = (id: string) => {
    setConnections(connections.filter((conn) => conn.id !== id));
  };

  return (
    <div className="w-full min-h-screen bg-[#eef0f4] dark:bg-[#0e0f11] flex flex-col relative">

      <ThemeToggle />

      <Header />
      <TopBar 
        onAddResource={addResource} 
        onDeleteResource={deleteResource}
        hasResources={resources.length > 0}
        resources={resources}
        onAddProcess={addProcess}
        onDeleteProcess={deleteProcess}
        hasProcesses={processes.length > 0}
        processes={processes}
        hasConnections={connections.length > 0}
        onUndoConnection={() => {
          if (connections.length > 0) {
            const lastConnection = connections[connections.length - 1];
            deleteConnection(lastConnection.id);
          }
        }}
      />

      {/* Middle layout */}
      <div className="flex flex-1 w-full px-4 py-4 gap-4 min-h-[600px]">

        {/* LEFT: Graph */}
        <div className="flex-1 min-h-[500px]">
          <GraphPanel 
            resources={resources} 
            onUpdateResourcePosition={updateResourcePosition}
            processes={processes}
            onUpdateProcessPosition={updateProcessPosition}
            connections={connections}
            onAddConnection={addConnection}
            onDeleteConnection={deleteConnection}
          />
        </div>

        {/* RIGHT: Controls & boxes */}
        <div className="w-[300px] flex flex-col gap-4">
          <ControlPanel />
          <InfoBox title="Mapping" />
          <InfoBox title="Summary" />
        </div>
      </div>

      {/* Bottom boxes */}
      <div className="w-full px-4 pb-4 flex gap-4">
        <MatrixBox title="Allocation Matrix" />
        <MatrixBox title="Request Matrix" />
      </div>
    </div>
  );
}
