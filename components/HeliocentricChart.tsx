
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Props {
  earthSign: string;
}

const HeliocentricChart: React.FC<Props> = ({ earthSign }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 400;
    const height = 400;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    // Sun
    g.append("circle")
      .attr("r", 15)
      .attr("fill", "url(#sun-gradient)")
      .style("filter", "drop-shadow(0 0 10px #fbbf24)");

    // Define Sun Gradient
    const defs = svg.append("defs");
    const sunGrad = defs.append("radialGradient")
      .attr("id", "sun-gradient");
    sunGrad.append("stop").attr("offset", "0%").attr("stop-color", "#fbbf24");
    sunGrad.append("stop").attr("offset", "100%").attr("stop-color", "#d97706");

    // Orbits
    const orbits = [50, 80, 110, 150];
    orbits.forEach(r => {
      g.append("circle")
        .attr("r", r)
        .attr("fill", "none")
        .attr("stroke", "#3730a3")
        .attr("stroke-dasharray", "4,4")
        .attr("opacity", 0.3);
    });

    // Zodiac Labels
    const zodiac = ["Ari", "Tau", "Gem", "Can", "Leo", "Vir", "Lib", "Sco", "Sag", "Cap", "Aqu", "Pis"];
    zodiac.forEach((d, i) => {
      const angle = (i * 30 - 90) * (Math.PI / 180);
      const x = 180 * Math.cos(angle);
      const y = 180 * Math.sin(angle);
      g.append("text")
        .attr("x", x)
        .attr("y", y)
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "central")
        .attr("fill", "#818cf8")
        .attr("font-size", "10px")
        .text(d);
    });

    // Earth (Soul) Position
    const earthOrbit = 110;
    const earthAngle = Math.random() * Math.PI * 2; // In a real app, calculate from date
    const ex = earthOrbit * Math.cos(earthAngle);
    const ey = earthOrbit * Math.sin(earthAngle);

    g.append("circle")
      .attr("cx", ex)
      .attr("cy", ey)
      .attr("r", 6)
      .attr("fill", "#60a5fa")
      .style("filter", "drop-shadow(0 0 5px #60a5fa)");

    g.append("text")
      .attr("x", ex)
      .attr("y", ey - 12)
      .attr("text-anchor", "middle")
      .attr("fill", "#f3f4f6")
      .attr("font-size", "10px")
      .text("Soul (Earth)");

  }, [earthSign]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-gray-900/50 rounded-xl border border-indigo-500/30">
      <h3 className="text-indigo-300 text-sm mb-4 font-semibold uppercase tracking-widest">Heliocentric Soul Projection</h3>
      <svg ref={svgRef} width="400" height="400" viewBox="0 0 400 400" />
      <p className="mt-4 text-xs text-gray-400 italic">Central Sun represents the Pure Essence. The Earth position determines the Soul's incarnation vector.</p>
    </div>
  );
};

export default HeliocentricChart;
