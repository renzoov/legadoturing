// El peón: la forma está en «forma»; el material, en «material». Justo lo que separó Hanrahan. Se dibuja con la tarjeta gráfica (WebGL).
export interface Material { color: [number, number, number]; brillo: number; aspereza: number; luz: number; metal: number; veta: number }
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', FS = `precision highp float;uniform vec2 R,L;uniform vec3 C;uniform vec4 M;uniform float V,G;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float forma(vec3 p){vec2 q=vec2(length(p.xz),p.y);float d=length(max(abs(q-vec2(0.,.1))-vec2(.6,.05),0.))-.05;d=sm(d,length(q-vec2(.44,.27))-.13,.06);d=sm(d,max(q.x-.44,abs(q.y-.22)-.13),.05);
float r=.15+.27*exp(-max(q.y-.34,0.)*3.4);d=sm(d,max((q.x-r)*.72,max(q.y-1.27,.2-q.y)),.07);vec2 c=(q-vec2(0.,1.27))/vec2(.37,.075);d=sm(d,(length(c)-1.)*.06,.03);return sm(d,length(q-vec2(0.,1.6))-.32,.035);}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*forma(p+e.xyy)+e.yyx*forma(p+e.yyx)+e.yxy*forma(p+e.yxy)+e.xxx*forma(p+e.xxx));}
float az(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
float ru(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(az(i),az(i+vec3(1,0,0)),f.x),mix(az(i+vec3(0,1,0)),az(i+vec3(1,1,0)),f.x),f.y),mix(mix(az(i+vec3(0,0,1)),az(i+vec3(1,0,1)),f.x),mix(az(i+vec3(0,1,1)),az(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ru(p)*.5+ru(p*2.1)*.27+ru(p*4.3)*.15+ru(p*8.7)*.08;}
vec3 cielo(vec3 d,float s){float v=smoothstep(.86-s*.3,.97+s*.1,d.y*.6-d.x*.55+.35)*2.2;float w=smoothstep(.72-s*.4,.86+s*.3,d.x*.95+d.y*.12)*.9;return mix(vec3(.05,.13,.1),vec3(.3,.48,.42),smoothstep(-.3,1.,d.y))+v*vec3(1.,.95,.85)+w*vec3(1.,.62,.68);}
vec3 material(vec3 p,vec3 n,vec3 v,vec3 l,float so){vec3 c=C;if(V>0.){float k=abs(sin(p.y*5.+p.x*3.+fb(p*3.2)*9.));c=mix(c*vec3(.34,.38,.4),c,mix(1.,smoothstep(0.,.32,k),V));c*=.88+.2*fb(p*5.);}
float d=max(dot(n,l),0.)*so,a=max(M.y*M.y,.004);vec3 h=normalize(l+v);float nh=max(dot(n,h),0.),t=nh*nh*(a*a-1.)+1.,sp=min(a*a/(3.1416*t*t),40.);vec3 f0=mix(vec3(.05),c,M.w),fr=f0+(1.-f0)*pow(1.-max(dot(n,v),0.),5.);
float s=0.;for(int i=1;i<6;i++){float e=float(i)*.11;s+=clamp(forma(p+l*e)/e*.5+.5,0.,1.);}s/=5.;float gr=clamp(-forma(p-n*.16)/.16,0.,1.);
vec3 dentro=pow(c,vec3(1.6))*(s*1.5+(1.-gr)*.55)*M.z*2.;float ao=clamp(.45+forma(p+n*.2)*2.7,0.,1.);
vec3 o=c*(d*2.1+.3*ao*(.6+.4*n.y))*(1.-M.w)*(1.-M.z*.6)+dentro*(1.-M.w);o+=fr*sp*d*M.x*1.1;o+=fr*cielo(reflect(-v,n),M.y)*ao*(M.x*1.3+M.w*.5);return o;}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/min(R.x,R.y);vec3 o=vec3(0.,1.75,5.2),t=vec3(0.,.9,0.),w=normalize(t-o),r=normalize(cross(w,vec3(0,1,0))),U=cross(r,w),d=normalize(u.x*r+u.y*U+3.75*w);vec3 l=normalize(vec3(L.x*1.5,1.25,.75-L.y*1.1));float k=3.6,h=1.;bool si=false;
for(int i=0;i<90;i++){vec3 p=o+d*k;h=forma(p);if(h<.0012){si=true;break;}k+=h*.85;if(k>8.)break;}
vec3 c;float A=1.;if(si){vec3 p=o+d*k,n=nor(p);float so=1.,e=.05;for(int i=0;i<26;i++){float q=forma(p+n*.01+l*e);so=min(so,9.*q/e);e+=clamp(q,.03,.2);if(so<.02||e>2.5)break;}c=material(p,n,-d,l,clamp(so,0.,1.));}
else{float f=-o.y/d.y;vec3 p=o+d*f;if(f>0.&&max(abs(p.x),abs(p.z))<1.125){float so=1.,e=.03;for(int i=0;i<34;i++){float q=forma(p+l*e);so=min(so,7.*q/e);e+=clamp(q,.03,.2);if(so<.02||e>3.)break;}so=clamp(so,0.,1.);float q=mod(floor((p.x+.375)/.75)+floor((p.z+.375)/.75),2.);vec3 b=mix(vec3(.93,.87,.76),vec3(.1,.27,.21),q);float ao=clamp(.35+forma(p+vec3(0,.12,0))*2.4,0.,1.);c=b*(.28*ao+so*1.05*max(l.y,0.));c+=C*(1.-so)*M.z*.32*(1.-ao*.5);vec3 rr=reflect(d,vec3(0,1,0));float z=.02;bool g=false;for(int i=0;i<34;i++){float y=forma(p+rr*z);if(y<.006){g=true;break;}z+=y;if(z>4.)break;}if(g){vec3 pp=p+rr*z;c=mix(c,material(pp,nor(pp),-rr,l,.8),.14);}}else{c=vec3(0.);A=0.;}}
c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*A,A);}`;

// Devuelve una función que redibuja con otro material o con la luz en otro sitio, o null si el navegador no tiene WebGL
export function peon(cv: HTMLCanvasElement) {
  const g = cv.getContext('webgl', { preserveDrawingBuffer: true, premultipliedAlpha: true }); if (!g) return null;
  const p = g.createProgram()!; for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]] as [number, string][]) { const x = g.createShader(t)!; g.shaderSource(x, s); g.compileShader(x); g.attachShader(p, x); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p), g.getAttachedShaders(p)!.map((x) => g.getShaderInfoLog(x)).join()); return null; }
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(p, 'p'), 2, g.FLOAT, false, 0, 0);
  const u = (n: string) => g.getUniformLocation(p, n), [R, L, C, M, V] = ['R', 'L', 'C', 'M', 'V'].map(u); let cola = 0, m: Material, l: [number, number] = [-.55, 0];
  const va = () => { cola = 0; g.viewport(0, 0, cv.width, cv.height); g.uniform2f(R, cv.width, cv.height); g.uniform2f(L, ...l); g.uniform3f(C, ...(m.color.map((x) => (x / 255) ** 2.2) as [number, number, number])); g.uniform4f(M, m.brillo, m.aspereza, m.luz, m.metal); g.uniform1f(V, m.veta); g.drawArrays(g.TRIANGLES, 0, 3); };
  return (n?: Material, k?: [number, number]) => { if (n) m = n; if (k) l = k; if (m) cola ||= requestAnimationFrame(va); };
}
export const MATERIALES: Record<string, Material> = {
  Plástico: { color: [226, 52, 62], brillo: 1, aspereza: .22, luz: 0, metal: 0, veta: 0 }, Mármol: { color: [240, 236, 228], brillo: .9, aspereza: .2, luz: .35, metal: 0, veta: 1 }, Jade: { color: [92, 196, 134], brillo: 1, aspereza: .16, luz: 1, metal: 0, veta: 0 }, Piel: { color: [236, 160, 128], brillo: .45, aspereza: .5, luz: .8, metal: 0, veta: 0 }, Oro: { color: [255, 196, 84], brillo: 1, aspereza: .24, luz: 0, metal: 1, veta: 0 },
};
