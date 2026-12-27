const A=[12.49232,41.89025],l=-26*Math.PI/180,F=[Math.cos(l),0,-Math.sin(l),0,0,1,0,0,Math.sin(l),0,Math.cos(l),0,0,0,0,1],S=94.5,b=78,p=.47,v=.365,w=.9,P=.9,y=6.2,B=37,x=16.8,h=250,C=`#version 300 es
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_px;
layout(location=0) in vec2 a_corner;
layout(location=1) in vec3 a_pos;
layout(location=2) in vec3 a_col;
layout(location=3) in float a_phase;
out vec3 v_col;
void main() {
  float sway = sin(u_time * 1.6 + a_phase) * 0.06;
  vec4 clip = u_mvp * vec4(a_pos.x + sway, a_pos.y, a_pos.z, 1.0);
  // Figures are tall and thin: full u_px of height, a third of it across.
  clip.xy += vec2((a_corner.x - 0.5) * 0.34, a_corner.y) * u_px * clip.w;
  gl_Position = clip;
  v_col = a_col;
}`,I=`#version 300 es
precision mediump float;
in vec3 v_col;
out vec4 outColor;
void main() { outColor = vec4(v_col, 1.0); }`,R=[[.72,.31,.22],[.8,.72,.55],[.55,.42,.3],[.68,.6,.45],[.62,.28,.24],[.75,.66,.52]],L=[.78,.62,.28];function U(){const o=[];let e=7;const r=()=>(e=e*16807%2147483647)/2147483647;for(let t=0;t<300;t++){const n=.15+r()*.3,a=p+n*(w-p),c=v+n*(P-v),s=r()*Math.PI*2;o.push({x:a*S*Math.cos(s),z:c*b*Math.sin(s),y:y+n*(B-y)+.9,col:R[Math.floor(r()*R.length)],phase:r()*6.28})}for(let t=0;t<2;t++)o.push({x:-6+t*12,z:4-t*8,y:.3,col:L,phase:t*2.1});return o}function M(o,e,r){const t=o.createShader(e);if(!t)throw Error("Could not allocate life shader");if(o.shaderSource(t,r),o.compileShader(t),o.getShaderParameter(t,o.COMPILE_STATUS))return t;throw o.deleteShader(t),Error("Could not compile life shader")}function O(o){const e=U(),r=o.createProgram(),t=o.createVertexArray(),n=[],a=[];if(!r||!t)throw Error("Could not allocate life layer");a.push(M(o,o.VERTEX_SHADER,C),M(o,o.FRAGMENT_SHADER,I));for(const i of a)o.attachShader(r,i);if(o.linkProgram(r),!o.getProgramParameter(r,o.LINK_STATUS))throw Error("Could not link life layer");o.bindVertexArray(t);const c=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),s=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,s),o.bufferData(o.ARRAY_BUFFER,c,o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),n.push(s);const u=new Float32Array(e.length*3),d=new Float32Array(e.length*3),_=new Float32Array(e.length);e.forEach((i,f)=>{u.set([i.x,i.y,i.z],f*3),d.set(i.col,f*3),_[f]=i.phase});for(const[i,f,E]of[[1,u,3],[2,d,3],[3,_,1]]){const m=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,m),o.bufferData(o.ARRAY_BUFFER,f,o.STATIC_DRAW),o.enableVertexAttribArray(i),o.vertexAttribPointer(i,E,o.FLOAT,!1,0,0),o.vertexAttribDivisor(i,1),n.push(m)}return o.bindVertexArray(null),{program:r,vao:t,buffers:n,shaders:a,count:e.length,mvp:o.getUniformLocation(r,"u_mvp"),time:o.getUniformLocation(r,"u_time"),px:o.getUniformLocation(r,"u_px")}}function T(o,e,r){for(let t=0;t<4;t++)for(let n=0;n<4;n++)r[t*4+n]=o[0+n]*e[t*4+0]+o[4+n]*e[t*4+1]+o[8+n]*e[t*4+2]+o[12+n]*e[t*4+3];return r}function D(o){let e;const r=new Float64Array(16),t=new Float32Array(16);let n=!1;return{id:"city3d-life",type:"custom",renderingMode:"3d",onAdd(a,c){if(c instanceof WebGL2RenderingContext)try{e=O(c)}catch{e=void 0}},render(a,c){if(!e||!(a instanceof WebGL2RenderingContext)||a.isContextLost()||o.getZoom()<x)return;const s=o.queryTerrainElevation(A)??0;T(o.transform.getMatrixForModel(A,s+1.4),F,r),T(c.defaultProjectionData.mainMatrix,r,t);const u=Math.floor(performance.now()/h)*(h/1e3);a.useProgram(e.program),a.uniformMatrix4fv(e.mvp,!1,t),a.uniform1f(e.time,u),a.uniform1f(e.px,Math.min(.014,.0053*Math.pow(2,o.getZoom()-x))),a.bindVertexArray(e.vao),a.drawArraysInstanced(a.TRIANGLES,0,6,e.count),a.bindVertexArray(null),!n&&!o.isMoving()&&(n=!0,setTimeout(()=>{n=!1,o.isMoving()||o.triggerRepaint()},h))},onRemove(){e=void 0}}}export{D as lifeLayer};
