/* ==========================================================================
   Reusable inline-SVG visual components.
   Every function returns an SVG string that gets injected into a
   placeholder <div data-viz="..."> found in index.html.
   ========================================================================== */

const VIZ = {

  /* --- small octahedron glyph used in the nav dots and cover mark --- */
  octahedron(color = "#9b6bc9", size = 40, animate = false){
    const c = size/2;
    const r = size*0.36;
    return `
    <svg viewBox="0 0 ${size} ${size}" class="viz-octa ${animate ? 'spin' : ''}">
      <g stroke="${color}" stroke-width="1.4" fill="none" opacity=".85">
        <line x1="${c}" y1="${c-r}" x2="${c-r}" y2="${c}"/>
        <line x1="${c}" y1="${c-r}" x2="${c+r}" y2="${c}"/>
        <line x1="${c}" y1="${c+r}" x2="${c-r}" y2="${c}"/>
        <line x1="${c}" y1="${c+r}" x2="${c+r}" y2="${c}"/>
        <line x1="${c}" y1="${c-r}" x2="${c}" y2="${c+r}"/>
        <line x1="${c-r}" y1="${c}" x2="${c+r}" y2="${c}"/>
      </g>
      <circle cx="${c}" cy="${c}" r="3.2" fill="${color}"/>
      <circle cx="${c}" cy="${c-r}" r="2.4" fill="${color}"/>
      <circle cx="${c}" cy="${c+r}" r="2.4" fill="${color}"/>
      <circle cx="${c-r}" cy="${c}" r="2.4" fill="${color}"/>
      <circle cx="${c+r}" cy="${c}" r="2.4" fill="${color}"/>
    </svg>`;
  },

  /* --- animated 3D-ish octahedral complex, MLxL' style, for the cover --- */
  complexHero(color = "#9b6bc9"){
    return `
    <svg viewBox="0 0 400 400" class="viz-svg hero-complex">
      <defs>
        <radialGradient id="metalGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fff" stop-opacity=".9"/>
          <stop offset="35%" stop-color="${color}"/>
          <stop offset="100%" stop-color="${color}" stop-opacity=".4"/>
        </radialGradient>
      </defs>
      <g class="orbit-group">
        <ellipse cx="200" cy="200" rx="150" ry="60" fill="none" stroke="${color}" stroke-opacity=".25" stroke-width="1"/>
        <ellipse cx="200" cy="200" rx="60" ry="150" fill="none" stroke="${color}" stroke-opacity=".25" stroke-width="1"/>
        <ellipse cx="200" cy="200" rx="150" ry="150" fill="none" stroke="${color}" stroke-opacity=".18" stroke-width="1"/>
      </g>
      <g class="ligand-group">
        ${[0,60,120,180,240,300].map((deg,i)=>{
          const rad = deg*Math.PI/180;
          const rx = 150*Math.cos(rad), ry = 60*Math.sin(rad);
          return `<g class="ligand lig-${i}">
            <line x1="200" y1="200" x2="${200+rx}" y2="${200+ry}" stroke="${color}" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="3 4"/>
            <circle cx="${200+rx}" cy="${200+ry}" r="13" fill="${color}" fill-opacity=".85"/>
            <circle cx="${200+rx}" cy="${200+ry}" r="13" fill="none" stroke="#fff" stroke-opacity=".3"/>
          </g>`;
        }).join('')}
      </g>
      <circle cx="200" cy="200" r="30" fill="url(#metalGrad)"/>
      <circle cx="200" cy="200" r="30" fill="none" stroke="#fff" stroke-opacity=".4"/>
      <text x="200" y="206" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" fill="#0a1120" font-weight="600">M</text>
    </svg>`;
  },

  /* --- crystal-field / ligand-field splitting diagram --- */
  orbitalSplitting({t2gElectrons=3, egElectrons=0, deltaLabel="\u0394\u2092", color="#9b6bc9", lowSpin=false} = {}){
    const w=360,h=260;
    const t2gY = 190, egY = 70;
    const t2gXs=[70,140,210], egXs=[110,170];
    const dot = (x,y,filled)=> filled ? `<circle cx="${x}" cy="${y}" r="5.5" fill="${color}"/>` : '';
    let t2gDots='', egDots='';
    for(let i=0;i<3;i++){
      const n = i < Math.min(t2gElectrons,3) ? 1 : 0;
      const n2 = t2gElectrons>3 && i < (t2gElectrons-3) ? 1 : 0;
      if(n) t2gDots += dot(t2gXs[i]-4, t2gY-6, true);
      if(n2) t2gDots += dot(t2gXs[i]+4, t2gY-6, true);
    }
    for(let i=0;i<2;i++){
      const n = i < Math.min(egElectrons,2) ? 1 : 0;
      const n2 = egElectrons>2 && i < (egElectrons-2) ? 1 : 0;
      if(n) egDots += dot(egXs[i]-4, egY-6, true);
      if(n2) egDots += dot(egXs[i]+4, egY-6, true);
    }
    return `
    <svg viewBox="0 0 ${w} ${h}" class="viz-svg orbital-diagram">
      <line x1="40" y1="230" x2="40" y2="30" stroke="#5c6a8c" stroke-width="1"/>
      <text x="18" y="30" font-family="IBM Plex Mono" font-size="10" fill="#93a1c4">E</text>
      <line x1="40" y1="230" x2="130" y2="230" stroke="#5c6a8c" stroke-opacity=".4" stroke-dasharray="2 4"/>
      ${t2gXs.map(x=>`<line x1="${x-24}" y1="${t2gY}" x2="${x+24}" y2="${t2gY}" stroke="${color}" stroke-width="3" class="lvl draw"/>`).join('')}
      <text x="140" y="${t2gY+18}" font-family="IBM Plex Mono" font-size="11" fill="#93a1c4">t\u2082g</text>
      ${egXs.map(x=>`<line x1="${x-24}" y1="${egY}" x2="${x+24}" y2="${egY}" stroke="${color}" stroke-width="3" class="lvl draw"/>`).join('')}
      <text x="185" y="${egY+18}" font-family="IBM Plex Mono" font-size="11" fill="#93a1c4">e_g</text>
      <line x1="250" y1="${t2gY}" x2="250" y2="${egY}" stroke="#93a1c4" stroke-width="1.4" marker-end="url(#arrowUp)" marker-start="url(#arrowDown)"/>
      <text x="262" y="${(t2gY+egY)/2+4}" font-family="IBM Plex Mono" font-size="13" fill="${color}">${deltaLabel}</text>
      ${t2gDots}${egDots}
      <defs>
        <marker id="arrowUp" markerWidth="8" markerHeight="8" refX="4" refY="0" orient="auto"><path d="M0,4 L4,0 L8,4" fill="none" stroke="#93a1c4"/></marker>
        <marker id="arrowDown" markerWidth="8" markerHeight="8" refX="4" refY="8" orient="auto"><path d="M0,4 L4,8 L8,4" fill="none" stroke="#93a1c4"/></marker>
      </defs>
    </svg>`;
  },

  /* --- animated neural-network / descriptor pipeline --- */
  network({layers=[4,6,6,1], labels=["RAC\ndescriptors","hidden","hidden","property"], color="#3f6fe0"} = {}){
    const w=420, h=240, pad=40;
    const colX = layers.map((_,i)=> pad + i*((w-2*pad)/(layers.length-1)));
    const nodePos = layers.map((n,li)=>{
      const gap = h/(n+1);
      return Array.from({length:n}, (_,i)=>({x:colX[li], y:gap*(i+1)}));
    });
    let edges='';
    for(let li=0; li<layers.length-1; li++){
      nodePos[li].forEach((a,ai)=>{
        nodePos[li+1].forEach((b,bi)=>{
          const delay = (li*0.35 + (ai+bi)*0.05).toFixed(2);
          edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${color}" stroke-opacity=".22" stroke-width="1" class="edge-line pulse" style="animation-delay:${delay}s"/>`;
        });
      });
    }
    let nodes='';
    nodePos.forEach((col,li)=>{
      col.forEach((p,ni)=>{
        const delay = (li*0.25).toFixed(2);
        nodes += `<circle cx="${p.x}" cy="${p.y}" r="6" fill="${color}" class="node-dot glow" style="animation-delay:${delay}s"/>`;
      });
    });
    const labelRow = colX.map((x,i)=>`<text x="${x}" y="${h+22}" text-anchor="middle" font-family="IBM Plex Mono" font-size="9.5" fill="#93a1c4">${(labels[i]||'').split('\n').join(' ')}</text>`).join('');
    return `<svg viewBox="0 0 ${w} ${h+34}" class="viz-svg net-diagram">${edges}${nodes}${labelRow}</svg>`;
  },

  /* --- horizontal animated bar chart for real reported metrics --- */
  barChart(data /* [{label, value, max, unit, color}] */){
    const w=440, rowH=46, pad=150;
    const h = data.length*rowH + 20;
    const rows = data.map((d,i)=>{
      const y = 14 + i*rowH;
      const pct = Math.max(0.04, d.value/d.max);
      const barW = (w-pad-30)*pct;
      return `
      <text x="0" y="${y+6}" font-family="IBM Plex Mono" font-size="11" fill="#c7cfe6">${d.label}</text>
      <rect x="${pad}" y="${y-8}" width="${w-pad-30}" height="16" rx="4" fill="#182543"/>
      <rect x="${pad}" y="${y-8}" width="0" height="16" rx="4" fill="${d.color||'#3f6fe0'}" class="grow-bar" data-w="${barW}"/>
      <text x="${pad + barW + 10}" y="${y+6}" font-family="IBM Plex Mono" font-size="11" fill="#eaeefb">${d.value}${d.unit||''}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" class="viz-svg bar-chart">${rows}</svg>`;
  },

  /* --- workflow / pipeline diagram with a traveling pulse --- */
  pipeline(steps, color="#c2632e"){
    const w=760, h=140, n=steps.length;
    const gap = (w-80)/(n-1);
    const nodes = steps.map((s,i)=>{
      const x = 40 + i*gap;
      return `<g>
        <circle cx="${x}" cy="60" r="26" fill="#101b30" stroke="${color}" stroke-width="1.6"/>
        <text x="${x}" y="65" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="${color}">${i+1}</text>
        <foreignObject x="${x-58}" y="94" width="116" height="46">
          <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter;font-size:11.5px;line-height:1.35;color:#c7cfe6;text-align:center">${s}</div>
        </foreignObject>
      </g>`;
    }).join('');
    const lines = steps.slice(0,-1).map((_,i)=>{
      const x1 = 40+i*gap+26, x2 = 40+(i+1)*gap-26;
      return `<line x1="${x1}" y1="60" x2="${x2}" y2="60" stroke="${color}" stroke-opacity=".4" stroke-width="1.6" stroke-dasharray="5 5" class="flow-line"/>`;
    }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" class="viz-svg pipeline-diagram">${lines}${nodes}</svg>`;
  },

  /* --- row of color swatches, real complex colors used as a legend --- */
  swatchRow(swatches /* [{color,label}] */){
    return `<div class="swatch-row">${swatches.map(s=>`
      <div class="swatch-chip">
        <span class="chip-color" style="background:${s.color}"></span>
        <span class="chip-label">${s.label}</span>
      </div>`).join('')}</div>`;
  }
};

function mountVisuals(){
  document.querySelectorAll('[data-viz]').forEach(el=>{
    const kind = el.getAttribute('data-viz');
    let html = '';
    try{
      const opts = el.getAttribute('data-opts');
      const parsed = opts ? JSON.parse(opts) : undefined;
      if(kind === 'octahedron') html = VIZ.octahedron(parsed?.color, parsed?.size, parsed?.animate);
      if(kind === 'hero') html = VIZ.complexHero(parsed?.color);
      if(kind === 'splitting') html = VIZ.orbitalSplitting(parsed);
      if(kind === 'network') html = VIZ.network(parsed);
      if(kind === 'bars') html = VIZ.barChart(parsed);
      if(kind === 'pipeline') html = VIZ.pipeline(parsed.steps, parsed.color);
      if(kind === 'swatches') html = VIZ.swatchRow(parsed);
    }catch(e){ console.error('viz mount error', kind, e); }
    el.innerHTML = html;
  });

  // trigger bar-grow animation once mounted & visible
  requestAnimationFrame(()=>{
    document.querySelectorAll('.grow-bar').forEach(r=>{
      const w = r.getAttribute('data-w');
      setTimeout(()=> r.setAttribute('width', w), 250);
    });
  });
}

document.addEventListener('DOMContentLoaded', mountVisuals);
