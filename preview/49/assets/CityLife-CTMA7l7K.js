const p=[12.49232,41.89025],h=-26*Math.PI/180,E=[Math.cos(h),0,-Math.sin(h),0,0,1,0,0,Math.sin(h),0,Math.cos(h),0,0,0,0,1],w=94.5,F=78,A=.47,v=.365,S=.9,P=.9,y=6.2,C=37,x=16.8,l=250,B=`#version 300 es
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_px;
uniform float u_bias;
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
  // The Colosseum mesh pushes itself toward the camera to clear the modern ground;
  // match and slightly exceed it, or the figures sink behind the seat surface.
  gl_Position = clip;
  gl_Position.z -= gl_Position.w * u_bias;
  v_col = a_col;
}`,I=`#version 300 es
precision mediump float;
in vec3 v_col;
out vec4 outColor;
void main() { outColor = vec4(v_col, 1.0); }`,R=[[.72,.31,.22],[.8,.72,.55],[.55,.42,.3],[.68,.6,.45],[.62,.28,.24],[.75,.66,.52]],L=[.78,.62,.28];function U(){const e=[];let t=7;const r=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<300;o++){const n=.15+r()*.3,a=A+n*(S-A),s=v+n*(P-v),c=r()*Math.PI*2;e.push({x:a*w*Math.cos(c),z:s*F*Math.sin(c),y:y+n*(C-y)+.9,col:R[Math.floor(r()*R.length)],phase:r()*6.28})}for(let o=0;o<2;o++)e.push({x:-6+o*12,z:4-o*8,y:.3,col:L,phase:o*2.1});return e}function M(e,t,r){const o=e.createShader(t);if(!o)throw Error("Could not allocate life shader");if(e.shaderSource(o,r),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))return o;throw e.deleteShader(o),Error("Could not compile life shader")}function O(e){const t=U(),r=e.createProgram(),o=e.createVertexArray(),n=[],a=[];if(!r||!o)throw Error("Could not allocate life layer");a.push(M(e,e.VERTEX_SHADER,B),M(e,e.FRAGMENT_SHADER,I));for(const i of a)e.attachShader(r,i);if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error("Could not link life layer");e.bindVertexArray(o);const s=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),n.push(c);const u=new Float32Array(t.length*3),d=new Float32Array(t.length*3),m=new Float32Array(t.length);t.forEach((i,f)=>{u.set([i.x,i.y,i.z],f*3),d.set(i.col,f*3),m[f]=i.phase});for(const[i,f,T]of[[1,u,3],[2,d,3],[3,m,1]]){const _=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,_),e.bufferData(e.ARRAY_BUFFER,f,e.STATIC_DRAW),e.enableVertexAttribArray(i),e.vertexAttribPointer(i,T,e.FLOAT,!1,0,0),e.vertexAttribDivisor(i,1),n.push(_)}return e.bindVertexArray(null),{program:r,vao:o,buffers:n,shaders:a,count:t.length,mvp:e.getUniformLocation(r,"u_mvp"),time:e.getUniformLocation(r,"u_time"),px:e.getUniformLocation(r,"u_px"),bias:e.getUniformLocation(r,"u_bias")}}function b(e,t,r){for(let o=0;o<4;o++)for(let n=0;n<4;n++)r[o*4+n]=e[0+n]*t[o*4+0]+e[4+n]*t[o*4+1]+e[8+n]*t[o*4+2]+e[12+n]*t[o*4+3];return r}function D(e){let t;const r=new Float64Array(16),o=new Float32Array(16);let n=!1;return{id:"city3d-life",type:"custom",renderingMode:"3d",onAdd(a,s){if(s instanceof WebGL2RenderingContext)try{t=O(s)}catch{t=void 0}},render(a,s){if(!t||!(a instanceof WebGL2RenderingContext)||a.isContextLost()||e.getZoom()<x)return;const c=e.queryTerrainElevation(p)??0;b(e.transform.getMatrixForModel(p,c+1.4),E,r),b(s.defaultProjectionData.mainMatrix,r,o);const u=Math.floor(performance.now()/l)*(l/1e3);a.useProgram(t.program),a.uniformMatrix4fv(t.mvp,!1,o),a.uniform1f(t.time,u),a.uniform1f(t.bias,.0032),a.uniform1f(t.px,Math.min(.014,.0053*Math.pow(2,e.getZoom()-x))),a.bindVertexArray(t.vao),a.drawArraysInstanced(a.TRIANGLES,0,6,t.count),a.bindVertexArray(null),!n&&!e.isMoving()&&(n=!0,setTimeout(()=>{n=!1,e.isMoving()||e.triggerRepaint()},l))},onRemove(){t=void 0}}}export{D as lifeLayer};
