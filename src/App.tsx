import { ReactFlow, Background } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const nodes = [
  { id: '1', type: 'input', sourcePosition: 'right', position: { x: 50, y: 100 }, data: { label: 'Start here' } },
  { id: '2', type: 'output', targetPosition: 'left', position: { x: 400, y: 200 }, data: { label: 'Target' } },
];

// The page is higher than the window, so it can be scrolled
export default function App() {
  return (
    <div style={{ height: '200vh', paddingTop: 200 }}>
      <div style={{ width: 700, height: 400, border: '1px solid #999' }}>
        <ReactFlow defaultNodes={nodes} defaultEdges={[]}>
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}
