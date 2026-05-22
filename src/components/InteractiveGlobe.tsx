import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

const CRISIS_REGIONS = [
  { name: "Region Alpha", lat: 34.05, lng: -118.24 },
  { name: "Sector 7G", lat: 51.5, lng: -0.12 },
  { name: "Outpost Zero", lat: -33.86, lng: 151.2 },
  { name: "Nexus Delta", lat: 35.68, lng: 139.69 },
  { name: "Echo Base", lat: -1.29, lng: 36.82 },
  { name: "Firebase X", lat: 48.85, lng: 2.35 },
  { name: "Zone 4", lat: 39.9, lng: 116.4 },
  { name: "Sigma Hub", lat: 19.43, lng: -99.13 },
  { name: "Containment B", lat: -23.55, lng: -46.63 },
  { name: "Outland C", lat: 40.71, lng: -74.0 },
  { name: "Grid 9", lat: -34.6, lng: -58.38 },
  { name: "Core Node", lat: 55.75, lng: 37.61 },
  { name: "Delta Wing", lat: 28.61, lng: 77.2 },
  { name: "Haven Zero", lat: 1.35, lng: 103.81 },
];

export const InteractiveGlobe = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    containerRef.current.innerHTML = '';
    
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    
    const projection = d3.geoOrthographic()
      .scale(Math.min(width, height) * 0.4)
      .translate([width / 2, height / 2])
      .clipAngle(90);

    const path = d3.geoPath().projection(projection).pointRadius(4);

    const svg = d3.select(containerRef.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .style('cursor', 'move');

    // Add drag behavior
    let r0: [number, number, number];
    let p0: [number, number];

    let dragActive = false;

    const drag = d3.drag<SVGSVGElement, unknown>()
      .on('start', (e) => {
        dragActive = true;
        const projRotate = projection.rotate();
        r0 = [projRotate[0], projRotate[1], projRotate[2]];
        p0 = [e.x, e.y];
      })
      .on('drag', (e) => {
        const p1 = [e.x, e.y];
        const rotate: [number, number, number] = [
          r0[0] + (p1[0] - p0[0]) * 0.5,
          r0[1] - (p1[1] - p0[1]) * 0.5,
          r0[2]
        ];
        projection.rotate(rotate);
        render();
      })
      .on('end', () => {
        dragActive = false;
      });

    svg.call(drag as any);

    // Globe outline
    const sphere = svg.append('path')
      .datum({ type: 'Sphere' } as any)
      .attr('fill', 'rgba(6, 182, 212, 0.05)') // cyan-500 very transparent
      .attr('stroke', 'rgba(34, 211, 238, 0.3)') // cyan-400
      .attr('stroke-width', 1);

    // Graticule
    const graticule = d3.geoGraticule();
    const grid = svg.append('path')
      .datum(graticule() as any)
      .attr('fill', 'none')
      .attr('stroke', 'rgba(34, 211, 238, 0.15)')
      .attr('stroke-width', 0.5);

    // Points group
    const pointsGroup = svg.append('g');

    const render = () => {
      sphere.attr('d', path as any);
      grid.attr('d', path as any);

      const features = CRISIS_REGIONS.map(d => ({
        type: 'Feature',
        properties: { name: d.name },
        geometry: {
          type: 'Point',
          coordinates: [d.lng, d.lat]
        }
      }));

      pointsGroup.selectAll('path.point')
        .data(features)
        .join('path')
        .attr('class', 'point')
        .attr('d', path as any)
        .attr('fill', '#facc15') // text-yellow-400
        .attr('stroke', 'rgba(250, 204, 21, 0.5)')
        .attr('stroke-width', 2)
        .attr('opacity', (d: any) => {
           // Basic check if it's on front face
           const center = projection.invert?.([width/2, height/2]);
           if(!center) return 0;
           const dist = d3.geoDistance(center, d.geometry.coordinates);
           return dist > Math.PI / 2 ? 0 : 0.8;
        })
        .style('pointer-events', 'auto')
        .on('mouseenter', (e, d: any) => {
          setActiveRegion(d.properties.name);
          d3.select(e.target).attr('fill', '#fff').attr('r', 6);
        })
        .on('mouseleave', (e) => {
          setActiveRegion(null);
          d3.select(e.target).attr('fill', '#facc15').attr('r', 4);
        });
    };

    render();

    // Auto rotate
    const timer = d3.timer(() => {
      if (!dragActive) {
        const rotate = projection.rotate();
        projection.rotate([rotate[0] + 0.1, rotate[1], rotate[2]]);
        render();
      }
    });

    return () => {
      timer.stop();
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[250px] flex items-center justify-center">
      <div ref={containerRef} className="absolute inset-0" />
      {activeRegion && (
        <div className="absolute top-4 left-4 bg-black/60 border border-yellow-500/50 p-2 pointer-events-none">
          <div className="text-[10px] text-yellow-500 font-mono tracking-widest uppercase mb-1">Target Identified</div>
          <div className="text-white text-xs font-mono">{activeRegion}</div>
        </div>
      )}
    </div>
  );
};
