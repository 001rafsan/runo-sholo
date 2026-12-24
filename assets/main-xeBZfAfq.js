import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$n as n,A as r,An as i,At as a,B as o,Bn as s,C as c,Cn as l,Ct as u,D as d,Dt as f,Et as p,F as m,Fn as h,G as g,Gn as _,H as v,I as y,In as b,J as x,Jn as S,K as C,Kn as w,L as T,Ln as E,M as D,Mn as O,Mt as k,N as A,Nn as j,O as M,On as ee,Ot as N,P as te,Pt as ne,Q as re,Qn as P,R as ie,Rn as ae,Rt as oe,S as F,Sn as se,St as ce,T as le,Tt as ue,U as de,Un as fe,V as pe,Vn as me,W as he,X as ge,Xn as I,Y as _e,Yn as et,Z as tt,Zn as nt,_ as rt,_n as it,_t as L,a as at,ar as ot,at as st,b as ct,bn as lt,bt as ut,c as dt,cr as ft,ct as pt,d as mt,dr as R,dt as ht,er as gt,et as _t,f as z,fr as en,ft as tn,g as nn,gn as rn,gt as an,h as B,hn as on,ht as V,i as H,ir as sn,it as cn,jn as ln,jt as un,k as dn,kn as fn,kt as pn,l as mn,lr as hn,lt as gn,m as _n,mt as er,n as tr,nr,o as U,or as rr,p as ir,pt as ar,q as or,qn as sr,r as cr,rr as lr,rt as ur,s as dr,sr as fr,st as pr,t as mr,tr as hr,tt as gr,u as _r,ur as ei,ut as ti,v as ni,vn as ri,vt as ii,w as ai,wt as oi,x as si,xn as ci,xt as li,y as ui,yt as di,z as fi,zn as pi,zt as mi}from"./guard-CNs09-nM.js";function hi(e){let t=[],n=new Map,r=(e,r)=>{let i=e+`,`+r;return n.has(i)||(n.set(i,t.length),t.push([e,r])),n.get(i)},i=[],a=e=>i.push(e.map(([e,t])=>r(e,t)));for(let e=0;e<5;e++)a([0,1,2,3,4].map(t=>[t,e]));for(let t=0;t<5;t++)a((t===2&&e?[-2,-1,0,1,2,3,4,5,6]:[0,1,2,3,4]).map(e=>[t,e]));a([[0,0],[1,1],[2,2],[3,3],[4,4]]),a([[4,0],[3,1],[2,2],[1,3],[0,4]]),e?(a([[0,-2],[1,-1],[2,0],[3,1],[4,2]]),a([[4,-2],[3,-1],[2,0],[1,1],[0,2]]),a([[0,2],[1,3],[2,4],[3,5],[4,6]]),a([[4,2],[3,3],[2,4],[1,5],[0,6]]),a([[1,-1],[2,-1],[3,-1]]),a([[0,-2],[2,-2],[4,-2]]),a([[1,5],[2,5],[3,5]]),a([[0,6],[2,6],[4,6]])):(a([[2,0],[3,1],[4,2]]),a([[2,0],[1,1],[0,2]]),a([[0,2],[1,3],[2,4]]),a([[4,2],[3,3],[2,4]]));let o=t.length,s=[...Array(o)].map(()=>new Set),c=[...Array(o)].map(()=>[]);for(let e of i)for(let t=0;t<e.length;t++)t+1<e.length&&(s[e[t]].add(e[t+1]),s[e[t+1]].add(e[t])),t+2<e.length&&(c[e[t]].push([e[t+1],e[t+2]]),c[e[t+2]].push([e[t+1],e[t]]));let l=Array(o).fill(0);return t.forEach(([t,n],r)=>{e?n<2?l[r]=2:n>2&&(l[r]=1):n<2||n===2&&t<2?l[r]=2:(n>2||n===2&&t>2)&&(l[r]=1)}),{P:t,lines:i,adj:s.map(e=>[...e]),jump:c,start:l}}var gi={classic:hi(!0),quick:hi(!1)},_i={classic:{quiet:30,cap:140},quick:{quiet:24,cap:90}};function ea(e,t,n,r=-1){let i=n+1,a=[],o=r>=0?[r]:e.map((e,t)=>e===i?t:-1).filter(e=>e>=0);for(let n of o){for(let[r,o]of t.jump[n])e[r]&&e[r]!==i&&!e[o]&&a.push({t:`move`,from:n,to:o,cap:r});if(r<0)for(let r of t.adj[n])e[r]||a.push({t:`move`,from:n,to:r})}return r>=0&&a.push({t:`stop`}),a}var ta=class e{constructor({n:e=2,rnd:t=Math.random,rules:n=`classic`}={}){let r=_i[n]||_i.classic,i=gi[n]||gi.classic;e=e===4?4:2,Object.assign(this,{n:e,rnd:t,rules:n,next:[0,0],round:1,over:!1,winner:-1,winners:[],gained:0,prize:0,phase:`play`,chain:-1,quiet:0,limit:r.quiet,cap:r.cap,plies:0,last:null,board:i.start.slice(),taken:[0,0],made:[0,0]}),this.total=this.board.filter(e=>e===1).length,this.sd=Math.floor(t()*2),this.first=this.sd,this.turn=this.seat(this.sd)}seat(e){let t=[...Array(this.n).keys()].filter(t=>t%2===e);return t[this.next[e]%t.length]}get L(){return gi[this.rules]||gi.classic}left(e){return this.board.filter(t=>t===e+1).length}moves(){return this.over?[]:ea(this.board,this.L,this.sd,this.chain)}act(e,t){if(this.over||e!==this.turn||!t)return!1;let n=this.sd;if(t.t===`stop`){if(this.chain<0)return!1;let t={t:`stop`};return this.chain=-1,this.last={p:e,...t},this.pass(t),t}let r=this.moves().find(e=>e.t===`move`&&e.from===t.from&&e.to===t.to);if(!r)return!1;this.plies++;let i=this.board;i[r.to]=i[r.from],i[r.from]=0;let a={t:`move`,from:r.from,to:r.to};if(r.cap!=null){if(i[r.cap]=0,a.cap=r.cap,this.taken[n]++,this.quiet=0,!this.left(1-n))return this.last={p:e,...a},this.finish([n],`all`),a.end=!0,a;if(ea(i,this.L,n,r.to).length>1)return this.chain=r.to,a.more=!0,this.last={p:e,...a},a}else this.quiet++;return this.chain=-1,this.last={p:e,...a},this.pass(a),a}pass(e){let t=1-this.sd;if(t===this.first&&this.round++,this.next[this.sd]++,this.quiet>=this.limit||this.plies>=this.cap){let t=this.left(0),n=this.left(1);this.finish(t===n?[0,1]:[t>n?0:1],`quiet`),e.end=!0}else this.sd=t,this.turn=this.seat(t),this.moves().length||(this.finish([1-t],`stuck`),e.end=!0)}finish(e,t){this.phase=`over`,this.over=!0,this.why=t,this.winSides=e,this.winners=[...Array(this.n).keys()].filter(t=>e.includes(t%2)),this.winner=this.winners[0],this.turn=this.winner,this.gained=30+this.left(e[0])*3,this.prize=this.gained}snapshot(){let{rnd:e,...t}=this;return JSON.parse(JSON.stringify(t))}static fromSnapshot(t,n=Math.random){let r=Object.create(e.prototype);return Object.assign(r,JSON.parse(JSON.stringify(t)),{rnd:n}),r}},na=e=>ta.fromSnapshot(e);function ra(e,t,n,r,i,a,o,s){let c=ea(e,t,n,r),l=e.filter(e=>e===s+1).length,u=e.filter(e=>e&&e!==s+1).length;if(!u)return 100;if(!l)return-100;if(i<=0||!c.length)return!c.length&&r<0?n===s?-100:100:l-u;let d=n===s,f=d?-1/0:1/0;for(let r of c){let c;if(r.t===`stop`)c=ra(e,t,1-n,-1,i-1,a,o,s);else{let l=e.slice();l[r.to]=l[r.from],l[r.from]=0;let u=1-n,d=-1;r.cap!=null&&(l[r.cap]=0,ea(l,t,n,r.to).length>1&&(u=n,d=r.to)),c=ra(l,t,u,d,i-1,a,o,s)}if(d?(f=Math.max(f,c),a=Math.max(a,c)):(f=Math.min(f,c),o=Math.min(o,c)),o<=a)break}return f}function ia(e,t=Math.random){if(e.over)return null;let n=e.sd,r=e.moves();if(!r.length)return null;let i=e.L,a=null,o=-1/0;for(let s of r){let r;if(s.t===`stop`)r=ra(e.board,i,1-n,-1,2,-1/0,1/0,n);else{let t=e.board.slice();t[s.to]=t[s.from],t[s.from]=0;let a=1-n,o=-1;s.cap!=null&&(t[s.cap]=0,ea(t,i,n,s.to).length>1&&(a=n,o=s.to)),r=ra(t,i,a,o,2,-1/0,1/0,n)}r+=t()*.4,s.cap!=null&&(r+=.1),r>o&&(o=r,a=s)}return a.t===`stop`?{t:`stop`}:{t:`move`,from:a.from,to:a.to}}var aa={id:`sholo`,min:2,max:4,modes:[2,4],mode:2},oa=[`classic`,`quick`],sa=({n:e,rnd:t,rules:n})=>new ta({n:e,rnd:t,rules:n});function ca(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function la(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ua=class extends n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new M(5,5,5),i=new ln({name:`CubemapFromEquirect`,uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new L(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gn),new ie(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},da=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ie(1,10,null),this._boxMesh=new L(new M(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ha(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ma(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ha(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ma(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fa(e,t,n){return new ua(e,{minFilter:ti,generateMipmaps:t,type:cn,colorSpace:tn,depthBuffer:n})}function pa(e,t,n){return new ln({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ma(e){return pa(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ha(e){return pa(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ga=256,_a=256,eo=512,to=class{constructor(e){this._cubeMapGenerator=new da(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ot(6/i),16),ga),o=Math.min(2*a,_a),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fa(a,!1,!1),n.texture.minFilter=gn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=no());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ot(n),_a),eo);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function no(){return pa(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var G={common:{diffuse:{value:new m(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new m(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new m(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new m(0xffffff)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},ro={basic:{uniforms:hn([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:hn([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new m(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:hn([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new m(0)},specular:{value:new m(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:hn([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new m(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:hn([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new m(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:hn([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:hn([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:hn([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:hn([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:hn([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:hn([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:hn([G.common,G.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:hn([G.lights,G.fog,{color:{value:new m(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};ro.physical={uniforms:hn([ro.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new m(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new m(0)},specularColor:{value:new m(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var io={r:0,b:0,g:0},ao=new an,oo=new V;oo.set(-1,0,0,0,1,0,0,0,1);function so(e,t,n,r,i,a){let o=new m(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?_(e):t.get(n)}return n}function _(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new to(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function v(t,r){t.getRGB(io,fr(e)),n.buffers.color.setClear(io.r,io.g,io.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=g(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(l===void 0&&(l=new L(new M(1,1,1),new ln({name:`BackgroundCubeMaterial`,uniforms:hr(ro.backgroundCube.uniforms),vertexShader:ro.backgroundCube.vertexShader,fragmentShader:ro.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ao.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(oo),l.material.toneMapped=y.getTransfer(i.colorSpace)!==fn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new L(new pn(2,2),new ln({name:`BackgroundMaterial`,uniforms:hr(ro.background.uniforms),vertexShader:ro.background.vertexShader,fragmentShader:ro.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=y.getTransfer(i.colorSpace)!==fn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function co(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function lo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function uo(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new N,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var po=256,mo=3,ho=20,go=256,_o=16,es=3,ts=new I,ns=new m,rs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new da(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ts}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ns));let h=new ie(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(po,ot(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?po:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fa(e,!1,!1),n=Math.log2(e)-mo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fa(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=is(),this._integrationMaterial=as());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_o);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-es)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(go*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=os());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function is(){return pa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${go}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function as(){return pa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_o}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function os(){return pa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ho}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ss(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ua(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ls(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?pi:ae)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function us(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ds(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:sn(`WebGLInfo: Unknown draw mode:`,r)}}}}function fs(e,n,r){let i=new WeakMap,a=new nt;return{update:function(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=i.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,r=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),r===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>n.maxTextureSize&&(h=Math.ceil(m/n.maxTextureSize),m=n.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new de(g,m,h,d);_.type=t,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let n=c[t],i=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<n.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(n,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),r===!0&&(a.fromBufferAttribute(i,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),o===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}f={count:d,texture:_,size:new et(m,h)},i.set(s,f);function y(){_.dispose(),i.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,r);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,r),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function ps(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ms={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hs(e,t,i,a,o,s){let c=new n(t,i,{type:e,depthBuffer:o,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new r;f.setAttribute(`position`,new re([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new re([0,2,0,0,2,0],2));let m=new it({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new L(f,m),g=new p(-1,1,1,-1,0,1),_=null,v=null,b=!1,x,S=null,w=[],T=!1,E=performance.now();this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<w.length;n++){let r=w[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){w=e,T=w.length>0&&w[0].isRenderPass===!0;let t=c.width,r=c.height;w.length>0&&l===null&&(l=new n(t,r,{type:cn,depthBuffer:!1,stencilBuffer:!1}),u=new n(t,r,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let i=o===!0&&w.some(e=>e.needsDepthTexture===!0);i!==(c.depthTexture!==null)&&(i===!0&&d===null&&(d=new or(t,r),s===!0&&(d.format=C,d.type=fe)),c.dispose(),c.depthTexture=i?d:null,c.resolveDepthBuffer=i,c.storeMultisampledDepthBuffer=i);for(let e=0;e<w.length;e++){let n=w[e];n.setSize&&n.setSize(t,r),i&&n.needsDepthTexture===!0&&n.setDepthTexture&&n.setDepthTexture(d)}},this.begin=function(e,t){if(b||e.toneMapping===0&&w.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return T===!1&&e.setRenderTarget(c),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return T},this.end=function(e){e.toneMapping=x,b=!0;let t=performance.now(),n=(t-E)/1e3;E=t;let r=c,i=l;for(let t=0;t<w.length;t++){let a=w[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},y.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=ms[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(h,g),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),m.dispose()}}var gs=new b,_s=new or(1,1),ec=new fi(1),tc=new de,nc=new v,rc=new o,ic=[],ac=[],oc=new Float32Array(16),sc=new Float32Array(9),cc=new Float32Array(4);function lc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ic[i];if(a===void 0&&(a=new Float32Array(i),ic[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function uc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fc(e,t){let n=ac[t];n===void 0&&(n=new Int32Array(t),ac[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uc(n,t))return;e.uniform2fv(this.addr,t),dc(n,t)}}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(uc(n,t))return;e.uniform3fv(this.addr,t),dc(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uc(n,t))return;e.uniform4fv(this.addr,t),dc(n,t)}}function _c(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dc(n,t)}else{if(uc(n,r))return;cc.set(r),e.uniformMatrix2fv(this.addr,!1,cc),dc(n,r)}}function el(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dc(n,t)}else{if(uc(n,r))return;sc.set(r),e.uniformMatrix3fv(this.addr,!1,sc),dc(n,r)}}function tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dc(n,t)}else{if(uc(n,r))return;oc.set(r),e.uniformMatrix4fv(this.addr,!1,oc),dc(n,r)}}function nl(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uc(n,t))return;e.uniform2iv(this.addr,t),dc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(uc(n,t))return;e.uniform3iv(this.addr,t),dc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uc(n,t))return;e.uniform4iv(this.addr,t),dc(n,t)}}function ol(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uc(n,t))return;e.uniform2uiv(this.addr,t),dc(n,t)}}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(uc(n,t))return;e.uniform3uiv(this.addr,t),dc(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uc(n,t))return;e.uniform4uiv(this.addr,t),dc(n,t)}}function ul(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ul(_s):gs,n.setTexture2D(t||a,i)}function fl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nc,i)}function pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ul(ec):rc,n.setTextureCube(t||a,i)}function ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tc,i)}function hl(e){switch(e){case 5126:return pc;case 35664:return mc;case 35665:return hc;case 35666:return gc;case 35674:return _c;case 35675:return el;case 35676:return tl;case 5124:case 35670:return nl;case 35667:case 35671:return rl;case 35668:case 35672:return il;case 35669:case 35673:return al;case 5125:return ol;case 36294:return sl;case 36295:return cl;case 36296:return ll;case 35678:case 36198:case 36298:case 36306:case 35682:return dl;case 35679:case 36299:case 36307:return fl;case 35680:case 36300:case 36308:case 36293:return pl;case 36289:case 36303:case 36311:case 36292:return ml}}function gl(e,t){e.uniform1fv(this.addr,t)}function _l(e,t){let n=lc(t,this.size,2);e.uniform2fv(this.addr,n)}function eu(e,t){let n=lc(t,this.size,3);e.uniform3fv(this.addr,n)}function tu(e,t){let n=lc(t,this.size,4);e.uniform4fv(this.addr,n)}function nu(e,t){let n=lc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ru(e,t){let n=lc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function iu(e,t){let n=lc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function au(e,t){e.uniform1iv(this.addr,t)}function ou(e,t){e.uniform2iv(this.addr,t)}function su(e,t){e.uniform3iv(this.addr,t)}function cu(e,t){e.uniform4iv(this.addr,t)}function lu(e,t){e.uniform1uiv(this.addr,t)}function uu(e,t){e.uniform2uiv(this.addr,t)}function du(e,t){e.uniform3uiv(this.addr,t)}function fu(e,t){e.uniform4uiv(this.addr,t)}function pu(e,t,n){let r=this.cache,i=t.length,a=fc(n,i),o;uc(r,a)||(e.uniform1iv(this.addr,a),dc(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ul(_s):gs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mu(e,t,n){let r=this.cache,i=t.length,a=fc(n,i);uc(r,a)||(e.uniform1iv(this.addr,a),dc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nc,a[e])}function hu(e,t,n){let r=this.cache,i=t.length,a=fc(n,i),o;uc(r,a)||(e.uniform1iv(this.addr,a),dc(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ul(ec):rc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gu(e,t,n){let r=this.cache,i=t.length,a=fc(n,i);uc(r,a)||(e.uniform1iv(this.addr,a),dc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tc,a[e])}function _u(e){switch(e){case 5126:return gl;case 35664:return _l;case 35665:return eu;case 35666:return tu;case 35674:return nu;case 35675:return ru;case 35676:return iu;case 5124:case 35670:return au;case 35667:case 35671:return ou;case 35668:case 35672:return su;case 35669:case 35673:return cu;case 5125:return lu;case 36294:return uu;case 36295:return du;case 36296:return fu;case 35678:case 36198:case 36298:case 36306:case 35682:return pu;case 35679:case 36299:case 36307:return mu;case 35680:case 36300:case 36308:case 36293:return hu;case 36289:case 36303:case 36311:case 36292:return gu}}var ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hl(t.type)}},td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_u(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function id(e,t){e.seq.push(t),e.map[t.id]=t}function ad(e,t,n){let r=e.name,i=r.length;for(rd.lastIndex=0;;){let a=rd.exec(r),o=rd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){id(n,l===void 0?new ed(s,e,t):new td(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nd(s),id(n,e)),n=e}}}var od=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ad(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cd=37297,ld=0;function ud(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dd=new V;function fd(e){y._getMatrix(dd,y.workingColorSpace,e);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(y.getTransfer(e)){case ar:return[t,`LinearTransferOETF`];case fn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ud(e.getShaderSource(t),r)}return i}var md={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hd=new I;function gd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _d(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ef(e){return e!==``}function tf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rf=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(e){return e.replace(rf,of)}function of(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return af(n)}var sf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(e){return e.replace(sf,lf)}function lf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var df={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ff={302:`ENVMAP_MODE_REFRACTION`},pf={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mf(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return df[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ff[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:pf[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ef).join(`
`),p=gd(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ef).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ef).join(`
`)).length>0&&(g+=`
`)):(h=[uf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ef).join(`
`),g=[uf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=md[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,function(e,t){let n=fd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(y.getLuminanceCoefficients(hd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hd.x.toFixed(4)}, ${hd.y.toFixed(4)}, ${hd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ef).join(`
`)),o=af(o),o=tf(o,n),o=nf(o,n),s=af(s),s=tf(s,n),s=nf(s,n),o=cf(o),s=cf(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,b=_+g+s,x=sd(i,i.VERTEX_SHADER,v),S=sd(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=pd(i,x,`vertex`),n=pd(i,S,`fragment`);sn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new od(i,m),T=_d(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,cd)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ld++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var hf=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _f(e),t.set(e,n)),n}},_f=class{constructor(e){this.id=hf++,this.code=e,this.usedTimes=0}};function ep(e,t,n,r,i,a){let o=new pt,c=new gf,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,s,u,d,h){var g;let _=u.fog,v=d.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=p[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),C){let e=ro[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),N=d.isInstancedMesh===!0,te=d.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,P=!!S,ie=P&&S.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,I=i.iridescence>0,_e=i.sheen>0,et=i.transmission>0,tt=fe&&!!i.anisotropyMap,nt=pe&&!!i.clearcoatMap,rt=pe&&!!i.clearcoatNormalMap,it=pe&&!!i.clearcoatRoughnessMap,L=me&&!!i.diffuseRoughnessMap,at=I&&!!i.iridescenceMap,ot=I&&!!i.iridescenceThicknessMap,st=_e&&!!i.sheenColorMap,ct=_e&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,ft=et&&!!i.transmissionMap,pt=et&&!!i.thicknessMap,mt=!!i.gradientMap,ht=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,z=!!i.extensions,en=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(en=e.toneMapping);let tn=ie?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,nn={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:te,batchingColor:te&&d._colorsTexture!==null,instancing:N,instancingColor:N&&d.instanceColor!==null,instancingMorph:N&&d.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:P,envMapMode:P&&S.mapping,envMapPMREM:ie,envMapMaxLod:ie?tn.length-1:null,envMapSize:ie?tn[0].width:null,aoMap:ae,lightMap:oe,bumpMap:F,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:tt,clearcoat:pe,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:me,diffuseRoughnessMap:L,dispersion:he,retroreflection:ge,iridescence:I,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:_e,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:et,transmissionMap:ft,thicknessMap:pt,gradientMap:mt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:F&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:le&&m(i.emissiveMap.channel),metalnessMapUv:ue&&m(i.metalnessMap.channel),roughnessMapUv:de&&m(i.roughnessMap.channel),anisotropyMapUv:tt&&m(i.anisotropyMap.channel),clearcoatMapUv:nt&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:at&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:st&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(i.sheenRoughnessMap.channel),specularMapUv:lt&&m(i.specularMap.channel),specularColorMapUv:ut&&m(i.specularColorMap.channel),specularIntensityMapUv:dt&&m(i.specularIntensityMap.channel),transmissionMapUv:ft&&m(i.transmissionMap.channel),thicknessMapUv:pt&&m(i.thicknessMap.channel),alphaMapUv:ht&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!v.attributes.uv&&(ne||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:en,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:z&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(z&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return nn.vertexUv1s=l.has(1),nn.vertexUv2s=l.has(2),nn.vertexUv3s=l.has(3),l.clear(),nn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=ro[t];n=s.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new mf(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function tp(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function np(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ip(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||np),r.length>1&&r.sort(t||rp),i.length>1&&i.sort(t||rp)}}}function ap(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ip,e.set(t,[i])):n>=r.length?(i=new ip,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function op(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new m};break;case`SpotLight`:n={position:new I,direction:new I,color:new m,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new m,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new m,groundColor:new m};break;case`RectAreaLight`:n={color:new m,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function sp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var cp=0;function lp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function up(e){let t=new op,n=sp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new an,o=new an;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(lp);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=cp++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function dp(e){let t=new up(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function fp(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dp(e),t.set(n,[a])):r>=i.length?(a=new dp(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var pp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hp=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],gp=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],_p=new an,em=new I,tm=new I;function nm(e,i,a){let o=new _t,s=new et,c=new et,l=new nt,d=new di,f=new ut,p={},m=a.maxTextureSize,h={0:1,1:0,2:2},v=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:pp,fragmentShader:mp}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let b=new r;b.setAttribute(`position`,new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new L(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(r,i,a){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||r.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let v=C!==this.type;v&&i.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let d=0,f=r.length;d<f;d++){let f=r[d],p=f.shadow;if(p===void 0){R(`WebGLShadowMap:`,f,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;s.copy(p.mapSize);let y=p.getFrameExtents();s.multiply(y),c.copy(p.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(c.x=Math.floor(m/y.x),s.x=c.x*y.x,p.mapSize.x=c.x),s.y>m&&(c.y=Math.floor(m/y.y),s.y=c.y*y.y,p.mapSize.y=c.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(f.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new n(s.x,s.y,{format:on,type:cn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),p.map.texture.name=f.name+`.shadowMap`,p.map.depthTexture=new or(s.x,s.y,t),p.map.depthTexture.name=f.name+`.shadowMapDepth`,p.map.depthTexture.format=g,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u}else f.isPointLight?(p.map=new ua(s.x),p.map.depthTexture=new fi(s.x,_)):(p.map=new n(s.x,s.y),p.map.depthTexture=new or(s.x,s.y,_)),p.map.depthTexture.name=f.name+`.shadowMap`,p.map.depthTexture.format=g,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=gn,p.map.depthTexture.magFilter=gn):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==s.x||p.map.height!==s.y)&&p.map.setSize(s.x,s.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();f.isPointLight!==!0&&p.updateMatrices(f,a);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:a.layers;for(let t=0;t<x;t++){let n=p.getCamera(t);if(f.isPointLight){let e=p.camera,n=p.matrix,r=f.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),em.setFromMatrixPosition(f.matrixWorld),e.position.copy(em),tm.copy(e.position),tm.add(hp[t]),e.up.copy(gp[t]),e.lookAt(tm),e.updateMatrixWorld(),n.makeTranslation(-em.x,-em.y,-em.z),_p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(_p,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),h.viewport(l)}o=p.getFrustum(t),E(i,a,n,f,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&w(p,a),p.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(d,f,p)};function w(t,r){let a=i.update(x);v.defines.VSM_SAMPLES!==t.blurSamples&&(v.defines.VSM_SAMPLES=t.blurSamples,y.defines.VSM_SAMPLES=t.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),t.mapPass===null?t.mapPass=new n(s.x,s.y,{format:on,type:cn}):(t.mapPass.width!==t.map.width||t.mapPass.height!==t.map.height)&&t.mapPass.setSize(t.map.width,t.map.height),v.uniforms.shadow_pass.value=t.map.depthTexture,v.uniforms.resolution.value.set(t.map.width,t.map.height),v.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(r,null,a,v,x,null),y.uniforms.shadow_pass.value=t.mapPass.texture,y.uniforms.resolution.value.set(t.map.width,t.map.height),y.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(r,null,a,y,x,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:d,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(t,n,r,a,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(o))){t.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,t.matrixWorld);let o=i.update(t),s=t.material;if(Array.isArray(s)){let i=o.groups;for(let l=0,u=i.length;l<u;l++){let u=i[l],d=s[u.materialIndex];if(d&&d.visible){let i=T(t,d,a,c);t.onBeforeShadow(e,t,n,r,o,i,u),e.renderBufferDirect(r,null,o,i,t,u),t.onAfterShadow(e,t,n,r,o,i,u)}}}else if(s.visible){let i=T(t,s,a,c);t.onBeforeShadow(e,t,n,r,o,i,null),e.renderBufferDirect(r,null,o,i,t,null),t.onAfterShadow(e,t,n,r,o,i,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)E(l[e],n,r,a,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rm(e,t){let n=new function(){let t=!1,n=new nt,r=null,i=new nt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=se[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new m(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ee)[1]),j=M>=1);let N=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),P=new nt().fromArray(ne),ie=new nt().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),F(e.CULL_FACE),de(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:sn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:sn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:sn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:sn(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(le[n],le[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function fe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function pe(t){t===0?ce(e.CULL_FACE):(F(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:me,setScissorTest:function(t){t?F(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new m(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,P.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function im(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):lr(`canvas`)}function b(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function S(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ar:y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function A(e){M(e.target)}function j(e){ee(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),N(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function ee(e){e.removeEventListener(`dispose`,j),k(e),re(e)}function N(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let F={[ci]:e.REPEAT,[te]:e.CLAMP_TO_EDGE,[ce]:e.MIRRORED_REPEAT},se={[u]:e.NEAREST,[ue]:e.NEAREST_MIPMAP_NEAREST,[oi]:e.NEAREST_MIPMAP_LINEAR,[gn]:e.LINEAR,[ht]:e.LINEAR_MIPMAP_NEAREST,[ti]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=u,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ue:u),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=y.getPrimaries(y.workingColorSpace),r=o.colorSpace===``?null:y.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=b(o.image,!1,i.maxTextureSize);r=at(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=T(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,w=d.__version===void 0||l===!0,O=u.dataReady,k=D(o,r);if(o.isDepthTexture)h=E(o.format===C,o.type),w&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&w&&n.texStorage2D(e.TEXTURE_2D,k,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?O&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(w&&n.texStorage2D(e.TEXTURE_2D,k,h,r.width,r.height),O&&me(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,k,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(O){if(o.layerUpdates.size>0){let r=rr(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?O&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&w&&n.texStorage2D(e.TEXTURE_2D,k,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?O&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?O&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,k,h,r.width,r.height,r.depth),O){if(o.layerUpdates.size>0){let t=rr(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(w&&n.texStorage3D(e.TEXTURE_3D,k,h,r.width,r.height,r.depth),O&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(w){if(v)n.texStorage2D(e.TEXTURE_2D,k,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<k;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(w||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&w){let t=ot(_[0]);n.texStorage2D(e.TEXTURE_2D,k,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?O&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(w){let t=ot(r);n.texStorage2D(e.TEXTURE_2D,k,h,t.width,t.height)}O&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=y.getPrimaries(y.workingColorSpace),r=o.colorSpace===``?null:y.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=at(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=T(o.internalFormat,g,_,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,O=u.__version===void 0||c===!0,k=l.dataReady,A=D(o,h),j;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=E(o.format===C,o.type),O){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){w&&O&&n.texStorage2D(e.TEXTURE_CUBE_MAP,A,v,h.width,h.height);for(let t=0;t<6;t++){j=m[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?w?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?k&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(j=o.mipmaps,w&&O){j.length>0&&A++;let t=ot(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,A,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;w?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{w?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<j.length;r++){let i=j[r];w?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,it(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function tt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=it(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function nt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)tt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?tt(i.__webglFramebuffer[0],t,0):tt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let rt=[];function it(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):sn(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&nt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&L(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=it(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&nt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&rt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=I,this.useMultisampledRTT=L,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):M(t))}h.clear(),f.clear()}}function am(e,t){return{convert:function(n,r=``){let i,a=y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ge(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:om,fragmentShader:sm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lm=class extends _e{constructor(e,t){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,p=null,m=null,h=null,v=null,y=typeof XRWebGLBinding<`u`,b=new cm,x={},S=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new et,k=null,A=null,j=new f;j.viewport=new nt;let M=new f;M.viewport=new nt;let ee=[j,M],N=new d,te=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new gt,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new gt,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new gt,E[e]=t),t.getHandSpace()};function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){i.removeEventListener(`select`,P),i.removeEventListener(`selectstart`,P),i.removeEventListener(`selectend`,P),i.removeEventListener(`squeeze`,P),i.removeEventListener(`squeezestart`,P),i.removeEventListener(`squeezeend`,P),i.removeEventListener(`end`,ie),i.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}te=null,re=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(w),h=null,m=null,p=null,i=null,T=null,le.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(u){if((i=u)!==null){if(w=e.getRenderTarget(),i.addEventListener(`select`,P),i.addEventListener(`selectstart`,P),i.addEventListener(`selectend`,P),i.addEventListener(`squeeze`,P),i.addEventListener(`squeezestart`,P),i.addEventListener(`squeezeend`,P),i.addEventListener(`end`,ie),i.addEventListener(`inputsourceschange`,ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;S.depth&&(s=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r=S.stencil?C:g,o=S.stencil?fe:_);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(c),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new n(m.textureWidth,m.textureHeight,{format:oe,type:me,depthTexture:new or(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let r={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,r),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),T=new n(h.framebufferWidth,h.framebufferHeight,{format:oe,type:me,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),le.setContext(i),le.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(te!==N.near||re!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,re=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let r=e.parent,a=N.cameras;F(N,r);for(let e=0;e<a.length;e++)F(a[e],r);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,N,r)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ne*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(m!==null||h!==null)return c},this.setFoveation=function(e){c=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)},this.getCameraTexture=function(e){return x[e]};let ce=null,le=new ca;le.setAnimationLoop(function(t,n){if(u=n.getViewerPose(l||o),v=n,u!==null){let t=u.views;h!==null&&(e.setRenderTargetFramebuffer(T,h.framebuffer),e.setRenderTarget(T));let n=!1;t.length!==N.cameras.length&&(N.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=ee[r];o===void 0&&(o=new f,o.layers.enable(r),o.viewport=new nt,ee[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),n===!0&&N.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&y){p=r.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),p=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new ge,x[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],r=E[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}ce&&ce(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),v=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},um=new an,dm=new V;dm.set(-1,0,0,0,1,0,0,0,1);function fm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(um.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function pm(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var mm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hm=null;function gm(){return hm===null&&(hm=new he(mm,16,16,on,cn),hm.name=`DFG_LUT`,hm.minFilter=gn,hm.magFilter=gn,hm.wrapS=te,hm.wrapT=te,hm.generateMipmaps=!1,hm.needsUpdate=!0),hm}var _m=class{constructor(e={}){let{canvas:t=nr(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=me}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=p,v=new Set([mi,rn,lt]),b=new Set([me,_,S,fe,w,sr]),x=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,D=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,te=null,ne=null,re=null;this._outputColorSpace=ee;let ie=0,ae=0,oe=null,F=-1,se=null,ce=new nt,le=new nt,ue=null,de=new m(0),pe=0,he=t.width,ge=t.height,_e=1,et=null,tt=null,rt=new nt(0,0,he,ge),it=new nt(0,0,he,ge),L=!1,at=new _t,ot=new gr,st=!1,ct=!1,ut=new an,dt=new I,pt=new nt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function gt(){return oe===null?_e:1}let z=r;function en(e,n){return t.getContext(e,n)}let tn,nn,B,on,V,H,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr,U,rr,ir,ar,or,cr;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dr,!1),t.addEventListener(`webglcontextrestored`,fr,!1),t.addEventListener(`webglcontextcreationerror`,pr,!1),z===null){let t=`webgl2`;if((z=en(t,e))===null)throw en(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lr()}catch(e){throw t.removeEventListener(`webglcontextlost`,dr,!1),t.removeEventListener(`webglcontextrestored`,fr,!1),t.removeEventListener(`webglcontextcreationerror`,pr,!1),sn(`WebGLRenderer: `+e.message),e}function lr(){tn=new cs(z),tn.init(),ar=new am(z,tn),nn=new uo(z,tn,e,ar),B=new rm(z,tn),nn.reversedDepthBuffer&&f&&B.buffers.depth.setReversed(!0),te=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),on=new ds(z),V=new tp,H=new im(z,tn,B,V,nn,ar,on),ln=new ss(j),un=new la(z),or=new co(z,un),dn=new ls(z,un,on,or),fn=new ps(z,dn,un,or,on),U=new fs(z,nn,H),_n=new fo(V),pn=new ep(j,ln,tn,nn,or,_n),mn=new fm(j,V),hn=new ap,gn=new fp(tn),tr=new so(j,ln,B,fn,h,c),er=new nm(j,fn,nn),cr=new pm(z,on,nn,B),rr=new lo(z,tn,on),ir=new us(z,tn,on),on.programs=pn.programs,j.capabilities=nn,j.extensions=tn,j.properties=V,j.renderLists=hn,j.shadowMap=er,j.state=B,j.info=on}g!==1009&&(A=new hs(g,t.width,t.height,s,i,a));let ur=new lm(j,z);this.xr=ur,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=tn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ur.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)sn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(rt)},this.setViewport=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),B.viewport(ce.copy(rt).multiplyScalar(gt()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),B.scissor(le.copy(it).multiplyScalar(gt()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(e){B.setScissorTest(L=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){tt=e},this.getClearColor=function(e){return e.copy(tr.getClearColor())},this.setClearColor=function(){tr.setClearColor(...arguments)},this.getClearAlpha=function(){return tr.getClearAlpha()},this.setClearAlpha=function(){tr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=v.has(t)}if(e){let e=oe.texture.type,t=b.has(e),n=tr.getClearColor(),r=tr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,z.clearBufferuiv(z.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,z.clearBufferiv(z.COLOR,0,C))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dr,!1),t.removeEventListener(`webglcontextrestored`,fr,!1),t.removeEventListener(`webglcontextcreationerror`,pr,!1),A!==null&&A.dispose(),tr.dispose(),hn.dispose(),gn.dispose(),H.dispose(),V.dispose(),ln.dispose(),fn.dispose(),dn.dispose(),or.dispose(),cr.dispose(),pn.dispose(),ur.dispose(),ur.removeEventListener(`sessionstart`,ni),ur.removeEventListener(`sessionend`,ri),ii.stop()};function dr(e){e.preventDefault(),ft(`WebGLRenderer: Context Lost.`),M=!0}function fr(){ft(`WebGLRenderer: Context Restored.`),M=!1;let e=on.autoReset,t=er.enabled,n=er.autoUpdate,r=er.needsUpdate,i=er.type;lr(),on.autoReset=e,er.enabled=t,er.autoUpdate=n,er.needsUpdate=r,er.type=i}function pr(e){sn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mr(e){let t=e.target;t.removeEventListener(`dispose`,mr),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){pn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&pn.releaseShaderCache(e)})(e),V.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=mt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=gi(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;or.setup(i,r,s,n,c);let h,g=rr;if(c!==null&&(h=un.get(c),(g=ir).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*gt()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*gt()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(tn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?un.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function hr(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),st===!0&&_n.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,di(e,t,r),e.side=0,e.needsUpdate=!0,di(e,t,r),e.side=2):di(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),D=gn.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),N!==null&&N.updateLights(D.state.lightsArray),ct=this.localClippingEnabled,(st=_n.init(this.clippingPlanes,ct))===!0&&_n.setGlobalState(this.clippingPlanes,t),N!==null&&er.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hr(o,n,t,e),r.add(o)}else hr(i,n,t,e),r.add(i)}}),D=k.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _r=null;function ni(){ii.stop()}function ri(){ii.start()}let ii=new ca;ii.setAnimationLoop(function(e){_r&&_r(e)}),typeof self<`u`&&ii.setContext(self),this.setAnimationLoop=function(e){_r=e,ur.setAnimationLoop(e),e===null?ii.stop():ii.start()},ur.addEventListener(`sessionstart`,ni),ur.addEventListener(`sessionend`,ri),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){sn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=ur.enabled===!0&&ur.isPresenting===!0,r=A!==null&&(oe===null||n)&&A.begin(j,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ur.enabled===!0&&ur.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ur.cameraAutoUpdate===!0&&ur.updateCamera(t),t=ur.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,oe),D=gn.get(e,k.length),D.init(t),D.state.textureUnits=H.getTextureUnits(),k.push(D),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(ut,P,t.reversedDepth),ct=this.localClippingEnabled,st=_n.init(this.clippingPlanes,ct),E=hn.get(e,O.length),E.init(),O.push(E),this.info.render.frame++,ur.enabled===!0&&ur.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ai(e,t,-1/0,j.sortObjects)}ai(e,t,0,j.sortObjects),E.finish(),N!==null&&N.updateLights(D.state.lightsArray),j.sortObjects===!0&&E.sort(et,tt),(ht=ur.enabled===!1||ur.isPresenting===!1||ur.hasDepthSensing()===!1)&&tr.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&_n.beginShadows();let i=D.state.shadowsArray;if(er.render(i,e,t),st===!0&&_n.endShadows(),(r&&A.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)si(n,r,e,i[t]);ht&&tr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];oi(E,e,n,n.viewport)}}else r.length>0&&si(n,r,e,t),ht&&tr.render(e),oi(E,e,t)}oe!==null&&ae===0&&(H.updateMultisampleRenderTarget(oe),H.updateRenderTargetMipmap(oe)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),or.resetDefaultState(),F=-1,se=null,k.pop(),k.length>0?(D=k[k.length-1],H.setTextureUnits(D.state.textureUnits),st===!0&&_n.setGlobalState(j.clippingPlanes,D.state.camera)):D=null,O.pop(),E=O.length>0?O[O.length-1]:null,N!==null&&N.renderEnd()};function ai(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=fn.update(e),a=e.material;a.visible&&E.push(e,i,a,n,pt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=fn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pt.copy(e.boundingSphere.center)),pt.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,pt.z,s,t)}}else a.visible&&E.push(e,i,a,n,pt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ai(i[e],t,n,r)}function oi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),st===!0&&_n.setGlobalState(j.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&ci(i,t,n),a.length>0&&ci(a,t,n),o.length>0&&ci(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function si(e,t,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[i.id]===void 0){let e=tn.has(`EXT_color_buffer_half_float`)||tn.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[i.id]=new n(1,1,{generateMipmaps:!0,type:e?cn:me,minFilter:ti,samples:Math.max(4,nn.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:y.workingColorSpace})}let o=D.state.transmissionRenderTarget[i.id],s=i.viewport||ce;o.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(o),j.getClearColor(de),(pe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ht&&tr.render(r);let d=j.toneMapping;j.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),D.setupLightsView(i),st===!0&&_n.setGlobalState(j.clippingPlanes,i),ci(e,r,i),H.updateMultisampleRenderTarget(o),H.updateRenderTargetMipmap(o),tn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let n=0,a=t.length;n<a;n++){let{object:a,geometry:o,material:s,group:c}=t[n];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,li(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(o),H.updateRenderTargetMipmap(o))}j.setRenderTarget(c,l,u),j.setClearColor(de,pe),f!==void 0&&(i.viewport=f),j.toneMapping=d}function ci(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&li(o,t,n,s,l,c)}}function li(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function ui(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function di(e,t,n){t.isScene!==!0&&(t=mt);let r=V.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=pn.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=pn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ln.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return hi(e,s),d}else s.uniforms=pn.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=pn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_n.uniform),hi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ui(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fi(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=di(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function pi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=od.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function hi(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gi(e,t,n,r,i){t.isScene!==!0&&(t=mt),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?j.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:y.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ln.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=D.state.lights;if(st===!0&&(ct===!0||e!==se)){let t=e===se&&r.id===F;_n.setState(r,e,t)}let x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_n.numPlanes||v.numIntersection!==_n.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ui(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let C=v.currentProgram;(x===!0||S===!0)&&(C=S===!0?fi(r,t,i,s,h):di(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),A=v.uniforms;if(B.useProgram(C.program)&&(O=E=w=!0),r.id!==F&&(F=r.id,E=!0),w||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,dt.setFromMatrixPosition(e.matrixWorld)),nn.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,O=E=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){k.setOptional(z,i,`bindMatrix`),k.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(k.setOptional(z,i,`batchingTexture`),k.setValue(z,`batchingTexture`,i._matricesTexture,H),k.setOptional(z,i,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,i._indirectTexture,H),k.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&U.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=gm()),E){if(k.setValue(z,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&_i(A,O),a&&r.fog===!0&&mn.refreshFogUniforms(A,a),mn.refreshMaterialUniforms(A,r,_e,ge,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=T,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}od.upload(z,pi(v),A,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(od.upload(z,pi(v),A,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(z,`center`,i.center),k.setValue(z,`modelViewMatrix`,i.modelViewMatrix),k.setValue(z,`normalMatrix`,i.normalMatrix),k.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cr.update(n,C),cr.bind(n,C)}}return C}function _i(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),F=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(rt).multiplyScalar(_e).round(),le.copy(it).multiplyScalar(_e).round(),ue=L;if(n!==0&&(r=te),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}F=-1};function ea(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nn.textureFormatReadable(e.format),t.__typeReadable=nn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=ea(o);if(u.__formatReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,ar.convert(c),ar.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=ea(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,ar.convert(u),ar.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ei(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ar.convert(t.format),_=ar.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,ne),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,B.reset(),or.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return P}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=y._getDrawingBufferColorSpace(e),t.unpackColorSpace=y._getUnpackColorSpace()}},eh=Math.PI,th=(e,t,n)=>new I(e,t,n),nh=`#17161a`,rh=new ii({color:nh,side:1}),ih=(e,t=e)=>{let n=Object.assign(document.createElement(`canvas`),{width:e,height:t});return[n,n.getContext(`2d`)]};function ah(e,t,n,r,{px:i=1536,edge:a=`#2a1a12`,y:o=.13,rim:s=.34}={}){let c=Math.round(i*n/t),[l,u]=ih(i,c);r(u,i,c);let d=F(l);d.anisotropy=4;let f=new L(new pn(t,n),new ii({map:d}));f.rotation.x=-eh/2,f.position.y=o+.003,e.add(f);let p=new L(new M(t+s,o,n+s),new li({color:a}));p.position.y=o/2,e.add(p);let m=new L(new pn(t+1.2,n+1.2),new ii({color:`#000`,transparent:!0,opacity:.35,depthWrite:!1}));return m.rotation.x=-eh/2,m.position.set(.18,.005,.25),e.add(m),{top:f,base:p,at:(e,r,i=0)=>th((e-.5)*t,o+i,(r-.5)*n),w:t,d:n,y:o,px:i,H:c,g:u,repaint:e=>{e(u,i,c),d.needsUpdate=!0},tex:d}}var oh={};function sh(e){if(oh[e])return oh[e];let t;if(e===`pawn`){let e=[[0,0],[.2,0],[.21,.03],[.17,.07],[.1,.12],[.075,.26],[.11,.3],[.07,.33],[0,.34]].map(([e,t])=>new et(e,t)),n=new h(.1,24,16);n.translate(0,.4,0),t=[new pr(e,28),n]}else if(e===`disc`){let e=new pe(.2,.2,.08,32);e.translate(0,.04,0),t=[e]}else if(e===`ball`){let e=new h(.16,28,18);e.translate(0,.16,0),t=[e]}else if(e===`cube`){let e=new M(.3,.3,.3);e.translate(0,.15,0),t=[e]}else if(e===`cone`){let e=new T(.16,.42,24);e.translate(0,.21,0),t=[e]}else if(e===`cyl`){let e=new pe(.13,.15,.36,24);e.translate(0,.18,0),t=[e]}else if(e===`house`){let e=new M(.2,.14,.2);e.translate(0,.07,0);let n=new T(.17,.13,4);n.rotateY(eh/4),n.translate(0,.2,0),t=[e,n]}else if(e===`star`){let e=new O;for(let t=0;t<10;t++){let n=t%2?.08:.2,r=t/10*eh*2+eh/2;e[t?`lineTo`:`moveTo`](Math.cos(r)*n,Math.sin(r)*n)}let n=new tt(e,{depth:.07,bevelEnabled:!1});n.rotateX(-eh/2),t=[n]}return oh[e]=t}var ch=new l(.2,.27,32);ch.rotateX(-eh/2);function lh(e,t=`pawn`,{scale:n=1,map:r=null,emissive:i}={}){let a=new ur,o=new li({color:e,map:r});i&&(o.emissive=new m(i));for(let e of sh(t)){let t=new L(e,o),n=new L(e,rh);n.scale.setScalar(1.09),n.position.y=-.006,a.add(n,t)}let s=new L(ch,new ii({color:`#fff36a`,transparent:!0,opacity:.95,depthWrite:!1}));return s.position.y=.01,s.visible=!1,a.add(s),a.scale.setScalar(n),a.userData={m:o,ring:s},a}function uh(e,t,n,r,i,a=`#fff`,o=`"Lilita One",Impact,sans-serif`){e.font=`400 ${i}px ${o}`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=i*.22,e.strokeStyle=nh,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}function dh(){let e=new Set,t=0,n=e=>e<.5?2*e*e:1-(-2*e+2)**2/2;return{tween:(n,r)=>new Promise(i=>{if(n<=0)return r(1),i();e.add({t0:t,dur:n,f:r,done:i})}),wait:n=>new Promise(r=>e.add({t0:t,dur:n,f(){},done:r})),update(r){t+=r;for(let r of[...e]){let i=Math.min(1,(t-r.t0)/r.dur);r.f(n(i)),i===1&&(e.delete(r),r.done())}},get now(){return t}}}function fh(e,t,n,{h:r=.32,dur:i=.2}={}){let a=t.position.clone();return e.tween(i,e=>{t.position.lerpVectors(a,n,e),t.position.y+=Math.sin(eh*e)*r})}eh/2,-eh/2,-eh/2,eh/2;function ph(e,t,n,r,i=.13){let a=new ri;a.setFromCamera(new et(n/innerWidth*2-1,-(r/innerHeight)*2+1),e);let o=t.matrixWorld.clone().invert(),s=a.ray.origin.clone().applyMatrix4(o),c=a.ray.direction.clone().transformDirection(o);if(Math.abs(c.y)<1e-6)return null;let l=(i-s.y)/c.y;return l<0?null:s.add(c.multiplyScalar(l))}function mh(e,t){let n=1+Math.sin(t*6)*.12;for(let t of e){let e=t?.userData?.ring;e?.visible&&e.scale.set(n,1,n)}}function hh(e,t=.35){let n=new ur;return n.position.set(0,.02,t),e.add(n),n}var gh=Math.PI,_h=e=>e*gh/180;function eg(e,t,n){let r=ai(3),i=(t,...n)=>{e.fillStyle=t,e.beginPath(),n.forEach(([t,n])=>e.lineTo(t,n)),e.fill()};e.scale(t/2880,n/1620),e.translate(480,270),e.fillStyle=`#170a0c`,e.fillRect(-480,-270,2880,1620);let a=e.createLinearGradient(590,0,1700,0);a.addColorStop(0,`#43050b`),a.addColorStop(.35,`#380409`),a.addColorStop(1,`#25060a`),i(a,[440,-270],[2400,-270],[2400,400],[830,400]),i(`#1d0709`,[590,0],[660,0],[790,190],[702,190]),i(`#4b0810`,[1240,-270],[1290,-270],[1480,260],[1400,260]),i(`#190709`,[1450,-270],[1660,-270],[1610,300],[1500,300]),i(`#3b070c`,[1660,-270],[2400,-270],[2400,330],[1610,330]),i(`#22070a`,[1900,-270],[2400,-270],[2400,300],[1800,300]),i(`#22090c`,[-480,-270],[240,-270],[60,300],[-480,300]),e.fillStyle=`#00000048`;for(let t=-60;t<330;t+=17)for(let n=0;n<40;n++){let r=1500+n*17+(t/17&1)*8,i=-200+n*17;e.beginPath(),e.ellipse(r,t+n*2,4.6,5.6,0,0,7),n<18&&e.ellipse(i,t,4.6,5.6,0,0,7),e.fill()}e.fillStyle=`#fff`;for(let t=0;t<150;t++)e.globalAlpha=.1+r()*.3,e.fillRect(r()*2400-240,r()*330-60,1+r()*2,1+r()*4)}function tg(e,t,n){let r=ai(21);e.scale(t/n,t/n),e.translate(n/2,9);let i=e.createRadialGradient(-1,.4,0,-.6,.3,11);i.addColorStop(0,`#d10003`),i.addColorStop(.3,`#c80002`),i.addColorStop(.52,`#a90006`),i.addColorStop(.75,`#7d000c`),i.addColorStop(1,`#4a0009`),e.fillStyle=i,e.fillRect(-12,-9,24,24),e.lineCap=`round`;for(let t=0;t<34;t++){let t=.7+r()*1.05,n=r()*7,i=.8+r()*2.2;e.strokeStyle=`rgba(140,0,3,${.07+r()*.2})`,e.lineWidth=.03+r()*r()*.22,e.beginPath();for(let r=0;r<=1;r+=.05)e.lineTo(Math.cos(n+r*i)*(t+r*.16),Math.sin(n+r*i)*(t+r*.16));e.stroke()}e.fillStyle=`#1b0205`;for(let t=0;t<37;t++)for(let n=-63;n<63;n++){let r=n*.19+t%2*.095,i=2+t*.19,a=Math.abs(r)>1.2?(i-3.35)*.45+(Math.abs(r+.3)-3)*.16:0;a>.1&&(e.beginPath(),e.arc(r,i,Math.min(.052,.012+a*.05),0,7),e.fill())}let a=e.createLinearGradient(0,-5.2,0,-1.9);a.addColorStop(0,`rgba(70,0,6,.8)`),a.addColorStop(.45,`rgba(110,0,4,.34)`),a.addColorStop(1,`rgba(120,0,4,0)`),e.fillStyle=a,e.fillRect(-12,-9,24,9);let o=e.createLinearGradient(0,2.6,0,5.4);o.addColorStop(0,`rgba(90,0,10,0)`),o.addColorStop(1,`rgba(84,0,12,.62)`),e.fillStyle=o,e.fillRect(-12,2,24,13),e.fillStyle=`#120507`;for(let[t,n,r]of[[-14,3,.5],[-20,3.6,.34],[-27,2.95,.42],[-33,3.5,.2],[-39,3.1,.3],[-48,3.6,.3],[-60,3.1,.22],[-72,3.6,.26],[-84,3.3,.3],[-97,3.05,.24],[-108,3.7,.3],[-121,3.5,.5],[-133,4.1,.55],[-150,4.6,.4],[-163,4.4,.3],[176,4.4,.35],[168,4,.12],[6,4.4,.22],[14,3.9,.12],[21,4,.3],[27,3.1,.13],[36,3.4,.2],[153,4.3,.2]])le(e,0,0,_h(t),13,n,r);for(let t=0;t<92;t++){let n=t/92*gh*2+(r()-.5)*.12,i=Math.sin(n)<-.25,a=r()<.3;le(e,0,0,n,13,(i?3.6:4.2)+r()*2.4,a?.16+r()*.3:.025+r()*.07)}e.fillStyle=`#2a0106`;for(let t=0;t<60;t++)le(e,0,0,r()*7,12,6+r()*3,.015+r()*.03);for(let t=0;t<900;t++){let t=r()*7,n=1.2+r()*8;e.fillStyle=r()<.7?`rgba(255,190,190,${.2+r()*.6})`:`#30000599`,e.beginPath(),e.ellipse(Math.cos(t)*n,Math.sin(t)*n,.006+r()*.014,.005+r()*.01,r()*3,0,7),e.fill()}e.lineWidth=.009;for(let t=0;t<90;t++){let t=r()*7,n=1.5+r()*6,i=Math.cos(t)*n,a=Math.sin(t)*n;e.strokeStyle=`rgba(255,200,200,${.15+r()*.5})`,e.beginPath(),e.moveTo(i,a),e.lineTo(i+.04+r()*.16,a+.02+r()*.07),e.stroke()}e.strokeStyle=`#120507`,e.lineWidth=.5,e.beginPath(),e.arc(0,9.86,15,0,7),e.stroke()}var ng={classic:{bg:`#1a0608`,ember:`#ff5a3c`,glow:[1,.42,.08],core:[1,.8,.45]},space:{bg:`#05080f`,ember:`#5ad8ff`,glow:[.05,.6,1],core:[.6,.95,1]},arena:{bg:`#07060c`,ember:`#ffd24a`,glow:[1,.7,.1],core:[1,.95,.7]}};function rg(e,t,n,r){for(let[i,a]of[[9,.05],[5,.09],[2.6,.2],[1.3,.55],[.55,1]])e.globalAlpha=a,e.strokeStyle=i<1?`#fff`:n,e.lineWidth=r*i,t(),e.stroke();e.globalAlpha=1}function ig(e,t,n,r){let i=ai(t===`space`?31:47);if(e.scale(n/2880,r/1620),e.translate(480,270),t===`space`){let t=e.createLinearGradient(0,-270,0,420);t.addColorStop(0,`#0b1424`),t.addColorStop(1,`#03060c`),e.fillStyle=t,e.fillRect(-480,-270,2880,1620),e.fillStyle=`#02040a`,e.beginPath(),e.roundRect(640,-150,640,300,40),e.fill(),e.save(),e.clip();let n=e.createRadialGradient(1050,0,10,1e3,0,420);n.addColorStop(0,`#3a5bb0aa`),n.addColorStop(.5,`#4b1f7a55`),n.addColorStop(1,`#0000`),e.fillStyle=n,e.fillRect(640,-150,640,300),e.fillStyle=`#fff`;for(let t=0;t<260;t++)e.globalAlpha=.2+i()*.8,e.fillRect(640+i()*640,-150+i()*300,i()<.1?3:1.5,i()<.1?3:1.5);e.restore(),e.globalAlpha=1,rg(e,()=>{e.beginPath(),e.roundRect(640,-150,640,300,40)},`#3ad6ff`,3);for(let t of[-1,1]){let n=t<0?600:1320,r=t<0?-480:2400;e.fillStyle=`#0e1726`,e.beginPath(),e.moveTo(n,-270),e.lineTo(r,-270),e.lineTo(r,420),e.lineTo(n,330),e.fill();for(let t=0;t<7;t++){let i=t/7,a=n+(r-n)*i;e.strokeStyle=`#1d2c44`,e.lineWidth=6,e.beginPath(),e.moveTo(a,-270),e.lineTo(a,330+90*i),e.stroke()}rg(e,()=>{e.beginPath(),e.moveTo(n,40),e.lineTo(r,120)},`#3ad6ff`,4),rg(e,()=>{e.beginPath(),e.moveTo(n,250),e.lineTo(r,360)},`#ff8a2a`,3);for(let t=0;t<10;t++){let i=(t+.5)/10,a=n+(r-n)*i;rg(e,()=>{e.beginPath(),e.arc(a,-150+40*i,6,0,7)},t%3?`#3ad6ff`:`#ff8a2a`,3)}}rg(e,()=>{e.beginPath(),e.moveTo(-480,-200),e.lineTo(2400,-200)},`#3ad6ff`,3)}else{let t=e.createLinearGradient(0,-270,0,420);t.addColorStop(0,`#0d0a18`),t.addColorStop(1,`#040308`),e.fillStyle=t,e.fillRect(-480,-270,2880,1620);for(let[t,n]of[[200,`#ff3b4f`],[700,`#2f8bff`],[1250,`#31d36b`],[1750,`#ffd21f`]]){let r=e.createLinearGradient(t,-270,t,420);r.addColorStop(0,n+`88`),r.addColorStop(1,n+`00`),e.fillStyle=r,e.beginPath(),e.moveTo(t-30,-270),e.lineTo(t+30,-270),e.lineTo(t+360,420),e.lineTo(t-360,420),e.fill(),rg(e,()=>{e.beginPath(),e.arc(t,-250,14,0,7)},n,4)}for(let t=0;t<4;t++)for(let n=0;n<70;n++){let r=-480+n*42+t%2*21+i()*10,a=210+t*52+i()*8,o=1+t*.15;e.fillStyle=`hsl(250 25% ${4+t*2+i()*4}%)`,e.beginPath(),e.arc(r,a,13*o,0,7),e.fill(),e.beginPath(),e.ellipse(r,a+34*o,22*o,22*o,0,gh,0),e.fill(),i()<.06&&(e.fillStyle=[`#ff3b4f`,`#2f8bff`,`#31d36b`,`#ffd21f`][n%4],e.globalAlpha=.8,e.fillRect(r-3,a-40,6,22),e.globalAlpha=1)}rg(e,()=>{e.beginPath(),e.moveTo(-480,180),e.lineTo(2400,180)},`#b06bff`,3)}}function ag(e,t,n,r){let i=ai(r===`space`?23:29);e.scale(t/n,t/n),e.translate(n/2,9);let a=t=>()=>{e.beginPath(),e.arc(0,0,t,0,7)};if(r===`space`){let t=e.createRadialGradient(0,0,0,0,0,13);t.addColorStop(0,`#2b3a4c`),t.addColorStop(.35,`#1a2433`),t.addColorStop(1,`#070a10`),e.fillStyle=t,e.fillRect(-12,-9,24,24),e.strokeStyle=`rgba(140,190,230,.09)`,e.lineWidth=.02;for(let t=-12;t<20;t++)for(let n=-10;n<10;n++){let r=n*1.56+(t&1)*.78,i=t*.9;e.beginPath();for(let t=0;t<6;t++)e.lineTo(r+Math.cos(t*gh/3)*.52,i+Math.sin(t*gh/3)*.52);e.closePath(),e.stroke()}for(let t=0;t<400;t++){let t=i()*24-12,n=i()*24-9;e.strokeStyle=`rgba(200,220,255,${i()*.08})`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+i()*.5,n+i()*.1),e.stroke()}for(let t=0;t<24;t++){let n=t/24*gh*2;rg(e,()=>{e.beginPath(),e.moveTo(Math.cos(n)*2.3,Math.sin(n)*2.3),e.lineTo(Math.cos(n)*14,Math.sin(n)*14)},`#1e7bb0`,.012)}rg(e,a(2.1),`#3ad6ff`,.035),rg(e,a(6.1),`#3ad6ff`,.03),rg(e,a(9.2),`#2aa4e0`,.02),e.setLineDash([.9,.35]),rg(e,a(3.4),`#ff8a2a`,.03),e.setLineDash([]);for(let t=0;t<36;t++){let n=t/36*gh*2;rg(e,()=>{e.beginPath(),e.arc(Math.cos(n)*7.6,Math.sin(n)*7.6,.05,0,7)},t%2?`#3ad6ff`:`#ff8a2a`,.02)}let n=e.createRadialGradient(0,0,4,0,0,14);n.addColorStop(0,`#0000`),n.addColorStop(1,`#000a`),e.fillStyle=n,e.fillRect(-12,-9,24,24),rg(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,0,7)},`#3ad6ff`,.06)}else{e.fillStyle=`#0a0910`,e.fillRect(-12,-9,24,24);let t=[`#e8172e`,`#1f6dff`,`#18b84f`,`#ffc400`];t.forEach((t,n)=>{let r=n*gh/2,i=e=>r+e*.22;e.beginPath();for(let t=0;t<=16;t+=.25)e.lineTo(Math.cos(i(t))*t,Math.sin(i(t))*t);for(let t=16;t>=0;t-=.25)e.lineTo(Math.cos(i(t)+gh/2)*t,Math.sin(i(t)+gh/2)*t);let a=e.createRadialGradient(0,0,0,0,0,13);a.addColorStop(0,t),a.addColorStop(.45,t+`cc`),a.addColorStop(1,t+`22`),e.fillStyle=a,e.fill()}),e.lineWidth=.06,e.strokeStyle=`#0a0910`;for(let t=0;t<4;t++){e.beginPath();for(let n=0;n<=16;n+=.25){let r=t*gh/2+n*.22;e.lineTo(Math.cos(r)*n,Math.sin(r)*n)}e.stroke()}e.lineWidth=.03;for(let t=0;t<40;t++){let t=i()*7,n=3+i()*8,r=Math.cos(t)*n,a=Math.sin(t)*n;e.save(),e.translate(r,a),e.rotate(i()*7),e.strokeStyle=`rgba(255,255,255,${.05+i()*.08})`,e.beginPath(),e.roundRect(-.35,-.55,.7,1.1,.08),e.stroke(),e.beginPath(),e.ellipse(0,0,.22,.38,.5,0,7),e.stroke(),e.restore()}let n=e.createRadialGradient(0,0,0,0,0,3);n.addColorStop(0,`#ffffff55`),n.addColorStop(1,`#fff0`),e.fillStyle=n,e.fillRect(-4,-4,8,8);let r=e.createRadialGradient(0,0,5,0,0,14);r.addColorStop(0,`#0000`),r.addColorStop(1,`#000c`),e.fillStyle=r,e.fillRect(-12,-9,24,24),rg(e,a(2.4),`#ffffff`,.02),t.forEach((t,n)=>rg(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,-gh/2+(n-.5)*gh/8-gh/16,-gh/2+(n-.5)*gh/8+gh/16)},t,.07)),rg(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,0,7)},`#b06bff`,.025)}}function og(e,t,n,r,i,a){a&&(e.translate(0,i),e.scale(1,-1)),t===`room`?n===`classic`?eg(e,r,i):ig(e,n,r,i):n===`classic`?tg(e,r,24):ag(e,r,24,n)}var sg=Math.PI,cg=er.degToRad;matchMedia(`(pointer: coarse)`).matches;var lg=2048,ug=lg*9/16,dg=540/Math.tan(cg(17.5)),fg=13.4,pg=cg(43),mg=(e,t,n)=>new I(e,t,n),hg=()=>new k,gg=mg(0,fg*Math.sin(pg),fg*Math.cos(pg)),_g=new f(35,16/9,.1,120);_g.position.copy(gg),_g.lookAt(0,0,0),_g.updateMatrixWorld();var K={W:1920,H:1080,cx:960,cy:540,k:1,tall:!1,small:!1};function e_(){let e=innerWidth,t=innerHeight;K.tall=e/t<.9,K.k=K.tall?Math.min(e/1080,t/1620):Math.min(e/1920,t/1080),K.W=e/K.k,K.H=t/K.k,K.small=K.k<.5,K.cx=K.W/2,K.cy=K.tall?K.H/2+Math.min(70,(K.H-1620)*.12):K.H/2}e_();var t_=(e,t,n)=>mg((e-K.cx)/dg*n,-(t-K.cy)/dg*n,-n).applyMatrix4(_g.matrixWorld),n_=(e,t)=>{let n=t_(0,0,0),r=t_(e,t,1).sub(n);return n.addScaledVector(r,-n.y/r.y)},r_=e=>{let t=e.clone().applyMatrix4(_g.matrixWorldInverse);return[K.cx-t.x/t.z*dg,K.cy+t.y/t.z*dg]},i_=_g.quaternion.clone(),a_=hg().setFromAxisAngle(mg(0,1,0),sg),o_=hg().setFromAxisAngle(mg(1,0,0),-sg/2),s_=e=>hg().setFromAxisAngle(mg(0,0,1),e);function c_(e,t){let n=mg(...e).normalize(),r=mg(...t);r.addScaledVector(n,-n.dot(r)).normalize();let i=new an().makeBasis(n,r,n.clone().cross(r));return i_.clone().multiply(hg().setFromRotationMatrix(i)).multiply(a_)}var l_={left:c_([.846,.31,-.433],[.039,.774,.632]),top:c_([1,.001,.017],[-.012,.771,.637]),right:c_([.883,-.291,.369],[-.008,.775,.632])},u_=[],d_=0;function f_(e){let t=e-1,n=K.cx-960,r=K.cy-540,i=(K.W-1920)/2*.5,a=[],o=(e,t,n,r,i)=>({x:e,y:t,h:n,w:i||n*1.25,d:13.6,face:r,plate:[e,t+30],count:[e+Math.min(n*.5,118),t-26],fan:{x:e,y:t-4,dx:-n*.098,dy:-.6,w:n*.245,d:13,dd:.02,fan:.03,q:l_.top}});if(K.tall){let e=K.cx,n=e=>r_(mg(15*Math.sin(e),0,9.86-15*Math.cos(e))),r=e=>{let t=-1.5,r=1.5;for(let i=0;i<26;i++){let i=(t+r)/2;n(i)[0]<e?t=i:r=i}return n(t)[1]},i=Math.min(K.W/2-150,470),s=(t,n,a)=>{let s=e+t*i,c=Math.min(r(s)+n*(a?.55:.16),K.cy-40);return o(s,c,n,t<0?1:-1,Math.max(250,n*1.05))},c=e=>[s(-1,e,1),s(1,e,1)],l=(e,t)=>e.map(e=>s(e,t));a.push(...[()=>l([.02],380),()=>l([-.5,.5],330),()=>[c(300)[0],...l([.02],300),c(300)[1]],()=>[c(270)[0],...l([-.42,.42],270),c(270)[1]],()=>[c(250)[0],...l([-.55,.02,.55],240),c(250)[1]],()=>[c(230)[0],...l([-.66,-.22,.22,.66],210),c(230)[1]]][t-1]?.()||[])}else{let e={x:208+n-i,y:554+r,h:332,w:372,d:13.6,face:1,plate:[208+n-i,200+r],count:[417+n-i,318+r],fan:{x:352+n-i,y:519+r,dx:33.5,dy:-18.2,w:110,d:11.6,dd:.1,fan:0,q:l_.left}},s={x:1690+n+i,y:573+r,h:330,w:405,d:13.6,face:-1,plate:[1700+n+i,222+r],count:[1506+n+i,271+r],fan:{x:1567+n+i,y:531+r,dx:-35.5,dy:-20,w:106,d:11.6,dd:.1,fan:0,q:l_.right}},c={x:1271+n,y:284+r,h:284,w:300,d:15.5,face:-1,plate:[1446+n,116+r],count:[1427+n,174+r],fan:{x:949+n,y:175+r,dx:-47,dy:-1.8,w:82,d:14,dd:.02,fan:.016,q:l_.top}},l=268+r,u=e=>e.map(e=>o(e+n,l,246,e<960?1:-1,300));a.push(...[[c],[e,s],[e,c,s],[e,...u([690,1230]),s],[e,...u([590,960,1330]),s],[e,...u([520,813,1107,1400]),s]][t-1]||[])}return(u_=[K.tall?{x:K.cx-K.W/2+135,y:K.H-500-d_,h:235,w:240,d:13,face:1,plate:[K.cx-K.W/2+135,K.H-528-d_],count:[K.cx-K.W/2+262,K.H-620-d_]}:{x:Math.max(180,190+n-i),y:K.H+14,h:300,w:330,d:12,face:1,plate:[Math.max(180,190+n-i),K.H-32],count:[Math.max(395,405+n-i),K.H-113]},...a]).forEach((e,t)=>{e.angle=t?Math.atan2((e.y-K.cy)*1.5,e.x-K.cx):1.2}),u_}var p_=()=>K.tall?{y:K.H-205,w:196,step:134,max:K.W-262}:K.small?{y:K.H-172,w:178,step:116,max:Math.min(1010,K.W-900)}:{y:K.H-160,w:137,step:86,max:770};function m_(e){let t=new O,n=-106,r=(e,t)=>[Math.cos(cg(t))*e,-Math.sin(cg(t))*e],i=e=>2.34-.16*e,a=t=>.012+.115*t**.75+e,o=(t,r)=>n+130*t-(r?e*26:0);t.moveTo(...r(i(0),n-e*30));for(let e=0;e<=60;e++)t.lineTo(...r(i(e/60)+a(e/60),o(e/60,e===60)));t.lineTo(...r(2.55+e*2.2,25-e*28)),t.lineTo(...r(2.14-e*.5,46+e*62)),t.lineTo(...r(1.84-e*2.2,28-e*28));for(let e=60;e>=0;e--)t.lineTo(...r(i(e/60)-a(e/60),o(e/60,e===60)));return new j(t)}function h_(e,t,n){let r=new O,i=e/2-n,a=t/2-n;return r.moveTo(-i,-t/2),r.lineTo(i,-t/2),r.absarc(i,-a,n,-sg/2,0),r.lineTo(e/2,a),r.absarc(i,a,n,0,sg/2),r.lineTo(-i,t/2),r.absarc(-i,a,n,sg/2,sg),r.lineTo(-e/2,-a),r.absarc(-i,-a,n,sg,sg*1.5),r}function g_(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=256,a.height=360;let o=a.getContext(`2d`,{willReadFrequently:!0});return o.filter=`blur(${n}px)`,o.beginPath(),o.roundRect((256-e)/2,(360-t)/2,e,t,16),r?(o.fillStyle=r,o.fill()):(o.strokeStyle=i[0],o.lineWidth=17,o.stroke(),o.filter=`blur(2px)`,o.strokeStyle=i[1],o.lineWidth=9,o.stroke()),F(a)}var __=null,e1=0,t1=new Map;function n1(e,t,n,r){let i=()=>function(e,t,n,r,i){let a=i(n,r).getContext(`2d`,{willReadFrequently:!0});return og(a,e,t,n,r,!0),a.getImageData(0,0,n,r).data}(e,t,n,r,(e,t)=>Object.assign(document.createElement(`canvas`),{width:e,height:t}));if(__===null)try{(__=typeof OffscreenCanvas==`function`&&new Worker(new URL(`/runo-sholo/assets/paint.worker-a5-pxrBF.js`,``+import.meta.url),{type:`module`}))&&(__.onmessage=e=>{t1.get(e.data.id)?.(e.data),t1.delete(e.data.id)},__.onerror=()=>{__=!1;for(let e of t1.values())e({});t1.clear()})}catch{__=!1}return __?new Promise(i=>{let a=++e1;t1.set(a,i),__.postMessage({id:a,kind:e,theme:t,w:n,h:r})}).then(e=>e.px?new Uint8Array(e.px.buffer||e.px):i()):new Promise(e=>setTimeout(e,0)).then(i)}var r1=()=>new Promise(e=>requestAnimationFrame(e)),i1=[`#e5233a`,`#1f78e0`],a1=4.6,o1=5.6;function s1({scene:e,camera:t}){{let t=e;t.add(new st(`#ffffff`,`#3d3550`,2.4));let n=new x(`#ffffff`,2.2);n.position.set(-3,9,7),t.add(n)}let n=hh(e,.3),r=dh(),i=null,a=.6,o=2,s=e=>{let[t,n]=i.P[e];return th((t-2)*a,.13,(n-o)*a)};function c(e,t,n){return(r,i,a)=>{let o=i/a1,s=(e,t)=>[(e+a1/2)*o,(t+o1/2)*o],c=r=>{let[i,a]=e.P[r];return s((i-2)*t,(a-n)*t)},l=r.createLinearGradient(0,0,i,a);l.addColorStop(0,`#e0b878`),l.addColorStop(1,`#c48f4c`),r.fillStyle=l,r.fillRect(0,0,i,a),r.strokeStyle=`rgba(90,50,15,.14)`,r.lineWidth=3;for(let e=0;e<34;e++)r.beginPath(),r.moveTo(0,e*a/34),r.bezierCurveTo(i*.3,e*a/34+9,i*.6,e*a/34-9,i,e*a/34),r.stroke();r.strokeStyle=nh,r.lineWidth=8,r.lineCap=`round`;for(let t of e.lines){r.beginPath(),r.moveTo(...c(t[0]));for(let e of t.slice(1))r.lineTo(...c(e));r.stroke()}for(let t=0;t<e.P.length;t++){let[e,n]=c(t);r.beginPath(),r.arc(e,n,15,0,7),r.fillStyle=`#fff4dc`,r.fill(),r.lineWidth=6,r.stroke()}r.save(),r.translate(...s(-a1/2+.3,0)),r.rotate(-eh/2),uh(r,e.P.length>30?`SHOLO GUTI`:`BARO GUTI`,0,0,46,`#ffcf6a`),r.restore(),r.lineWidth=10,r.strokeStyle=nh,r.strokeRect(5,5,i-10,a-10)}}let u=new ur;n.add(u);function d(e){i=e.L;let t=i.P.map(e=>e[1]),n=Math.min(...t),r=Math.max(...t);o=(n+r)/2,a=r-n>4?.6:.85,o1=(r-n)*a+.9,a1=4*a+2.2,u.clear();let s=new ur;ah(s,a1,o1,c(i,a,o),{edge:`#4a2c12`}),u.add(s)}let f=[0,1].map(e=>[...Array(16)].map(()=>{let t=lh(i1[e],`cyl`,{scale:.82});return n.add(t),t})),p=[...Array(37)].map(()=>{let e=new L(new l(.1,.17,28).rotateX(-eh/2),new ii({color:`#fff36a`,transparent:!0,opacity:.9,depthWrite:!1}));return e.visible=!1,n.add(e),e}),m=(e,t)=>th((e?-1:1)*(a1/2+.3+t%2*.3),.13,(e?-1:1)*(o1/2-.4-Math.floor(t/2)*.34)),h=new Map,g=null,_=0,v=!1,y=-1,b=``;function S(e){b!==e.rules&&(d(e),b=e.rules),h=new Map;let t=[0,0];for(let n=0;n<e.board.length;n++){let r=e.board[n];if(!r)continue;let i=r-1,a=f[i][t[i]++];a.visible=!0,a.rotation.z=0,a.position.copy(s(n)),h.set(n,a)}for(let n of[0,1]){let r=e.taken[1-n];for(let e=0;e<r;e++){let r=f[n][t[n]++];if(!r)break;r.visible=!0,r.position.copy(m(n,e))}f[n].slice(t[n]).forEach(e=>{e.visible=!1})}p.forEach((t,n)=>{n<e.board.length&&t.position.copy(s(n)).setY(.15)})}let C=e=>!e.over&&e.turn===_,w=e=>e.moves().filter(e=>e.t===`move`);function T(){let e=g;if(f.flat().forEach(e=>{e.userData.ring.visible=!1}),p.forEach(e=>{e.visible=!1}),!e||!v||!C(e))return;let t=w(e);e.chain>=0&&(y=e.chain),new Set(t.map(e=>e.from)).forEach(e=>{let t=h.get(e);t&&(t.userData.ring.visible=e===y||y<0)}),y>=0&&t.filter(e=>e.from===y).forEach(e=>{p[e.to].visible=!0,p[e.to].material.color.set(e.cap==null?`#fff36a`:`#ff6a4a`)})}function E(e,r){let o=ph(t,n,e,r,.14);if(!o||!i)return-1;let c=-1,l=a*.45;for(let e=0;e<i.P.length;e++){let t=s(e),n=Math.hypot(t.x-o.x,t.z-o.z);n<l&&(l=n,c=e)}return c}function D(e,t){let n=w(e);if(t<0)return null;if(y>=0){let e=n.find(e=>e.from===y&&e.to===t);if(e)return{t:`move`,from:e.from,to:e.to}}return e.chain<0&&n.some(e=>e.from===t)?(y=t,T(),`sel`):null}return{root:n,async sync(e,t,{instant:i=!1,res:a}={}){if(_=t,n.rotation.y=_%2==1?eh:0,y=-1,!i&&a&&g&&a.t===`move`){S(g);let e=h.get(a.from);if(e){if(a.cap!=null){let t=h.get(a.cap);if(await fh(r,e,s(a.to),{h:.6,dur:.4}),t){let e=g.board[a.cap]-1;await fh(r,t,m(e,g.taken[1-e]),{h:.8,dur:.4})}}else await fh(r,e,s(a.to),{h:.22,dur:.28})}}g=e,S(e),T()},hilite(e,t,r){_=t,n.rotation.y=_%2==1?eh:0,g=e,v=r,r||(y=-1),T()},pointer(e,{x:t,y:n,G:r,can:i,choose:a}){if(!i||!v||!r||r.turn!==_)return e===`move`&&``;let o=E(t,n);if(e===`move`)return o<0?``:w(r).some(e=>e.from===y&&e.to===o||r.chain<0&&e.from===o)?`pointer`:``;if(e!==`down`)return!1;let s=D(r,o);return s&&s!==`sel`&&(y=-1,a(s)),!!s},screen(e){let r=n.localToWorld(s(e)).project(t);return[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight]},update(e,t){n.scale.setScalar(K.tall?.95:1),n.position.z=K.tall?-.35:.3,r.update(e),mh(f.flat(),t);let i=1+Math.sin(t*6)*.12;p.forEach(e=>{e.visible&&e.scale.set(i,1,i)})},clear(){v=!1,y=-1,T()}}}var c1=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),l1=[`লাল`,`নীল`],u1={tapRolls:!1,badge:(e,t)=>c1(e.left(t%2)),made:(e,t)=>e.left(t%2)>e.left(1-t%2),color:(e,t)=>i1[t%2],status(e,t,n,r){return r&&!e.over?e.chain>=0?`আবার লাফ?`:`চাল দিচ্ছে`:`${l1[t%2]} · ${c1(e.taken[t%2])}টা খেয়েছে`},score(e,t,n){let r=`<b>লাল ${c1(e.left(0))} · নীল ${c1(e.left(1))}</b> গুটি বাকি · তুমি ${l1[n%2]}${e.n===4?` দলে`:``}<br>খাওয়া ছাড়া চাল: ${c1(e.quiet)}/${c1(e.limit)} · মোট চাল ${c1(e.plies)}/${c1(e.cap)}`;return!e.over&&e.turn===n&&(r+=e.chain>=0?`<br>আরও খাওয়া যায়! লাল দাগে লাফাও, বা থামো`:`<br>নিজের গুটি ছুঁয়ে জ্বলজ্বলে বিন্দুতে নাও; লাল দাগ মানে খাওয়া`),r},buttons(e,t){return e.over||e.turn!==t||e.chain<0?[]:[{label:`থামো`,a:{t:`stop`},cls:`alt`}]},botWait:()=>500,why:()=>`এখন তোমার পালা নয়`,async show(e,t,n,r){let{sfx:i}=e;r&&(r.t===`move`?r.cap==null?i.tick():(i.hit(3),e.say(t,r.more?`খেলাম! আরও আছে…`:`খেয়ে ফেললাম!`,`joy`)):r.t===`stop`&&e.say(t,`থাক, এখানেই`,``),await e.sleep(80))},end(e){let t=e.winSides.length===2,n=[...Array(e.n).keys()].sort((t,n)=>e.winners.includes(n)-e.winners.includes(t)).map(n=>[n,t?`ড্র`:e.winners.includes(n)?`জয়ী`:`হার`,`${l1[n%2]} · ${c1(e.left(n%2))} গুটি বাকি · ${c1(e.taken[n%2])}টা খেয়েছে`]);return{title:t?`ড্র!`:null,rows:n,goal:e.why===`all`?`সব গুটি খেয়ে জয়`:e.why===`stuck`?`চাল দেওয়ার জায়গা নেই`:`বেশি গুটি যার, জয় তার`}}},d1=e=>document.getElementById(e),f1=Math.PI,p1=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,m1=e=>new Promise(t=>setTimeout(t,e)),h1=matchMedia(`(prefers-reduced-motion:reduce)`).matches,g1=(e,t)=>new Promise(n=>{h1&&(t=1);let r=performance.now(),i=a=>{let o=Math.min(1,Math.max(0,(a-r)/t));e(p1(o)),o<1?requestAnimationFrame(i):n()};requestAnimationFrame(i)}),_1=(e,t)=>{e.classList.remove(t),e.offsetWidth,e.classList.add(t)},e0={willReadFrequently:!0},t0=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),n0=Object.fromEntries(Object.entries(c.modes).map(([e,t])=>[e,{sub:t}])),r0=c.look,i0=c.variants,a0=Object.keys(i0);Object.entries(n0).forEach(([e,t])=>{t.label=`${t0(e)} জন`,t.seats=Array.from({length:e-1},(e,t)=>t+1)});function o0(e,t,n=`classic`){let r=ni(e,t,n).map.image,i=document.createElement(`canvas`);i.width=200,i.height=310;let a=i.getContext(`2d`,e0);a.beginPath(),a.roundRect(0,0,200,310,15),a.clip(),a.drawImage(r,0,0,200,310);let o=document.createElement(`canvas`);o.width=130,o.height=185;let s=o.getContext(`2d`,e0);return s.filter=`blur(5px)`,s.drawImage(i,15,15,100,155),{cut:i,soft:o}}var s0;function c0(){let e=document.createElement(`canvas`);e.width=e.height=160;let t=e.getContext(`2d`,e0),n=ai(4),r=t.createImageData(160,160);for(let e=0;e<r.data.length;e+=4){let t=n()-.5;r.data[e]=r.data[e+1]=r.data[e+2]=t>0?255:0,r.data[e+3]=Math.abs(t)*(t>0?17:60)}return t.putImageData(r,0,0),e}function l0([e,t]){let n=document.createElement(`canvas`);n.width=1200,n.height=675;let r=n.getContext(`2d`,e0);r.fillStyle=`#070607`,r.fillRect(0,0,1200,675);let i=(e,t,n,i,a,o,s)=>{r.save(),r.translate(e,t),r.rotate(a),r.scale(n,i);let c=r.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,o),c.addColorStop(.45,o+`66`),c.addColorStop(1,o+`00`),r.globalAlpha=s,r.fillStyle=c,r.fillRect(-1,-1,2,2),r.restore()};return i(60,90,640,330,.5,e,.8),i(1160,520,640,330,.5,t,.75),i(600,300,430,330,0,e,.3),i(120,60,330,150,.5,`#ffffff`,.1),i(1130,560,330,150,.5,`#ffffff`,.09),r.fillStyle=r.createPattern(s0??=c0(),`repeat`),r.fillRect(0,0,1200,675),n}function u0(e,t,n,r,i,a,o,s){a=Math.min(a,r/2,i/2);let c=o*f1/180,l=s*f1/180,u=r/2-a,d=i/2-a;e.beginPath();for(let[r,i,o]of[[u,-d,-f1/2],[u,d,0],[-u,d,f1/2],[-u,-d,f1]])for(let s=0;s<=10;s++){let u=o+f1/2*s/10,d=r+Math.cos(u)*a,f=i+Math.sin(u)*a,p=850/(850+(d*Math.sin(l)-f*Math.sin(c)));e.lineTo(t+d*Math.cos(l)*p,n+f*Math.cos(c)*p)}e.closePath()}var d0=()=>mn(()=>import(`./firebase-Dk1Q7jf3.js`),[]),f0=async e=>(await d0()).fbLogin(e),p0=async e=>(await d0()).fbSignup(e),m0=async e=>(await d0()).fbSaveProfile(e),h0=async()=>(await d0()).fbLogout(),g0=e=>document.getElementById(e),_0=Math.PI,ev=e=>new Promise(t=>setTimeout(t,e)),tv=matchMedia(`(prefers-reduced-motion:reduce)`).matches,nv=e=>[...new Intl.Segmenter(`bn`,{granularity:`grapheme`}).segment(e)].map(e=>e.segment);function rv(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=ai(12);t.lineCap=`round`,t.strokeStyle=`#fff`,t.fillStyle=`#fff`,t.beginPath(),t.arc(256,256,196,0,7),t.fill();for(let e=0;e<150;e++){let e=186+n()*48,r=n()*7,i=.25+n()*1.1;t.globalAlpha=e>206?.35+n()*.5:1,t.lineWidth=.8+n()*5,t.beginPath(),t.arc(256+n()*6,256+n()*6,e,r,r+i),t.stroke()}return e}function iv(e){let t=document.createElement(`canvas`);t.width=1024,t.height=200;let n=t.getContext(`2d`),r=ai(e);n.strokeStyle=`#fff`,n.lineCap=`round`;for(let e=0;e<170;e++){let e=26+r()*148,t=r()*170,i=1024-r()*260;n.globalAlpha=.35+r()*.65,n.lineWidth=1+r()*9,n.beginPath(),n.moveTo(t,e),n.bezierCurveTo(340,e-14,680,e+14,i,e+r()*8),n.stroke()}return t}function av(e){let t=document.createElement(`canvas`);t.width=768,t.height=300;let n=t.getContext(`2d`),r=ai(e);for(let e=0;e<34;e++){let e=r(),t=90+e*588,i=34+r()*52,a=236-Math.sin(e*_0)*120*r()-20,o=n.createRadialGradient(t-i*.3,a-i*.4,i*.1,t,a,i);o.addColorStop(0,`#ffffff`),o.addColorStop(.72,`#ffffff`),o.addColorStop(1,`#fff3e6`),n.fillStyle=o,n.beginPath(),n.arc(t,a,i,0,7),n.fill()}n.globalCompositeOperation=`destination-in`;let i=n.createLinearGradient(0,120,0,285);return i.addColorStop(0,`#000`),i.addColorStop(.35,`#000`),i.addColorStop(1,`#0000`),n.fillStyle=i,n.fillRect(0,0,768,300),t}function ov(e){let t=new i,n=new f(32,1,.1,60);n.position.z=12;let r=e=>new m().setStyle(e,tn),a={a:{value:r(`#ff9a2e`)},b:{value:r(`#ee5a10`)},c:{value:r(`#ffe3bd`)}},o={a:r(`#ff9a2e`),b:r(`#ee5a10`),c:r(`#ffe3bd`)},s={value:0},c=new L(new pn(2,2),new ln({depthTest:!1,depthWrite:!1,uniforms:{...a,t:s,o:{value:new et},asp:{value:1}},vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 v; uniform vec3 a,b,c; uniform float t,asp; uniform vec2 o;
      void main(){ vec2 p=(v-o)*vec2(asp,1.); float r=length(p), g=atan(p.y,p.x);
        float ray=smoothstep(-.12,.12,sin(g*14.+t*.22)); vec3 k=mix(c,vec3(1.),.35*(1.-smoothstep(0.,2.2,r)));
        k=mix(k,mix(c,a,.42),ray*smoothstep(.35,1.3,r)*.55); k=mix(k,a,smoothstep(1.1,3.2,r+v.y*-.35)*.55);
        vec2 h=fract(gl_FragCoord.xy/14.)-.5; k=mix(k,b,(1.-smoothstep(.1,.16,length(h)*(1.6-min(1.,r*.45))))*.16*smoothstep(.9,2.4,r)); gl_FragColor=vec4(k,1.); }`}));c.frustumCulled=!1,c.renderOrder=-50,t.add(c);let l=(e,n,r,i,a,o,s=1)=>{let c=new D(e),l=new L(new pn(r,i),new ln({transparent:!0,depthWrite:!1,uniforms:{map:{value:c},k:n,al:{value:s}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D map; uniform vec3 k; uniform float al; void main(){ vec4 c=texture2D(map,v); gl_FragColor=vec4(c.rgb*k,c.a*al); }`}));return l.position.z=a,l.renderOrder=o,t.add(l),l},u={value:new I(1,1,1)},d=l(rv(),a.a,6.1,6.1,-2.4,-30),p=l(iv(5),a.b,11,1.7,-3,-31,.85),h=l(iv(9),a.a,13,2.2,-3.4,-32,.8),g=[[3,-1.6,5.6,2.2,-26],[7,-.4,4.4,1.7,-24],[11,1.5,5.4,2.1,30]].map(([e,t,n,r,i],a)=>{let o=l(av(e),u,n,r,t,i,a===2?.92:.8);return o.drift=[.1,-.07,.05][a],o}),_={},v=null,y=0,b=e=>{if(v?.id===e)return;let n=v;v=_[e]??=(()=>{let n=_n(e,8,_r[e].face<0?e+`-m`:e);return t.add(n.m),n})();for(let e of Object.values(_))e.m.visible=e===v;v.calm(),v.born=0,n&&v.act(`joy`,.8);let r=_r[e].theme;o.a.setStyle(r[0],tn),o.b.setStyle(r[1],tn),o.c.setStyle(r[2],tn)},x=nn.map(([n,r])=>{let i=e.card(n,r);return t.add(i),i}),S=[],C={x:0,y:0,mx:0,my:0},w=0,T=0,E=!1,O=0,k=0,A=1;addEventListener(`pointermove`,e=>{C.mx=e.clientX/innerWidth*2-1,C.my=e.clientY/innerHeight*2-1});let j=rt;return{scene:t,camera:n,update:function(e,r){let i=innerWidth,l=innerHeight;n.aspect=i/l;let u=Math.tan(_0*16/180)*12,f=u*n.aspect;E=i/l<.95,n.updateProjectionMatrix(),O=E?0:-f*.46,k=E?u*.63:-u*.04,A=E?Math.min(f*1.02,u*.6)/3.05:Math.min(u*1.75,f*.98)/6.1,C.x+=(C.mx-C.x)*e*3,C.y+=(C.my-C.y)*e*3,tv&&(C.x=C.y=0),n.position.x=C.x*.55,n.position.y=-C.y*.3,n.lookAt(0,0,0),s.value=tv?0:r,c.material.uniforms.asp.value=n.aspect,c.material.uniforms.o.value.set(O/f,k/u);let m=1-Math.exp(-e*4);for(let e in o)a[e].value.lerp(o[e],m);if(d.position.x=O,d.position.y=k+.25*A,d.scale.setScalar(A*(1+Math.sin(r*.8)*.012+y*.1)),d.rotation.z=r*.05,p.position.set(O+2.4*A,k-2.2*A,-3),p.rotation.z=.34,h.position.set(f*.72,u*.72,-3.4),h.rotation.z=.62+Math.sin(r*.3)*.02,g.forEach((e,t)=>{let n=f+4;e.position.x=(r*e.drift+[.2,.9,.55][t]*n*2)%(n*2)-n,e.position.y=[-u*.62,-u*.8,-u*.98][t]-(E?-u*1.02:0)+Math.sin(r*.5+t)*.05,e.visible=!(E&&t===2)}),v){v.born=Math.min(1,v.born+e*1.7);let[t,n,i,a]=v.C.box,[o,s]=v.C.size,c=Math.min(5.1/(a-n),5.6/(i-t))*A,l=1-(1-v.born)**3,u=v.C.face===1?1:-1;v.amp=.012*A/c*.8,v.scale(c*(.86+.14*l),1),v.u.fade.value=l,v.m.position.set(O-u*((t+i)/2-o/2)*c,k-2.75*A+(a-s/2)*c-(1-l)*1.4*A-(E?0:.1),0),v.update(e,r)}y=Math.max(0,y-e),T=Math.max(0,T-e*1.4),w+=e*(tv?0:.34+T*3.4),x.forEach((e,t)=>{let n=w+t/x.length*_0*2,i=3.05*A,a=Math.sin(n)*2.3*A;e.position.set(O+Math.cos(n)*i,k+.1*A+Math.sin(n)*-.85*A+Math.sin(r*1.2+t*2)*.08,a),e.scale.setScalar(.62*A),e.rotation.set(.12+Math.sin(r*.9+t)*.16,-n+_0/2+Math.sin(r*.7+t*1.7)*.4,.16*Math.sin(t*2.4)),e.traverse(e=>{e.renderOrder=a>0?10+a:-10+a})});for(let n of[...S]){n.t+=e/.9;let r=n.t;r>=1?(t.remove(n.g),S.splice(S.indexOf(n),1)):(n.g.position.set(n.x0+(O-n.x0)*r,n.y0+(k+.4-n.y0)*r+Math.sin(r*_0)*1.5,1.6-r*1.2),n.g.rotation.set(r*5,r*8,n.r+r*3),n.g.scale.setScalar(.4*A*(1-r*.55)))}},show:b,get cat(){return v},rush(e){T=Math.max(T,e)},cheer(){y=1.2,T=1.6,v.act(`joy`,2.4)},toss(){if(tv||S.length>7)return;let n=Math.tan(_0*16/180)*12,r=n*innerWidth/innerHeight,i=e.card(...j[Math.floor(Math.random()*j.length)]);i.traverse(e=>{e.renderOrder=40}),t.add(i),S.push({g:i,t:0,r:Math.random()*6,x0:E?(Math.random()-.5)*r:r*(.08+Math.random()*.25),y0:E?-n*.1:(Math.random()-.6)*n*.9})}}}var sv=[`kkkkkkk krrrrrk krwwwrk krwrwrk krwwwrk krrrrrk kkkkkkk`,`...kk.. ..kyk.. .kyyk.. kyyyykk .kkyyyk ..kyyk. ..kkk..`,`.kkkkk. kbbbbbk kbwbbbk kbbwbbk kbbbwbk kbbbbbk .kkkkk.`,`...k... ..kyk.. kkkykkk kyyyyyk .kyyyk. kyykyyk kkk.kkk`,`kkkkkkk kggkggk kgggggk kkgwgkk kgggggk kggkggk kkkkkkk`],cv={k:`#1d1512`,r:`#d3202f`,y:`#f2c512`,b:`#1683c8`,g:`#23a04a`,w:`#ffffff`},lv=e=>`<svg viewBox="0 0 7 7" shape-rendering="crispEdges">${e.split(` `).map((e,t)=>[...e].map((e,n)=>cv[e]?`<rect x="${n}" y="${t}" width="1.02" height="1.02" fill="${cv[e]}"/>`:``).join(``)).join(``)}</svg>`,uv=0;async function dv(e,t){let n=++uv,r=nv(t);if(e.setAttribute(`aria-label`,t),tv){e.textContent=t;return}let i=sv.map((e,t)=>{let n=document.createElement(`i`);return n.innerHTML=lv(e),n.style.animationDelay=t*60+`ms`,n});e.replaceChildren(...i),await ev(560);for(let t=0;t<r.length;t++){if(n!==uv)return;let a=Object.assign(document.createElement(`span`),{textContent:r[t]});r[t]===` `&&(a.innerHTML=`&nbsp;`);let o=i.filter(e=>e.isConnected&&!e.classList.contains(`eaten`));e.insertBefore(a,o[0]||null),o.length>Math.ceil(sv.length*(r.length-1-t)/r.length)&&(o[0].classList.add(`eaten`),setTimeout(()=>o[0].remove(),260)),await ev(Math.max(45,95-r.length*2))}}var fv=new WeakMap;function pv(e,t){if(clearTimeout(fv.get(e)),tv){e.placeholder=t[0];return}let n=0,r=0,i=!1,a=()=>{let o=nv(t[n]);r+=i?-1:1,e.placeholder=o.slice(0,r).join(``)+(r<o.length?`|`:``);let s=i?34:85;r===o.length&&(i=!0,s=1700),r<=0&&(i=!1,n=(n+1)%t.length,s=350),fv.set(e,setTimeout(a,s))};a()}var mv=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(mv||{}),hv=[0,1],gv=[1,0],_v=[2,3],ey=[3,2],ty={L:hv,M:gv,Q:_v,H:ey},ny=/^\d*$/,ry=/^[A-Z0-9 $%*+./:-]*$/,iy=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,ay=1,oy=40,sy=3,cy=3,ly=40,uy=10,dy=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],fy=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],py=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<ay||e>oy)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,mv.Timing),this.setFunctionModule(e,6,e%2==0,mv.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,hy(r,e));this.setFunctionModule(8,7,hy(r,6)),this.setFunctionModule(8,8,hy(r,7)),this.setFunctionModule(7,8,hy(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,hy(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,hy(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,hy(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=hy(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,mv.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,mv.Alignment)}setFunctionModule(e,t,n,r=mv.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==d2(t,n))throw RangeError(`Invalid argument`);let r=fy[n[0]][t],i=dy[n[0]][t],a=Math.floor(u2(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=f2(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=p2(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(u2(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=hy(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=sy:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ly),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ly}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=sy:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*ly),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*ly}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=cy)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*uy}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function my(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function hy(e,t){return!!(e>>>t&1)}var gy=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},_y=[1,10,12,14],e2=[2,9,11,13],t2=[4,8,16,16];function n2(e,t){return e[Math.floor((t+7)/17)+1]}function r2(e){let t=[];for(let n of e)my(n,8,t);return new gy(t2,e.length,t)}function i2(e){if(!o2(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);my(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new gy(_y,e.length,t)}function a2(e){if(!s2(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=iy.indexOf(e.charAt(n))*45;r+=iy.indexOf(e.charAt(n+1)),my(r,11,t)}return n<e.length&&my(iy.indexOf(e.charAt(n)),6,t),new gy(e2,e.length,t)}function o2(e){return ny.test(e)}function s2(e){return ry.test(e)}function c2(e,t){let n=0;for(let r of e){let e=n2(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function l2(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function u2(e){if(e<ay||e>oy)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function d2(e,t){return Math.floor(u2(e)/8)-dy[t[0]][e]*fy[t[0]][e]}function f2(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=m2(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=m2(n,2)}return t}function p2(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=m2(t,e))}return n}function m2(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function h2(e,t,n=1,r=40,i=-1,a=!0){if(!(ay<=n&&n<=r&&r<=oy)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=d2(o,t)*8,i=c2(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[gv,_v,ey])a&&s<=d2(o,e)*8&&(t=e);let c=[];for(let t of e){my(t.mode[0],4,c),my(t.numChars,n2(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=d2(o,t)*8;my(0,Math.min(4,l-c.length),c),my(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)my(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new py(o,t,u,i)}function g2(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:o2(e)?[i2(e)]:s2(e)?[a2(e)]:[r2(l2(e))]:Array.isArray(e)?[r2(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=h2(c,ty[n],i,a,o,r),u=_2({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function _2(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=mv.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function e4(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function t4(e,t={}){let n=g2(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${e4(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${e4(a)}" d="${l.join(``)}"/>`,c+=`</svg>`}var n4=e=>document.getElementById(e),r4=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),q=(e,t,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n.filter(e=>e!=null)),r},i4=(e,t,n)=>{let r=q(`button`,e,t);return r.type=`button`,r.onclick=n,r},a4=e=>{let t=q(`i`,`face`);return t.style.backgroundImage=`url(${ir(e)})`,t.dataset.c=e,t},o4=e({boom:()=>c3,card:()=>t3,cry:()=>e6,gameOpen:()=>g3,hit:()=>o3,laugh:()=>_3,loadDone:()=>p3,loadTick:()=>f3,lose:()=>d3,mute:()=>p4,no:()=>i3,play:()=>n3,portalOpen:()=>m3,shuffle:()=>r3,special:()=>a3,tick:()=>e3,uiReveal:()=>h3,unlock:()=>f4,uno:()=>l3,volume:()=>m4,whoosh:()=>s3,win:()=>u3}),s4,c4,l4,u4=!1,d4=.5;function f4(){if(!s4){s4=new AudioContext,c4=s4.createGain(),c4.gain.value=u4?0:d4,c4.connect(s4.destination),l4=s4.createBuffer(1,s4.sampleRate,s4.sampleRate);let e=l4.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}s4.state===`suspended`&&s4.resume()}function p4(e){u4=e,c4&&(c4.gain.value=e?0:d4)}function m4(e){d4=Math.max(0,Math.min(1,e))*.8,c4&&(c4.gain.value=u4?0:d4)}function h4(e,t,n){let r=s4.createGain(),i=s4.currentTime+t;return r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(.001,i+n),r.connect(c4),[r,i]}function g4(e,t,n,r=0,i=.8){if(!s4)return;let[a,o]=h4(e,r,t),s=s4.createBufferSource(),c=s4.createBiquadFilter();s.buffer=l4,c.type=`bandpass`,c.frequency.value=n,c.Q.value=i,s.connect(c).connect(a),s.start(o,Math.random()*.5,t)}function _4(e,t,n,r,i=0,a=`triangle`){if(!s4)return;let[o,s]=h4(n,i,r),c=s4.createOscillator();c.type=a,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+r),c.connect(o),c.start(s),c.stop(s+r)}var e3=()=>g4(.12,.03,3800),t3=()=>g4(.28,.08,2200+Math.random()*900),n3=()=>{g4(.5,.1,1500),_4(190,80,.4,.1,.02,`sine`)},r3=()=>{for(let e=0;e<9;e++)g4(.2,.05,2600,e*.035)},i3=()=>{_4(170,140,.2,.12,0,`square`)},a3=()=>{_4(330,660,.25,.16),_4(500,990,.2,.2,.08)},o3=e=>{_4(260,45,.7,.4,0,`sine`),g4(.4,.25,500),_4(200+e*12,90,.14,.3,0,`sawtooth`)},s3=()=>{for(let e=0;e<12;e++)g4(.05+e*.035,.16,400+e*260,e*.075,.6);_4(60,240,.3,1,0,`sine`)},c3=()=>{_4(130,28,1,.9,0,`sine`),g4(.7,.6,260)},l3=()=>{[523,659,988].forEach((e,t)=>_4(e,e,.3,.2,t*.08))},u3=()=>{[523,659,784,1047,1319].forEach((e,t)=>_4(e,e,.3,.35,t*.11))},d3=()=>{[392,330,262].forEach((e,t)=>_4(e,e*.97,.25,.35,t*.16))},f3=e=>{if(!s4||s4.state!==`running`)return;let t=290+e*600;_4(t,t*1.09,.14+e*.12,.065,0,`triangle`),_4(t*2,t*2.08,.05+e*.05,.04,.005,`sine`),g4(.09+e*.06,.025,2400+e*2200,0,1.3)},p3=()=>{s4&&s4.state===`running`&&([523,659,784,988,1175].forEach((e,t)=>_4(e,e*1.015,.24,.42,t*.05,`triangle`)),_4(131,262,.22,.45,0,`sine`),g4(.28,.45,1400,.02,.65))},m3=()=>{if(s4&&s4.state===`running`){_4(150,420,.24,.55,0,`sine`),_4(330,660,.14,.45,.08,`triangle`);for(let e=0;e<6;e++)g4(.06+e*.035,.14,650+e*320,e*.06,.75)}},h3=()=>{s4&&s4.state===`running`&&([587,784,988,1175].forEach((e,t)=>_4(e,e*1.02,.11,.2,t*.065,`sine`)),g4(.09,.12,3400,.04,1.1))},g3=()=>{s4&&s4.state===`running`&&(c3(),[262,392,523,659,784].forEach((e,t)=>_4(e,e*1.01,.2,.42,.06+t*.045,`triangle`)))},_3=(e=1)=>{for(let t=0;t<6;t++){let n=(430-t*22+t%2*30)*e;g4(.13,.05,1900,t*.13),_4(n*1.25,n*.8,.16,.1,t*.13+.02,`sawtooth`)}},e6=(e=1)=>{for(let t=0;t<3;t++){let n=t*.42;_4(520*e,330*e,.16,.34,n),_4(790*e,500*e,.06,.3,n+.02,`sine`),g4(.06,.12,3200,n+.3)}},t6=[{urls:[`stun:stun.cloudflare.com:3478`,`stun:stun.l.google.com:19302`,`stun:stun1.l.google.com:19302`]}],n6=`runo-voice`,r6={mic:`<path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/>`,micOff:`<path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M18 11a6 6 0 0 1-.6 2.6M12 17v3.5M4 4l16 16"/>`,spk:`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>`,spkOff:`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 10 4.5 4.5M20.5 10 16 14.5"/>`,minus:`<path d="M6 12h12"/>`,plus:`<path d="M6 12h12M12 6v12"/>`,more:`<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>`},i6=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,a6=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),o6=e=>a6(Math.round(e).toLocaleString(`en-US`)),s6=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,c6=s6(`<path d="M14.5 5 7.5 12l7 7"/>`),l6=s6(`<path d="m9.5 5 7 7-7 7"/>`);mr(),document.body.classList.add(`booted`,`menu-on`);var J=e=>document.getElementById(e),u6=`runo-sholo`,Y={mode:aa.mode,speed:1,sound:!0,theme:`arena`,rules:`classic`,name:`তুমি`,char:`shark`,bots:{},pic:null};try{Object.assign(Y,JSON.parse(localStorage.getItem(u6))||{})}catch{}_r[Y.char]||(Y.char=`shark`),aa.modes.includes(+Y.mode)||(Y.mode=aa.mode),oa.includes(Y.rules)||(Y.rules=oa[0]),document.getElementById(`r-list`).insertAdjacentHTML(`beforeend`,c.rules);var d6=null;function f6(e=d6||Y.rules){d6=e;let t=J(`d-rules`);t.dataset.r=e,t.querySelectorAll(`.r-tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.r===e))}var p6=()=>{try{localStorage.setItem(u6,JSON.stringify(Y))}catch{h6(`ব্রাউজারে জায়গা কম, সেটিংস সেভ হয়নি`)}},m6,h6=(e,t=3200)=>{let n=J(`note`);n.textContent=e,n.classList.add(`on`),clearTimeout(m6),m6=setTimeout(()=>n.classList.remove(`on`),t)},X,Z,Q=0,g6=0,_6=null,eb=!0,tb,nb=[],$=null,rb=()=>X?.n||Y.mode,ib=e=>(e-Q+rb())%rb(),ab=e=>J(`seats`).children[ib(e)],ob=e=>e===Q?$?nb[e].name:Y.name:nb[e].name,sb=e=>new Promise(t=>setTimeout(t,e/($?$.queue.length>1?2.5:1:Y.speed))),cb=e=>Y.bots[e]||_r[e].name,lb=e=>[{name:Y.name,char:Y.char},...mt.filter(e=>e!==Y.char).slice(0,e-1).map(e=>({name:cb(e),char:e,bot:!0}))];function ub(e,t=2e3){J(`toast`).innerHTML=``,J(`toast`).append(Object.assign(document.createElement(`span`),{textContent:e})),J(`toast`).classList.add(`on`),clearTimeout(tb),tb=setTimeout(()=>J(`toast`).classList.remove(`on`),t)}function db(e,t=`#fff`){let n=J(`burst`);n.textContent=e,n.style.color=t,n.style.fontSize=e.length>9?K.tall?`104px`:`120px`:``,n.classList.remove(`go`),n.offsetWidth,n.classList.add(`go`)}function fb(e,t=!1){let n=[...e].map(e=>e.codePointAt(0).toString(16)).filter(e=>e!==`fe0f`).join(`-`),r=Object.assign(document.createElement(`img`),{className:`emo-img`,alt:e,draggable:!1,decoding:`async`,src:t?`https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/${n}.png`:`https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${n}.png`});return r.onerror=()=>r.replaceWith(document.createTextNode(e)),r}function pb(e,t,n=``){let r=ab(e).querySelector(`.say`);n===`emo`?r.replaceChildren(fb(t,!0)):r.textContent=t,r.className=`say `+n,r.offsetWidth,r.classList.add(`go`)}J(`seats`).append(...Array.from({length:7},(e,t)=>{let n=document.createElement(`div`);return n.className=`seat`,n.innerHTML=`${t?``:`<img alt="" hidden><video muted playsinline autoplay hidden></video>`}<div class="plate"><b></b><small>চালছে</small><u></u></div><i class="count wide"></i><div class="say"></div>`,n}));function mb(){let e=document.documentElement.style;for(let t of[`W`,`H`,`cx`,`cy`,`k`])e.setProperty(`--`+t,K[t]);e.setProperty(`--raise`,Z.raised+`px`),document.body.classList.toggle(`tall`,K.tall),document.body.classList.toggle(`small`,K.small),[...J(`seats`).children].forEach((e,t)=>{let n=Z.slots[t];if(e.hidden=!n||!X||t>=rb(),!n)return;let r=Math.min(n.w,n.h*1.05),i=n.x-r/2,a=n.y-n.h,o=(t,n,r)=>{let o=e.querySelector(t);o.style.left=n-i+`px`,o.style.top=r-a+`px`};e.style.cssText=`left:${i}px;top:${a}px;width:${r}px;height:${n.h}px`,o(`.plate`,...n.plate),o(`.count`,...n.count);let s=e.querySelector(`.say`);t===0?(s.style.top=`-22px`,s.style.left=r*.08+`px`,s.style.right=`auto`):(s.style.top=Math.max(6-a,n.h*.1)+`px`,s.style.left=n.x<K.W*.62?r*.72+`px`:`auto`,s.style.right=n.x<K.W*.62?`auto`:r*.8+`px`)})}function hb(e,t){nb=e,Q=t,Z.arrange(rb());let n=[];e.forEach((e,t)=>{n[ib(t)]=e.char}),Z.chars.seat(n,Z.slots),Z.chars.calm(),mb(),m5()}var gb=()=>{let e=[];nb.forEach((t,n)=>{e[ib(n)]=t.char}),Z.chars.seat(e,Z.slots)};function _b(){t5(),X&&(gb(),mb(),m5(),Z.board.sync(X,Q,{instant:!0}),p8({stagger:0}))}var e8=J(`roll`),t8=e8.querySelector(`canvas`);function n8(e){let t=t8.getContext(`2d`);t.clearRect(0,0,120,120),t.drawImage(ui(e||6,120),0,0)}function r8(){for(let e=0;e<rb();e++){let t=ab(e);if(!t)continue;let n=t.querySelector(`.count`),r=X.turn===e&&X.phase!==`over`;t.hidden=!1;let i=u1.badge(X,e);n.textContent=i??``,n.hidden=i==null||i===``,n.classList.toggle(`made`,!!u1.made?.(X,e)),t.style.setProperty(`--pc`,u1.color(X,e)),t.querySelector(`.plate b`).textContent=ob(e),t.querySelector(`.plate small`).textContent=u1.status(X,e,Q,r),t.classList.toggle(`on`,r)}let e=J(`score`);e.hidden=!1,e.innerHTML=u1.score(X,ob,Q),a8(),Z.turn(X.phase===`over`?-1:ib(X.turn),1),c8()}var i8=()=>!!_6&&!eb&&X&&X.phase!==`over`;function a8(){let e=i8(),t=u1.buttons(X,Q,e)||[],n=t.find(e=>e.a?.t===`roll`),r=t.filter(e=>e!==n);e8.hidden=!n&&!u1.dice,e8.disabled=!(e&&n&&!n.off),n?.label&&(e8.querySelector(`span`).textContent=n.label),(u1.dice||n)&&n8(X.die||X.last?.die);let i=J(`acts`);i.hidden=!r.length,i.replaceChildren(...r.map(t=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`act `+(t.cls||``),n.innerHTML=t.html||``,t.html||(n.textContent=t.label),n.disabled=!e||!!t.off,n.onclick=()=>t.run?t.run({S:Z,G:X,me:Q}):ux(t.a),n}));let a=J(`tray`),o=u1.tray?.(X,Q,e,ux);a.hidden=!o||!o.length,o&&a.replaceChildren(...o);let s=J(`info`),c=u1.info?.(X,Q,ob);if(s.hidden=!c,c){s.innerHTML=c;let e=J(`score`);s.style.left=e.offsetLeft+`px`,s.style.top=e.offsetTop+e.offsetHeight+12+`px`,s.style.width=e.offsetWidth+`px`}}var o8=null,s8=3e4;function c8(){let e=$||o8;if(document.querySelectorAll(`.plate u`).forEach(e=>{e.className=``}),!e?.due||X.phase===`over`||e.queue.length)return;let t=e.due-performance.now(),n=ab(X.turn).querySelector(`u`);t<=0||nb[X.turn].bot||(n.offsetWidth,n.style.animationDuration=e.turnMs+`ms`,n.style.animationDelay=Math.min(0,t-e.turnMs)+`ms`,n.className=`run`)}var l8=null,u8=-1,d8=()=>u1.cards?.(X,Q)?.hands?.[Q]||[];function f8(){let e=u1.cards?.(X,Q);if(!e)return null;let t=[];for(let n=0;n<rb();n++)t[ib(n)]=e.hands[n]||[];return{hands:t,trick:(e.trick||[]).map(e=>({s:ib(e.p),card:e.card})),sweep:e.sweep==null?void 0:ib(e.sweep)}}function p8(e={}){let t=f8();if(t)return i7?.open&&!e.preview&&(t.hands[0]=[]),u8>=t.hands[0].length&&(u8=-1),Z.sync(t,{sel:u8,...e})}async function m8(e){r8(),await Promise.all([Z.board.sync(X,Q,e),p8(e)])}var h8=`runo-sholo-saved`;function g8(){if(!($||!X||i7.open))try{localStorage.setItem(h8,JSON.stringify({g:X.snapshot(),v:aa.id,table:nb,me:Q,at:Date.now()}))}catch{}}function _8(){try{localStorage.removeItem(h8)}catch{}}function ex(){try{let e=JSON.parse(localStorage.getItem(h8));return!e?.g||e.v!==aa.id||!Array.isArray(e.table)?null:Date.now()-(e.at||0)>864e5?(_8(),null):e}catch{return null}}async function tx(e){eb=!0,Z.board.clear(),Z.chars.calm(),Z.board.show?.(6),await m8({instant:!0}),r3(),await sb(400)}async function nx(){let e=++g6,t=()=>e===g6;if(await tx(t),t()){for(g8();t()&&X.phase!==`over`;){let e=X.turn,n=e===Q?await rx(t):await ix(e,t);if(!t())return;if(n){if(await ox(e,n,t),!t())return;g8()}}t()&&(g8(),await sb(500),t()&&px())}}async function rx(e){eb=!1;let t=0;$||(o8={due:performance.now()+s8,turnMs:s8,queue:[]},t=setTimeout(()=>{e()&&(h6(`সময় শেষ, তোমার হয়ে চাল দেওয়া হলো`),_6?.(ia(X)))},s8));try{let e=new Promise(e=>{_6=e,l8=()=>e(null)});Z.board.hilite(X,Q,!0);let t=u1.auto?.(X,Q);return t&&setTimeout(()=>_6?.(t),450),r8(),await e}finally{l8=_6=null,eb=!0,clearTimeout(t),o8=null,Z.board.hilite(X,Q,!1),a8()}}async function ix(e,t){for(r8(),await sb(u1.botWait?.(X)??600);t()&&document.querySelector(`dialog[open]`);)await new Promise(e=>setTimeout(e,200));return ia(X)}var ax={say:(...e)=>pb(...e),burst:(...e)=>db(...e),toast:(...e)=>ub(...e),note:(...e)=>h6(...e),sfx:o4,get S(){return Z},at:e=>ib(e),name:e=>ob(e),get me(){return Q},get G(){return X},sleep:e=>sb(e),act:(e,t,n)=>Z.chars.act(ib(e),t,n)};async function ox(e,t,n,r){let i;if(!(i=r?r.x??!0:function(e,t,n){return!n||n.t!==`move`&&n.t!==`stop`?!1:e.act(t,n)}(X,e,t))){r?(X=na(r.s),await m8()):e===Q&&(i3(),ub(u1.why?.(X,t)||`এই চাল দেওয়া যায় না`,1600));return}let a=X;i.die&&Z.board.roll&&(r3(),Z.chars.act(ib(e),`toss`),await Z.board.roll(i.die,650/($?1:Y.speed),e,i),n8(i.die),e3()),r&&(X=na(r.s)),n()&&(await u1.before?.(ax,e,t,i),r8(),await Promise.all([Z.board.sync(X,Q,{a:t,p:e,res:i,before:a}),p8()]),n()&&(await u1.show(ax,e,t,i),n()&&r8()))}async function sx(e){let t=++g6,n=()=>t===g6&&!!$,r=()=>new Promise(e=>{$.wake=e});for(e?await tx(n):(eb=!0,await m8({instant:!0}));n();){if(!$.queue.length){if(X.phase===`over`){r8(),J(`d-end`).open||(await sb(600),n()&&!$.queue.length&&px()),n()&&!$.queue.length&&await r();continue}if(X.turn!==Q){eb=!0,r8(),$.queue.length||await r();continue}let e=await rx(n);if(!n())return;if(!e)continue;eb=!0,r8(),dr({t:`act`,a:e})||ub(`সংযোগ নেই, আবার যুক্ত হচ্ছে…`,4e3),$.queue.length||await r();continue}let e=$.queue.shift(),{p:t,a:i}=e;i.t!==`again`&&await ox(t,i,n,e)}}function cx(e){if(!$)return;$.queue.push(e);let t=$.wake;$.wake=null,t?.(),l8?.()}var lx=e=>performance.now()+e;U(`start`,async e=>{g6++,l8?.(),_6=null,$={queue:[],wake:null,due:lx(e.left),turnMs:e.turnMs};let t=$;if(await n7,a7.open)for(a7.close();a7.open||i7.busy;)await new Promise(e=>setTimeout(e,100));for(;i7.open&&i7.busy;)await new Promise(e=>setTimeout(e,60));if($!==t)return;document.querySelectorAll(`dialog[open]`).forEach(e=>e.close());let n=()=>{_8(),X=na(e.s),Z.setDeckStyle(e.rules),Z.clear(),Z.board.clear(),hb(e.seats,e.me),sx(e.fresh)};i7.open?(e7=n,await i7.play(e.seats.length)||n()):n()}),U(`act`,e=>{$&&e.s&&($.due=lx(e.left),cx({p:e.p,a:e.a,s:e.s,x:e.x}))}),U(`no`,()=>cx({p:Q,a:{t:`again`}})),U(`seat`,e=>{$&&nb[e.p]&&(h6(`${nb[e.p].name} চলে গেছে, তার জায়গায় বট খেলছে`),nb[e.p].bot=!0)}),U(`room`,e=>{$&&nb.forEach((t,n)=>{let r=e.players.find(e=>e.uid&&e.uid===t.uid);ab(n)?.classList.toggle(`away`,!!r&&!r.on)})}),U(`down`,()=>{$&&ub(`সংযোগ গেছে, আবার যুক্ত হচ্ছে…`,6e4)}),U(`me`,()=>{$&&setTimeout(()=>{$&&!o7.room?(h6(`খেলাটা আর চলছে না`),g7()):J(`toast`).classList.remove(`on`)},1500),t9()}),U(`elsewhere`,()=>{h6(`অন্য ট্যাবে বা ফোনে এই অ্যাকাউন্ট খোলা হয়েছে`),$&&g7()});function ux(e){if(!_6||eb||!e)return;let t=_6;_6=null,t(e)}var dx=()=>i8()&&(u1.buttons(X,Q,!0)||[]).some(e=>e.a?.t===`roll`&&!e.off);function fx(){dx()&&ux({t:`roll`})}e8.onclick=fx;function px(){let e=X.winners?.length?X.winners:[X.winner],t=e.includes(Q),n=!$||o7.host,r=e[0],i=u1.end(X,Q,ob);!$&&X.over&&dr({t:`solo`,won:t}),(t?u3:d3)(),e.forEach(e=>{e>=0&&Z.chars.act(ib(e),`joy`,5)});for(let t=0;t<rb();t++)e.includes(t)||Z.chars.act(ib(t),`cry`,2.5);r>=0&&pb(r,`জিতে গেছি!`,`joy`),J(`d-end`).querySelector(`h2`).textContent=i.title||(t?`তুমি জিতেছো!`:r>=0?`${ob(r)} জিতেছে!`:`ড্র!`),J(`rows`).replaceChildren(...i.rows.map(([t,n,r])=>{let i=document.createElement(`div`),a=document.createElement(`i`);i.className=`row`+(e.includes(t)?` win`:``),a.className=`face`,a.style.backgroundImage=`url(${ir(nb[t].char)})`;let o=Object.assign(document.createElement(`span`),{textContent:ob(t)});return r&&o.append(Object.assign(document.createElement(`small`),{className:`sub`,textContent:`  `+r})),i.append(a,o,Object.assign(document.createElement(`span`),{textContent:n})),i})),J(`goal`).textContent=i.goal||``,J(`next`).disabled=!n,J(`next`).textContent=n?`আবার খেলি`:`হোস্ট আবার শুরু করবে`,J(`d-end`).showModal()}J(`d-end`).oncancel=e=>e.preventDefault(),J(`next`).onclick=()=>{if($)return dr({t:`next`});J(`d-end`).close(),hx(Y.mode)},J(`end-menu`).onclick=()=>{$&&o7.leave(),_8(),g7()};var mx=e=>sa({n:+e,rules:Y.rules});function hx(e=Y.mode){document.querySelectorAll(`dialog[open]`).forEach(e=>e.close()),l8?.(),_6=null,_8(),Z.setDeckStyle(Y.rules),X=mx(e),Z.board.clear(),hb(lb(+e),0),nx()}function gx(e){document.querySelectorAll(`dialog[open]`).forEach(e=>e.close()),l8?.(),_6=null,X=na(e.g),Y.mode=X.n,oa.includes(X.rules)&&(Y.rules=X.rules),p6(),Z.setDeckStyle(Y.rules),Z.board.clear(),hb(e.table,e.me||0),nx()}var _x=J(`gl`),e5=()=>X&&!i7.open&&!a7.open,t5=()=>{let e=document.documentElement.style;for(let t of[`W`,`H`,`cx`,`cy`,`k`])e.setProperty(`--`+t,K[t])},n5=e=>({x:e.clientX,y:e.clientY,G:X,me:Q,can:i8(),choose:ux,e});_x.addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`&&!Z.board.drag?.()&&Z?.look(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),!X||!e5())return;let t=Z.board.pointer?.(`move`,n5(e));_x.style.cursor=t??(i8()&&Z.board.pick?.(e.clientX,e.clientY,X,Q)?`pointer`:``)}),_x.addEventListener(`pointerup`,e=>{e5()&&Z.board.pointer?.(`up`,n5(e))}),_x.addEventListener(`pointerdown`,e=>{if(!e5()||Z.board.pointer?.(`down`,n5(e))||!i8())return;if(dx()&&u1.tapRolls!==!1)return fx();if(u1.cards){let t=d8(),n=Z.pick(e.clientX/K.k,e.clientY/K.k,t.length,u8);if(n>=0){let e=u1.cardAct?.(X,Q,n);if(e)return u8=-1,ux(e);i3(),ub(u1.why?.(X,{card:n})||`এই কার্ড এখন দেওয়া যায় না`,1500);return}}let t=Z.board.pick?.(e.clientX,e.clientY,X,Q);t&&ux(t)}),_x.addEventListener(`pointermove`,e=>{if(!u1.cards||!X||!e5()||e.pointerType===`touch`)return;let t=d8(),n=Z.pick(e.clientX/K.k,e.clientY/K.k,t.length,u8);n!==u8&&(u8=n,Z.select(t,n,i8()&&!!u1.cardAct?.(X,Q,n)))}),addEventListener(`pointerdown`,f4),addEventListener(`keydown`,f4),addEventListener(`keydown`,e=>{if(!e5()||document.querySelector(`dialog[open]`)||e.target.closest?.(`input,textarea`)||e.target.closest?.(`button,.target`)&&(e.key===`Enter`||e.key===` `))return;let t=e.key.toLowerCase();if(t===`enter`||t===` `){if(e.preventDefault(),dx())fx();else{let e=(u1.buttons(X,Q,!0)||[]).find(e=>!e.off&&!e.run);e&&i8()&&ux(e.a)}}else if(i8()&&u1.key){let e=u1.key(X,Q,t);e&&ux(e)}else t===`escape`&&_7()});var r5=[`😂`,`😀`,`😍`,`🥶`,`🥴`,`🥺`,`💩`,`😈`,`🤡`,`💀`,`👺`,`😡`,`😱`,`😭`,`👻`],i5=J(`chat-bar`),a5=J(`chat-toggle`),o5=J(`emo-tray`),s5=J(`chat-emo`),c5=J(`chat-in`);s5.replaceChildren(fb(`😀`));var l5=null;function u5(e){clearTimeout(l5),i5.classList.toggle(`up`,!e),a5.setAttribute(`aria-expanded`,String(e)),e||(o5.hidden=!0,s5.setAttribute(`aria-expanded`,`false`))}a5.onclick=e=>{e.stopPropagation(),u5(!0)};function d5(e,{emoji:t,text:n}){!X||e<0||e>=rb()||(pb(e,t||n,t?`emo`:``),e3(),t?Z.chars.act(ib(e),[`😭`,`💀`,`😱`,`🥶`,`🥺`,`😡`].includes(t)?`cry`:`joy`,1.4):Z.chars.act(ib(e),`toss`))}function f5(e){$?dr({t:`chat`,...e}):d5(Q,e),clearTimeout(l5),l5=setTimeout(()=>{document.activeElement!==c5&&o5.hidden&&u5(!1)},650)}o5.replaceChildren(...r5.map(e=>{let t=Object.assign(document.createElement(`button`),{type:`button`,title:e,ariaLabel:e,onclick:()=>{o5.hidden=!0,s5.setAttribute(`aria-expanded`,`false`),f5({emoji:e})}});return t.append(fb(e)),t})),s5.onclick=e=>{e.stopPropagation(),clearTimeout(l5),u5(!0),o5.hidden=!o5.hidden,s5.setAttribute(`aria-expanded`,String(!o5.hidden))},document.addEventListener(`pointerdown`,e=>{e.target.closest?.(`#chat-bar`)||(o5.hidden||(o5.hidden=!0,s5.setAttribute(`aria-expanded`,`false`)),i5.classList.contains(`up`)||u5(!1))}),J(`chat-form`).onsubmit=e=>{e.preventDefault();let t=c5.value.trim();t&&(c5.value=``,c5.blur(),f5({text:t}))},U(`chat`,e=>{let t=e.p>=0?e.p:nb.findIndex(t=>t.uid&&t.uid===e.uid);t>=0&&d5(t,e)});var p5=null;function m5(){let[e,t]=J(`seats`).children[0].querySelectorAll(`img, video`);Y.pic&&(e.src=Y.pic),e.hidden=!Y.pic||!!p5,t.hidden=!p5,Z.chars.hide(0,!!Y.pic||!!p5)}function h5(){let e=document.createElement(`div`);e.className=`person`;let t=(e,t)=>Object.assign(document.createElement(`button`),{textContent:e,onclick:t});e.append(Object.assign(document.createElement(`img`),{src:Y.pic||ir(Y.char),alt:``}),Object.assign(document.createElement(`b`),{textContent:Y.name}),t(`ছবি দাও`,()=>J(`file`).click())),Y.pic&&e.append(t(`সরাও`,()=>{Y.pic=null,p6(),m5(),h5(),t9()})),J(`people`).replaceChildren(e,...mt.filter(e=>e!==Y.char).map(e=>{let t=document.createElement(`div`);t.className=`person`;let n=Object.assign(document.createElement(`input`),{value:cb(e),maxLength:14,ariaLabel:`বটের নাম`});return n.onchange=()=>{Y.bots[e]=n.value.trim()||_r[e].name,n.value=Y.bots[e],p6()},t.append(Object.assign(document.createElement(`img`),{src:ir(e),alt:``}),n),t}))}J(`file`).onchange=async e=>{let t=e.target.files[0];if(e.target.value=``,t)try{let e=await createImageBitmap(t),n=Math.min(1,480/Math.min(e.width,e.height)),r=Object.assign(document.createElement(`canvas`),{width:e.width*n,height:e.height*n});r.getContext(`2d`).drawImage(e,0,0,r.width,r.height),Y.pic=r.toDataURL(`image/jpeg`,.85),p6(),m5(),h5(),t9()}catch{h6(`ছবিটি খোলা গেল না`)}};function g5(){document.querySelectorAll(`#themes button`).forEach(e=>{let t=e.dataset.theme===(Z?.theme||Y.theme);e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)})}function _5(){g5(),J(`s-vol`).value=Math.round((localStorage.getItem(`runo-vol`)??1)*100),J(`s-vol-v`).textContent=J(`s-vol`).value+`%`,J(`s-speed`).value=Y.speed,J(`s-sound`).checked=Y.sound,J(`s-cam`).checked=!!p5,J(`d-set`).classList.toggle(`net`,!!$),h5(),J(`d-set`).showModal()}J(`gear`).onclick=_5,J(`s-close`).onclick=J(`s-back`).onclick=()=>J(`d-set`).close(),document.querySelectorAll(`#themes button`).forEach(e=>{e.onclick=()=>{Y.theme=e.dataset.theme,p6(),Z.setTheme(Y.theme),g5(),e3?.()}}),J(`s-vol`).oninput=e=>{J(`s-vol-v`).textContent=e.target.value+`%`;try{localStorage.setItem(`runo-vol`,e.target.value/100)}catch{}m4(e.target.value/100),s7.setVolume(e.target.value/100),c7.paint()},J(`s-new`).onclick=()=>hx(Y.mode),J(`s-speed`).onchange=e=>{Y.speed=+e.target.value,$||Z.setSpeed(Y.speed),p6()},J(`s-sound`).onchange=e=>{Y.sound=e.target.checked,p4(!Y.sound),p6()},J(`s-cam`).onchange=async e=>{let t=J(`seats`).querySelector(`video`);if(!e.target.checked)return p5?.getTracks().forEach(e=>e.stop()),p5=null,m5();try{p5=await navigator.mediaDevices.getUserMedia({video:{width:640,height:640}}),t.srcObject=p5,m5()}catch{e.target.checked=!1,h6(`ওয়েবক্যাম চালু করা গেল না`)}},tr(()=>({name:Y.name===`তুমি`?``:Y.name,char:Y.char})),J(`cog`).setAttribute(`d`,Array.from({length:32},(e,t)=>{let n=(t+.5)/32*Math.PI*2,r=t%4<2?45:34;return`${t?`L`:`M`}${(50+Math.cos(n)*r).toFixed(1)} ${(50+Math.sin(n)*r).toFixed(1)}`}).join(``)+`Z`),await Promise.all([`700 80px Arimo`,`400 80px "Lilita One"`,`700 40px Rajdhani`,`300 80px "General Sans"`].map(e=>document.fonts.load(e)));{let e=J(`logo`).getContext(`2d`);e.translate(330,205),e.scale(1.72,1.72),ct(e)}p4(!Y.sound),Z=function(e){let t=new _m({canvas:e,antialias:!(matchMedia(`(pointer: coarse)`).matches&&devicePixelRatio>2),powerPreference:`high-performance`});si(Math.min(4,t.capabilities.getMaxAnisotropy()));let n=new i;n.background=new m(`#07060c`);let o=_g.clone(),s=e=>new ii(e),c=(e,t,r=0)=>{let i=new L(e,t);return i.renderOrder=r,n.add(i),i},u=`arena`,d=Math.min(2048,t.capabilities.maxTextureSize),f=Math.min(4,t.capabilities.getMaxAnisotropy());function p(e,t){let n=new he(null,e,t);return n.source.dataReady=!1,n.colorSpace=ee,n.flipY=!1,n.minFilter=ti,n.magFilter=gn,n.generateMipmaps=!0,n.anisotropy=f,n.needsUpdate=!0,n}async function h(e,n,r,i){let a=t.getContext();t.initTexture(e);let o=t.properties.get(e).__webglTexture,s=Math.max(16,Math.floor(3e5/r));v.total+=Math.ceil(i/s);for(let e=0;e<i;e+=s){if(a.isContextLost())return!1;t.state.bindTexture(a.TEXTURE_2D,o);let c=t.state.pixelStorei;c(a.UNPACK_FLIP_Y_WEBGL,!1),c(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c(a.UNPACK_ALIGNMENT,4),c(a.UNPACK_ROW_LENGTH,0),c(a.UNPACK_SKIP_PIXELS,0),c(a.UNPACK_SKIP_ROWS,0),a.texSubImage2D(a.TEXTURE_2D,0,0,e,r,Math.min(s,i-e),a.RGBA,a.UNSIGNED_BYTE,n,e*r*4),v.done++,await r1()}return t.state.bindTexture(a.TEXTURE_2D,o),a.generateMipmap(a.TEXTURE_2D),await r1(),!0}let g=Promise.resolve(),_=0,v={done:0,total:0};function y(e){let t=++_,n=d;return g=g.then(async()=>{if(t!==_)return;let[r,i]=await Promise.all([n1(`room`,e,lg,ug),n1(`table`,e,n,n)]),a=p(lg,ug),o=p(n,n);if(!await h(a,r,lg,ug)||!await h(o,i,n,n)||t!==_)a.dispose(),o.dispose();else for(let[e,t]of[[b,a],[x,o]]){let n=e.material.map;e.material.map=t,e.material.color.set(`#fff`),e.material.needsUpdate=!0,n?.dispose()}}).catch(e=>console.warn(`backdrop`,e))}let b=c(new pn(2880/dg*60,1620/dg*60),s({color:`#0c0b14`,depthWrite:!1}),-20);b.position.copy(t_(K.cx,K.cy,60)),b.quaternion.copy(i_);{let e=new A(15,160),t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++)n.setXY(e,(t.getX(e)+12)/24,1-(9.86-t.getY(e)+9)/24);var x=c(e,s({color:`#141322`,depthWrite:!1}),-10);x.rotation.x=-sg/2,x.position.set(0,-.012,9.86)}let S=y(`arena`);e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>{for(let e of[b,x])e.material.map=null,e.material.color.set(e===b?`#0c0b14`:`#141322`),e.material.needsUpdate=!0;S=y(u)});let C={head:{value:1.2},dir:{value:1},t:{value:0},gc:{value:new I(1,.7,.1)},cc:{value:new I(1,.95,.7)}};{let e=c(new l(4.2,5.2,200,1),new ln({uniforms:C,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float head,dir,t; uniform vec3 gc,cc;
        void main(){
          float a=atan(-p.y,p.x), d=mod((head-a)*dir+.25,6.28318)-.25;
          float tail=d<0.?smoothstep(-.25,0.,d):pow(max(0.,1.-d/1.25),1.7);
          float r=abs(length(p)-4.7), w=mix(.012,.04,tail), core=smoothstep(w,0.,r), glow=exp(-r*r*70.)*.6;
          tail*=.88+.12*sin(t*5.+a*9.);
          gl_FragColor=vec4((gc*glow+cc*core)*tail,1.);
        }`}),-6);e.rotation.x=-sg/2,e.position.set(.9,.02,-.95)}let w=new ur,T=new ur;n.add(w,T),w.visible=T.visible=!1;{let e=m_(.026),t=m_(0),n=t.attributes.position,r=[],i=new m(`#f58657`),a=new m(`#f9c157`);for(let e=0;e<n.count;e++){let t=Math.atan2(-n.getY(e),n.getX(e))*180/sg,o=i.clone().lerp(a,er.smoothstep(t,-45,5));r.push(o.r,o.g,o.b)}t.setAttribute(`color`,new re(r,3));let o=s({color:`#15120f`,side:2}),c=s({vertexColors:!0,side:2});for(let n of[0,sg])for(let[r,i,a,s]of[[w,e,o,.4],[w,t,c,.41],[T,e,o,.004]]){let e=new ur,t=new L(i,a);t.rotation.x=-sg/2,t.position.y=s,e.rotation.y=n,e.add(t),r.add(e)}}let D=h_(1,1.55,.075),O=new j(D,8);{let e=O.attributes.position,t=O.attributes.uv;for(let n=0;n<e.count;n++)t.setXY(n,e.getX(n)+.5,.5-e.getY(n)/1.55)}let k=O.clone().rotateY(sg);O.translate(0,0,.002),k.translate(0,0,-.002);let M=new pn(256/190,360/190),N=s({map:g_(186,290,9,`rgba(30,0,4,.75)`),transparent:!0,depthWrite:!1}),te=s({map:g_(194,298,9,null,[`#ffe51a`,`#fffb9a`]),transparent:!0,depthWrite:!1}),ne=`normal`,P=ni(`x`,`back`,ne),ie=mg(-3.23,0,-3.36),ae=ie.clone(),oe=o_.clone().multiply(s_(.93)),F=new ur;F.position.copy(ie),F.quaternion.copy(oe),F.scale.set(.97,.97,1),n.add(F),F.visible=!1;let se=new L(new tt(D,{depth:1,bevelEnabled:!1,curveSegments:8}),new ln({uniforms:{layers:{value:34}},vertexShader:`varying vec3 n; varying float z; void main(){ n=mat3(modelMatrix)*normal; z=position.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 n; varying float z; uniform float layers; void main(){ vec3 k=normalize(n); float s=.80+.1*k.x+.05*k.z-.05*step(.6,fract(z*layers)); gl_FragColor=vec4(s,s*.985,s*.97,1.); }`})),ce=new L(O,P),le=new L(M,N);le.scale.set(1.12,1.1,1),le.position.set(-.05,-.06,.004),F.add(se,ce,le);let ue=new Map,de=new Set,fe=.012,pe=1,me=0,ge=1;function _e(e){let t=new ur,r=new L(O,ni(e.c,e.v,ne)),i=new L(k,P),a=new L(M,N),o=new L(M,te);a.position.z=-.004,o.position.z=-.012,o.scale.set(1.1,1.06,1),a.visible=o.visible=!1,t.add(r,i,a,o),n.add(t);let s={g:t,f:r,b:i,s:a,h:o,c:e.c,v:e.v,where:`deck`,a:null};return ue.set(e.id,s),s}let nt=()=>({p:ie.clone().add(mg(0,.36,0)),q:oe.clone().multiply(a_),s:.97}),rt=e=>{if(e.a){let t=e.a;e.a=null,de.delete(t),t.done()}};function it(e,t,{dur:n=.42,delay:r=0,arc:i=0}={}){return rt(e),new Promise(a=>{e.a={o:e,p0:e.g.position.clone(),q0:e.g.quaternion.clone(),s0:e.g.scale.x,t,start:me+r,dur:n,arc:i,done:a},de.add(e.a)})}let at=e=>{let t=ue.get(e);rt(t),n.remove(t.g),ue.delete(e)},ot=e=>K.tall&&e>9?e>18?3:2:1,st=e=>Math.ceil(e/ot(e)),ct=e=>{let t=p_();return Math.min(t.step,t.max/Math.max(1,st(e)-1))};function lt(e,t,n){let r=p_(),i=st(t),a=Math.floor(e/i),o=Math.min(i,t-a*i),s=e%i-(o-1)/2,c=e===n,l=n>=0&&!c&&Math.floor(n/i)===a?Math.sign(e-n)*r.w*.21:0,u=9-e*.012-a*.35,d=-cg(s*Math.min(1.75,12/i)),f=r.y-(ot(t)-1-a)*r.w*.52-(c?r.w*.29:0)+Math.abs(s)**1.6*.35*Math.min(1,7/i);return{p:t_(K.W/2+s*ct(t)+l,f,u),q:i_.clone().multiply(s_(c?d+.02:d)),s:r.w/dg*u}}function ut(e,t,n){let r=u_[e].fan,i=(n-1-t-(n-1)/2)*Math.min(1,8/Math.max(1,n-1)),a=r.d+(i+3)*r.dd+(n-1-t)*.004;return{p:t_(r.x+r.dx*i,r.y+r.dy*i,a),q:r.q.clone().multiply(s_(-i*r.fan)),s:r.w/dg*r.d}}function dt(e,t,n){let r=ai(n*97+5),i=u_[e],a=i?n_(i.x,i.y-i.h*.35):mg(0,0,3),o=1.15/(Math.hypot(a.x,a.z-.3)||1);return{p:mg(a.x*o*pe+(r()-.5)*.12,fe+t*.01,.3+(a.z-.3)*o*pe+(r()-.5)*.12),q:o_.clone().multiply(s_((r()-.5)*.5)),s:1.05}}function ft(e){let t=u_[e],n=t?n_(t.x,Math.min(t.y,K.H-40)-t.h*.2):mg(0,0,5);return{p:mg(n.x*.8,.3,n.z*.8),q:o_.clone(),s:.35}}let pt=s1({scene:n,camera:o}),mt=z({scene:n,at:t_,camQ:i_,F:dg,aniso:Math.min(4,t.capabilities.getMaxAnisotropy())}),R=ai(8),ht=new r,gt=new Float32Array(126),_t=Array.from({length:42},()=>[R()*16-8,R()*4,R()*9-5,.1+R()*.3]);ht.setAttribute(`position`,new dn(gt,3));let en=new a(ht,new un({color:`#ffd24a`,size:.038,transparent:!0,opacity:.55,depthWrite:!1,blending:2}));en.frustumCulled=!1,n.add(en);let tn=Math.min(1.5,devicePixelRatio||1),nn=4;function rn(){e_(),t.setPixelRatio(tn),t.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,o.fov=2*er.radToDeg(Math.atan(K.H/2/dg)),o.updateProjectionMatrix(),b.scale.setScalar(K.tall?1.55:Math.max(1,K.W/2500)),an(nn)}function an(e){nn=e,f_(e),ie.copy(K.tall?n_(K.cx-Math.min(K.W/2-120,430),Math.min(K.cy+185,K.H-860-d_)):e>4?n_(K.cx-372,K.cy+170):ae),F.position.copy(ie)}addEventListener(`resize`,rn),rn();let on={now:{x:960,y:540,z:1,ox:0,oy:0},goal:{home:!0,z:1,ox:0,oy:0},rate:0},V=null,H=1.2,sn=1,cn=0,fn=0,mn=1,hn=0,_n=new et,tr=new et,nr=new E;nr.connect(document);let U=matchMedia(`(prefers-reduced-motion:reduce)`).matches;t.debug.checkShaderErrors=!1;let rr=()=>{if(document.hidden)return;nr.update();let e=nr.getDelta(),r=Math.min(.05,e),i=nr.getElapsed();if(me+=r*ge,V)return V.update(r,i),t.render(V.scene,V.camera);if(de.size)for(let e of[...de]){if(me<e.start)continue;let t=Math.min(1,(me-e.start)/e.dur),n=t<.5?4*t**3:1-(-2*t+2)**3/2,{g:r}=e.o;r.position.lerpVectors(e.p0,e.t.p,n),r.position.y+=Math.sin(sg*n)*e.arc,r.quaternion.slerpQuaternions(e.q0,e.t.q,n),r.scale.setScalar(e.s0+(e.t.s-e.s0)*n),t===1&&rt(e.o)}let a=1-Math.exp(-r*7);cn+=(fn-cn)*a,mn+=(sn-mn)*a;for(let e of[w,T])e.rotation.y=cn,e.scale.set((Math.abs(mn)<.02?.02:mn)*.98,1,.96),e.position.z=-.05;let s=er.euclideanModulo(H-C.head.value+sg,sg*2)-sg;C.head.value+=s*a*.7,C.dir.value=sn,C.t.value=i,se.scale.z=ce.position.z=.35,se.material.uniforms.layers.value=34;for(let e=0;e<42;e++){let t=_t[e];gt[e*3]=t[0]+Math.sin(i*t[3]*2+e)*.4,gt[e*3+1]=(t[1]+i*t[3])%4,gt[e*3+2]=t[2]}ht.attributes.position.needsUpdate=!0,U||_n.lerp(tr,1-Math.exp(-r*4)),hn=U?0:hn*Math.exp(-r*7),o.position.set(_n.x*.28+(Math.random()-.5)*hn,gg.y-_n.y*.16+(Math.random()-.5)*hn,gg.z),o.lookAt(0,0,0),mt.update(r,i),pt.update(r*ge,i);{let e=on.rate?1-Math.exp(-r*on.rate):1,t=on.now,n=on.goal;n.home&&(n.x=K.W/2,n.y=K.H/2);for(let r of[`x`,`y`,`z`,`ox`,`oy`])t[r]+=(n[r]-t[r])*e;let i=innerWidth,a=innerHeight;o.setViewOffset(i,a,i/2+(t.x-K.cx)*K.k-(i/2+t.ox)/t.z,a/2+(t.y-K.cy)*K.k-(a/2+t.oy)/t.z,i/t.z,a/t.z)}t.render(n,o)};return{sync:function(e,{sel:t=-1,stagger:n=.07}={}){let r=[],i=new Set,a=0,o=(e,t,o,s)=>{i.add(e.id);let c=ue.get(e.id);if(!c){c=_e(e);let t=nt();c.g.position.copy(t.p),c.g.quaternion.copy(t.q),c.g.scale.setScalar(t.s)}let l=c.where,u=l!==t;c.where=t,c.s.visible=t!==`h0`,t!==`h0`&&(c.h.visible=!1),c.key!==e.c+e.v&&(c.f.material=ni(e.c,e.v,ne),c.key=e.c+e.v),c.b.material=P,r.push(it(c,o,u?{dur:.46,delay:s?a++*n:0,arc:l===`deck`?1.3:.8}:{dur:.2}))};(e.trick||[]).forEach((e,t)=>o(e.card,`trick`,dt(e.s,t,e.card.id)));for(let n=0;n<13;n++)e.hands.forEach((e,r)=>{e[n]&&u_[r]&&o(e[n],`h`+r,r?ut(r,n,e.length):lt(n,e.length,t),!0)});for(let[t,n]of[...ue]){if(i.has(t)||n.where===`gone`)continue;n.where=`gone`,n.h.visible=!1;let o=it(n,e.sweep==null?nt():ft(e.sweep),{dur:.55,arc:.5,delay:a++*.03});r.push(o),o.then(()=>{ue.get(t)===n&&n.where===`gone`&&at(t)})}return Promise.all(r)},select:function(e,t,n){e.forEach((r,i)=>{let a=ue.get(r.id);if(!a||a.where!==`h0`)return;a.h.visible=i===t&&n;let o=lt(i,e.length,t);a.a&&a.a.arc?a.a.t=o:it(a,o,{dur:.13})})},pick:function(e,t,n,r){if(!n)return-1;let i=p_(),a=st(n),o=ct(n),s=ot(n);for(let c=s-1;c>=0;c--){let l=Math.min(a,n-c*a),u=K.W/2-(l-1)/2*o-i.w/2,d=i.y-(s-1-c)*i.w*.52-i.w*.775;if(t<d-i.w*.33||e<u-25||e>u+(l-1)*o+i.w+25)continue;let f=c*a+Math.max(0,Math.min(l-1,Math.floor((e-u)/o)));if(!(t<d-6&&f!==r))return f}return-1},chars:mt,board:pt,setTrick(e,t=1){fe=e,pe=t},get slots(){return u_},view(e,t,n,r,i,a){on.goal={x:e,y:t,z:n,ox:r,oy:i},on.rate=a,a||Object.assign(on.now,on.goal)},home(e){on.goal={home:!0,x:K.W/2,y:K.H/2,z:1,ox:0,oy:0},on.rate=e,e||Object.assign(on.now,on.goal)},setTheme(e){if(!ng[e]||e===u)return;u=e;let t=ng[e];S=y(e),n.background.set(t.bg),en.material.color.set(t.ember),C.gc.value.set(...t.glow),C.cc.value.set(...t.core)},get theme(){return u},arrange:an,onResize:rn,rows:ot,get raised(){return d_},raise(e){let t=K.tall?Math.min((ot(e)-1)*p_().w*.52,Math.max(0,K.H-1900)):0;return t!==d_&&(d_=t,an(nn),!0)},deckAt:()=>r_(ie),async world(e){V=e},compile:e=>t.compileAsync(e.scene,e.camera),setDeckStyle(e){let t=e===`quick`?`quick`:`normal`;if(t!==ne){ne=t,P=ni(`x`,`back`,ne),ce.material=P;for(let e of ue.values())e.b.material=P}},card(e,t,n=ne){let r=new ur;return r.add(new L(O,ni(e,t,n)),new L(k,ni(`x`,`back`,n))),r},async prewarm(e=()=>{}){let r=t.getContext(),i=r.getExtension(`KHR_parallel_shader_compile`);await r1(),t.compile(n,o);let a=t.info.programs.map(e=>e.program),s=e=>!i||r.getProgramParameter(e,i.COMPLETION_STATUS_KHR),c=performance.now();for(let t=0;t<a.length&&performance.now()-c<2e4;)await r1(),t=a.filter(s).length,e(a.length?t/a.length*.4:.4);for(let e of[...B]){let n=await e;n&&(t.initTexture(n),await r1())}let l=new Set;n.traverse(e=>{for(let t of[e.material].flat())t?.map&&l.add(t.map),t?.uniforms?.map?.value?.image&&l.add(t.uniforms.map.value)});for(let e of l)t.initTexture(e),await r1();t.setAnimationLoop(rr);let u=[[`x`,`back`]];for(let e of`rgyb`)for(let t of`123456`)u.push([e,t]);let d=u.length;for(;u.length;){let n=performance.now()+5;do{let[e,n]=u.shift();t.initTexture(ni(e,n,ne).map)}while(u.length&&performance.now()<n);e(.4+(1-u.length/d)*.35),await r1()}let f=!1;for(S.finally(()=>{f=!0});!f;)e(.75+.24*(v.total?v.done/v.total:0)),await r1();e(1)},clear(){for(let e of[...ue.keys()])at(e)},turn(e,t){H=u_[e]?.angle??H,sn=t,mt.turn(e)},spin(){fn-=sg*sn},shake(e){hn=e},look(e,t){tr.set(e,t)},setSpeed(e){ge=e},info:()=>({calls:t.info.render.calls,textures:t.info.memory.textures,cards:ue.size,anims:de.size,ratio:tn})}}(_x),c.trick&&Z.setTrick(...c.trick),Z.setSpeed(Y.speed),Z.setTheme(Y.theme),Z.setDeckStyle(Y.rules),mn(()=>import(`./firebase-Dk1Q7jf3.js`).then(e=>e.fbWatch(e=>{e&&(Y.name=e.name,Y.char=e.char,p6(),dt(e))})),[]).catch(()=>{});var e7=null,t7,n7=new Promise(e=>{t7=e});function r7(){g6++,eb=!0,$=null;for(let e of[`score`,`roll`,`acts`,`tray`,`info`])J(e).hidden=!0;l8?.(),_6=null,Z.setSpeed(Y.speed),J(`toast`).classList.remove(`on`),document.querySelectorAll(`dialog[open]`).forEach(e=>e.close())}var i7=function({S:e,mode:t,rules:n=`classic`,names:r,preview:i,onPlay:a,onArrive:o,onMenu:s,onLogin:l,onRules:u,sound:d,news:f=()=>``}){let p=d1(`intro`),m=d1(`portal-canvas`),h=m.getContext(`2d`),g=d1(`portal`),_=d1(`cursor`),v=n0[t]?+t:+Object.keys(n0).pop(),y=r0[n]?n:`classic`,b=!0,x=!0,S=!1,C=0,w=0,T=0,E=0,D=0,O=1,k=0,A=0,j=0,M=0,ee=0,N=0,te={},ne=(e,t=y)=>te[t+e]??=l0(r0[t][e].light),re=matchMedia(`(pointer: coarse)`).matches,P=ne(v),ie=P,ae=1,oe={classic:[[`r`,`6`],[`g`,`5`],[`y`,`6`],[`b`,`4`],[`r`,`1`],[`g`,`6`],[`y`,`3`],[`b`,`6`],[`r`,`2`],[`g`,`6`]],quick:[[`b`,`6`],[`r`,`1`],[`y`,`6`],[`g`,`1`],[`b`,`5`],[`r`,`6`],[`y`,`1`],[`g`,`4`],[`b`,`1`],[`r`,`6`]]},F={},se={},ce=e=>F[e]??=oe[e].map(()=>null),le=()=>{let e=F[y],t=e.indexOf(null);t>=0&&(e[t]=o0(...oe[y][t],y))},ue=ce(y),de=ai(31),fe=(e,t)=>{let n=de()*f1*2,r=.34+de()*.75;return Object.assign(e,{x:Math.cos(n)*r*1.5,y:Math.sin(n)*r,z:t,rot:de()*7,vr:(de()-.5)*.5,flip:de()*7,vf:.25+de()*.7,face:Math.floor(de()*10)})},pe=Array.from({length:re?12:16},(e,t,n=re?12:16)=>fe({},.15+t/n*1.7)),me=null;function he(){me=g.getBoundingClientRect()}function ge(){let e=Math.min(devicePixelRatio||1,1.25);C=innerWidth,w=innerHeight,m.width=C*e,m.height=w*e,h.setTransform(e,0,0,e,0,0),he()}addEventListener(`resize`,ge),ge();let I=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function _e(e,t){if(!S)return 1;let n=e/C,r=t/w;return 1-(C<=640?Math.max(I(.5,.62,r),1-I(.12,.24,r)):Math.max((1-I(.26,.42,n))*I(.24,.4,r),I(.56,.68,n)*I(.58,.74,r),I(.8,.88,n)*I(.3,.38,r)*(1-I(.62,.7,r)),1-I(.08,.2,r),(1-I(.12,.2,Math.abs(n-.5)))*(1-I(.24,.34,r))))*(1-Math.min(1,O*1.4))}function et(e,t,n){let r=Math.min(C*.62,w)*.5;for(let e of pe){if(e.z<.55!==t)continue;let i=1/e.z,a=C/2+(e.x*r-A*1.5*i)*i,o=w/2+(e.y*r+k*1.5*i)*i,s=r*.3*i,c=Math.cos(e.flip),l=e.z<.42||e.z>1.45,u=_e(a,o);if(u<.02)continue;h.save(),h.globalAlpha=u*n*Math.min(1,(1.9-e.z)*1.6)*Math.min(1,Math.max(0,(e.z-.1)*6))*(l&&!t?.5:.92),h.translate(a,o),h.rotate(e.rot),h.scale(Math.abs(c)<.04?.04:Math.abs(c),1);let d=c>0&&ue[e.face]||se[y];d&&(l?h.drawImage(d.soft,-s*.42,-s*.597,s*.84,s*1.194):h.drawImage(d.cut,-s*.323,-s*.5,s*.645,s)),h.restore()}}let tt=0,nt=()=>{he(),tt||=(rt.t=void 0,requestAnimationFrame(rt))};function rt(e){if(!b){tt=0;return}if(tt=requestAnimationFrame(rt),document.hidden)return;se[y]?le():se[y]=o0(`x`,`back`,y);let t=Math.min(40,e-(rt.t??e));rt.t=e;let n=Math.min(1,t*.009);k+=(j-k)*n,A+=(M-A)*n,ae=Math.min(1,ae+t/800);for(let e of pe)e.z-=t/1e3*(h1?0:.012+O*.95),e.rot+=e.vr*t/1e3*(1+O*3),e.flip+=e.vf*t/1e3*(1+O*3),e.z<.1&&fe(e,1.85);h.globalCompositeOperation=`source-over`,h.globalAlpha=1,h.fillStyle=`#000`,h.fillRect(0,0,C,w);let r=Math.max(C/1200,w/675)*(1.06+E*.5),i=(e,t)=>{h.globalAlpha=t,h.drawImage(e,(C-1200*r)/2+A*.6,(w-675*r)/2-k*.6,1200*r,675*r)};i(P,D),(ae<1||P!==ie)&&i(ie,D*ae),ae===1&&(P=ie),h.globalAlpha=1,et(t,!1,1);let a=h.createLinearGradient(0,w*.52,0,w);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,.88)`),h.fillStyle=a,h.fillRect(0,w*.52,C,w*.48);let o=me||=g.getBoundingClientRect(),s=E,c=o.left+o.width/2,l=o.top+o.height/2,u=o.width*T,d=o.height*T,f=u+(C-u)*s,p=d+(w-d)*s,m=T,ee=c+(C/2-c)*s,te=l+(w/2-l)*s;if(f>1&&p>1){if(u0(h,ee,te,f,p,o.width*.25*(1-s)*Math.max(m,s),k*(1-s),A*(1-s)),s<1){h.save(),h.lineJoin=`round`,h.strokeStyle=r0[y][v].light[0];for(let e=1;e<=4;e++)h.globalAlpha=.16*(1-s)/e,h.lineWidth=e*e*5.2*Math.min(1,o.width/300),h.stroke();h.restore()}if(h.globalCompositeOperation=`destination-out`,h.fillStyle=`#000`,h.fill(),h.globalCompositeOperation=`source-over`,s<1){let e=h.createLinearGradient(ee-f/2,te-p/2,ee+f/2,te+p/2);e.addColorStop(0,`rgba(255,255,255,${.6*(1-s)})`),e.addColorStop(.45,`rgba(255,255,255,${.08*(1-s)})`),e.addColorStop(1,`rgba(255,255,255,${.4*(1-s)})`),h.strokeStyle=e,h.lineWidth=1.5,h.stroke()}}et(t,!0,1-s*.3),S&&!x&&e-N>4200&&n0[v].seats.length>1&&ot(e),it(),z.on&&(en.x+=(z.x-en.x)*.2,en.y+=(z.y-en.y)*.2,_.children[1].style.translate=`${z.x}px ${z.y}px`,_.children[0].style.translate=`${en.x}px ${en.y}px`,_.children[2].style.translate=`${en.x}px ${en.y}px`)}function it(t){if(L)return e.home(5);let n=me||=g.getBoundingClientRect(),r=e.slots[n0[v].seats[ee]]||e.slots[0],i=r.h*1.13;e.view(r.x,r.y-r.h*.49,n.width*1.12/(i*K.k),n.left+n.width/2-C/2,n.top+n.height/2-w/2,t?0:5)}let L=!1;function at(){let e=n0[v].seats[ee];d1(`next-number`).textContent=`[0${e}]`,d1(`next-name`).textContent=r()[e],S&&_1(p,`caption`)}function ot(t){ee=(ee+1)%n0[v].seats.length,N=t,at(),setTimeout(()=>e.chars.act(n0[v].seats[ee],Math.random()<.5?`toss`:`joy`,.8),900)}function st(e){let t=n0[v],n=r0[y][v],a=i0[y];p.dataset.mode=v,p.dataset.rules=y,d1(`title`).textContent=n.title,d1(`chip`).textContent=f()||n.chip,ee=0,N=performance.now(),at(),document.querySelectorAll(`.wordmark b`).forEach(e=>{e.textContent=a.word}),g.setAttribute(`aria-label`,`${t.label}, ${a.name} নিয়মে খেলা শুরু`);let o=[[`প্রতিপক্ষ`,t.seats.map(e=>r()[e]).join(`, `)],[c.piece||`গুটি`,a.cards],n.extra,a.last];d1(`mode-facts`).replaceChildren(...o.map(([e,t])=>{let n=document.createElement(`div`);return n.className=`fact`,n.append(Object.assign(document.createElement(`dt`),{textContent:e}),Object.assign(document.createElement(`dd`),{textContent:t})),n})),d1(`modes`).replaceChildren(...Object.keys(n0).map(Number).map(e=>{let t=document.createElement(`button`);return t.className=`mode`+(e===v?` active`:``),t.type=`button`,t.setAttribute(`aria-pressed`,e===v),t.append(n0[e].label,Object.assign(document.createElement(`small`),{textContent:n0[e].sub})),t.onclick=()=>dt(e),t})),document.querySelectorAll(`#rules-switch button`).forEach(e=>{let t=e.dataset.rules===y;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)}),e&&_1(d1(`modes`),`is-switching`),i(v)}let ct=()=>(_1(p,`mask-revealing`),T=0,h1||d.portalOpen?.(),g1(e=>{T=e},1050)),lt=()=>{_1(p,`content-revealing`),h1||d.uiReveal?.()};async function ut(e,t,n){if(x||e===v&&t===y)return;if(x=!0,j=M=0,p.dataset.dir=n,d.special(),p.classList.remove(`content-revealing`,`mask-revealing`,`caption`),p.classList.add(`is-leaving-mode`),t===y?p.classList.remove(`rules-flip`):(_1(p,`rules-flip`),_1(d1(`rules-switch`),`flip`)),await g1(e=>{T=1-e,O=e*(t===y?.5:.9)},480),t!==y){y=t,ue=ce(t);for(let e of pe)e.face=Math.floor(de()*10);u?.(t)}v=e,P=ie,ie=ne(e),ae=0,st(!0),it(!0),p.classList.remove(`is-leaving-mode`);let r=ct();g1(e=>{O=.5*(1-e)},900),await m1(100),lt(),await r,x=!1}let dt=e=>ut(e,y,e>v?`up`:`down`),ft=e=>ut(v,e,e===a0[1]?`up`:`down`);document.querySelectorAll(`#rules-switch button`).forEach(e=>{e.onclick=()=>ft(e.dataset.rules)});let pt=d1(`rules-switch`),mt=matchMedia(`(max-width: 640px)`),R=()=>{mt.matches?p.querySelector(`.content > div`).prepend(pt):p.querySelector(`.content`).before(pt),requestAnimationFrame(()=>{let[e,t]=pt.querySelectorAll(`button`),n=pt.querySelector(`.rs-track`);n.style.setProperty(`--w0`,e.offsetWidth+`px`),n.style.setProperty(`--w1`,t.offsetWidth+`px`),n.style.setProperty(`--x1`,t.offsetLeft-e.offsetLeft+`px`)})};mt.addEventListener(`change`,R),R();async function ht(e=1e3){x=!0,j=M=0,d.whoosh(),p.classList.remove(`content-revealing`,`mask-revealing`,`caption`),p.classList.add(`is-transitioning`),_.classList.remove(`is-enter`,`is-visible`),await g1(e=>{E=e,O=Math.sin(e*f1)*1.5},e),b=!1,p.hidden=!0,document.body.classList.remove(`menu-on`)}async function gt(e=900){p.hidden=!1,document.body.classList.add(`menu-on`),p.classList.add(`is-transitioning`),E=1,T=1,b=!0,x=!0,nt(),d.whoosh(),await g1(e=>{E=1-e,O=Math.sin(e*f1)},e),O=0,E=0,p.classList.remove(`is-transitioning`),_1(p,`mask-revealing`),lt(),x=!1,N=performance.now()}async function _t(t){return x||!b?!1:(x=!0,t&&n0[t]&&t!==v&&(v=t,st()),L=!0,a(v),await ht(),_1(d1(`flash`),`go`),(d.gameOpen||d.boom)(),e.home(0),o(v),!0)}let z={x:-200,y:-200,on:!1},en={x:-200,y:-200};return addEventListener(`pointermove`,e=>{if(b&&S&&e.pointerType!==`touch`){if(!z.on){en.x=e.clientX,en.y=e.clientY;for(let t of _.children)t.style.translate=`${e.clientX}px ${e.clientY}px`}Object.assign(z,{x:e.clientX,y:e.clientY,on:!0}),_.classList.add(`is-visible`),!x&&!h1&&(M=(e.clientX/innerWidth-.5)*37.4,j=(e.clientY/innerHeight-.5)*-33)}}),document.documentElement.addEventListener(`mouseleave`,()=>{_.classList.remove(`is-visible`),j=M=0}),g.addEventListener(`pointerenter`,e=>e.pointerType!==`touch`&&_.classList.add(`is-enter`)),g.addEventListener(`pointerleave`,()=>_.classList.remove(`is-enter`)),g.onclick=d1(`play`).onclick=()=>_t(),addEventListener(`keydown`,e=>{e.key===`Enter`&&b&&S&&!document.querySelector(`dialog[open]`)&&!e.target.closest?.(`button,a`)&&_t()}),{preload:async function(e){if(st(),it(!0),nt(),requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add(`live`))),d.unlock?.(),performance.getEntriesByType?.(`navigation`)[0]?.type===`back_forward`){e(()=>{}),d1(`preloader-count`)?.remove();let t=d1(`floating-logo`);t.style.transition=`none`,t.classList.add(`is-docked`),requestAnimationFrame(()=>{t.style.transition=``}),D=1,O=0,T=1,S=!0,x=!1,document.body.classList.add(`preload-complete`,`intro-ready`),p.classList.add(`mask-revealing`,`content-revealing`),N=performance.now();return}let t=0,n=.01,r=performance.now(),i=0,a=0;e(e=>{t=e});let o=performance.now(),s=h1?1:1550,c=d1(`preloader-value`);c.textContent=`1`,await new Promise(e=>{let l=u=>{let f=Math.max(0,Math.min(34,u-r));r=u;let p=Math.min(1,Math.max(0,(u-o)/s)),m=1-(1-p)**2.4,h=Math.min(m,.12+t*.88,1),g=f/s*1.45;n=Math.min(1,n+Math.min(g,(h-n)*(1-Math.exp(-f*.014))+(p>=1&&t>=1?g:0)));let _=Math.max(1,Math.min(100,Math.round(n*100)));_!==a&&(c.textContent=_,!h1&&_<100&&u-i>=55&&(i=u,d.loadTick?.(_/100)),a=_),D=n*n*.9,O=.35+n*.9,n<.999?requestAnimationFrame(l):(c.textContent=`100`,e())};requestAnimationFrame(l)}),h1||d.loadDone?.(),g1(e=>{O=1.25*(1-e),D=.9+e*.1},1300),d1(`preloader-count`).classList.add(`is-leaving`),d1(`floating-logo`).classList.add(`is-docked`),document.body.classList.add(`preload-complete`),setTimeout(()=>d1(`preloader-count`)?.remove(),500),S=!0,await m1(h1?0:60),await ct(),document.body.classList.add(`intro-ready`),N=performance.now(),x=!1,await m1(h1?0:120),lt()},back:async function(){b||(s(),st(),L=!1,it(!0),await gt())},play:_t,visit:async function(t,n=l,r){!x&&b&&(x=!0,p.classList.add(`is-transitioning`),await g1(e=>{T=1-e,O=e},300),t&&(e.world(t),document.body.classList.add(`login-on`)),r?.(),await ht(1e3),n())},home:async function(t){document.body.classList.remove(`login-on`),await gt(850),await g1(e=>{T=1-e},260),t?.(),e.world(null),st(),it(!0),await ct()},setRules:ft,get rules(){return y},get size(){return v},get busy(){return x},get open(){return b},refresh:()=>b&&st(),chip:()=>{d1(`chip`).textContent=f()||r0[y][v].chip}}}({S:Z,mode:Y.mode,rules:Y.rules,news:()=>H.cfg.news,onRules:e=>{Y.rules=e,p6(),Z.setDeckStyle(e),f6()},sound:o4,preview:function(e){Z.setDeckStyle(Y.rules),X=mx(e),Z.clear(),Z.board.clear(),Z.look(0,0),hb(lb(+e),0),Z.turn(-1,1);for(let e of[`score`,`roll`,`acts`,`tray`,`info`])J(e).hidden=!0;Z.board.sync(X,0,{instant:!0,preview:!0}),p8({stagger:.006,preview:!0})},onMenu:r7,names:()=>lb(4).map(e=>e.name),onPlay:e=>{e7||(Y.mode=e,p6())},onLogin:()=>a7.enter(),onArrive:e=>{if(history.pushState({in:1},``),Z.shake(.45),e7){let e=e7;e7=null,Z.setSpeed(1),e()}else hx(e)}}),a7=function({S:e,sound:t,note:n,local:r,onChange:i,onClose:a}){let o=g0(`login`),s=g0(`lg-form`),c=g0(`lg-title`),l=g0(`lg-user`),u=g0(`lg-pass`),d=g0(`lg-name`),f=g0(`lg-go`),p=g0(`lg-err`),m,h=`login`,g=r().char,_=!1,v=!1,y={login:[`আবার স্বাগতম`,`লগ ইন করে খেলতে নামো`,`লগ ইন`],signup:[`নতুন খেলোয়াড়`,`একটা চরিত্র বেছে নাও, নাম দাও`,`অ্যাকাউন্ট খুলি`],profile:[`তোমার প্রোফাইল`,`এই নামেই সবাই তোমাকে দেখবে`,`সেভ করি`]};function b(e){h=e,o.dataset.mode=e,p.textContent=``,dv(c,y[e][0]),g0(`lg-sub`).textContent=e===`profile`&&H.me?.user?`@${H.me.user}`:y[e][1],f.querySelector(`span`).textContent=y[e][2],u.autocomplete=e===`signup`?`new-password`:`current-password`,u.value=``,s.classList.remove(`swap`),s.offsetWidth,s.classList.add(`swap`),e!==`login`&&(d.value=e===`profile`?H.me?.name||r().name:``,x(e===`profile`&&H.me?H.me.char:g,!0)),pv(l,[`runo_king`,`rafi_007`,`plus_ten`]),pv(d,[`রাফি`,`মিতু`,`কার্ড মাস্টার`]),g0(`lg-out`).hidden=!H.me?.user}function x(e,n){g=e,m?.show(e),n||(t.special(),m.rush(.6)),o.style.setProperty(`--a`,_r[e].theme[0]),o.style.setProperty(`--b`,_r[e].theme[1]),[...g0(`lg-chars`).children].forEach(t=>t.setAttribute(`aria-checked`,t.dataset.c===e))}g0(`lg-chars`).append(...mt.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.dataset.c=e,t.setAttribute(`role`,`radio`),t.setAttribute(`aria-label`,_r[e].name),t.style.backgroundImage=`url(${ir(e)})`,t.onclick=()=>x(e),t}));let S=()=>{let e=m?.cat;if(!e)return;let t=document.activeElement===u;e.shut=+!!t,e.peek=t&&u.type===`text`};for(let e of[l,u,d])e.onfocus=e.onblur=()=>setTimeout(S),e.oninput=()=>{p.textContent=``,s.classList.remove(`bad`),t.tick(),m.toss(),m.cat.act(`toss`);let n=e.closest(`label`);n.classList.remove(`key`),n.offsetWidth,n.classList.add(`key`),e===u&&C()};let C=()=>{let e=Math.min(12,[...u.value].length),t=g0(`lg-dots`);for(;t.children.length<e;){let e=document.createElement(`i`);e.style.setProperty(`--c`,[`#d3202f`,`#1683c8`,`#f2c512`,`#23a04a`][t.children.length%4]),t.append(e)}for(;t.children.length>e;)t.lastChild.remove()};g0(`lg-eye`).onclick=()=>{u.type=u.type===`text`?`password`:`text`,g0(`lg-eye`).setAttribute(`aria-pressed`,u.type===`text`),u.focus(),S()};let w=g0(`lg-check`);async function T(e){if(_)return;_=!0,o.classList.add(`checking`),w.className=`deal-in`,g0(`lg-state`).textContent=`যাচাই হচ্ছে`,m.rush(1.6),m.cat.shut=0,document.activeElement!==document.body&&document.activeElement.blur();for(let e=0;e<4;e++)setTimeout(t.card,e*110);let n=new Promise(e=>setTimeout(()=>e({ok:!1,text:`সার্ভার সাড়া দিচ্ছে না। একটু পরে আবার চেষ্টা করো`}),12e3)),[r]=await Promise.all([Promise.race([e(),n]),ev(tv?120:650)]);r.ok?(w.className=`flip`,[0,1,2,3].forEach(e=>setTimeout(t.tick,e*85)),await ev(tv?80:380),w.className=`flip done`,g0(`lg-state`).textContent=`স্বাগতম, ${r.name}!`,t.win(),t.laugh(1.1),m.cheer(),i(r),await ev(tv?250:850),_=!1,o.classList.remove(`checking`),E()):(w.className=`fail`,g0(`lg-state`).textContent=`মেলেনি`,t.no(),t.cry(),m.cat.act(`hit`),m.cat.act(`cry`,2.2),await ev(tv?150:550),o.classList.remove(`checking`),w.className=``,_=!1,p.textContent=r.text,s.classList.add(`bad`),(r.field===`user`?l:r.field===`pass`?u:f).focus(),r.field===`pass`&&(u.value=``,C()))}U(`me`,e=>{v&&!_&&b(e.user?`profile`:h===`profile`?`login`:h)}),s.onsubmit=e=>{e.preventDefault(),p.textContent=``;let t=l.value.trim(),n=u.value;if(h===`profile`){let e=d.value.trim();return e?(i({name:e,char:g}),T(async()=>{let t=await m0({name:e,char:g});return t.ok&&H.up&&dr({t:`profile`,name:t.name,char:t.char}),t})):(p.textContent=`একটা নাম দাও`,d.focus())}if(!/^[a-zA-Z0-9_]{3,20}$/.test(t))return p.textContent=`ইউজারনেমে ৩ থেকে ২০টি ইংরেজি অক্ষর, সংখ্যা বা _ দাও`,s.classList.add(`bad`),l.focus();if(n.length<6)return p.textContent=`পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে`,s.classList.add(`bad`),u.focus();T(async()=>{let e=h===`login`?await f0({user:t,pass:n}):await p0({user:t,pass:n,name:d.value.trim()||t,char:g});return e.ok&&dt(e),e})},g0(`lg-guest`).onclick=()=>b(`profile`),g0(`lg-swap`).onclick=()=>b(h===`login`?`signup`:`login`),g0(`lg-out`).onclick=async()=>{await h0().catch(()=>{}),dt(null),cr(),n(`লগ আউট হয়েছে`),b(`login`)},g0(`lg-back`).onclick=()=>E();function E(){v&&!_&&(v=!1,o.classList.remove(`on`),[l,d].forEach(e=>clearTimeout(fv.get(e))),a())}return{async warm(){m||(m=ov(e),m.show(g),await e.compile(m))},get world(){return m},get open(){return v},close:E,enter(){g=H.me?.char||r().char,x(g,!0),v=!0,o.classList.add(`on`),b(H.me?.user?`profile`:`login`),(H.lan.length||location.protocol===`http:`)&&(g0(`lg-tip`).hidden=!1)}}}({S:Z,sound:o4,note:h6,local:()=>Y,onClose:()=>i7.home(),onChange:e=>{Y.name=e.name,Y.char=e.char,p6(),t9()}}),o7=function({note:e,sound:t,size:n,mode:r=()=>void 0,rules:i=()=>`normal`,min:a=2,stepper:o={key:`size`,list:[2,3,4,5,6,7],label:e=>`${e} জন`}}){let s=n4(`d-room`),c=n4(`room-body`),l=null,u=null,d=[],f=null,p=0,m=6e4,h=new Set,g=``,_=()=>!H.up&&(e(`রুম সার্ভার পাওয়া যাচ্ছে না। ইন্টারনেট বা ওয়াইফাই দেখে আবার চেষ্টা করো।`),!0),v=()=>/^(localhost|127\.|\[::1\])/.test(location.hostname)?H.lan[0]:location.origin+`/runo-sholo/`.replace(/\/$/,``);function y(e){l=e,t.tick(),s.open||s.showModal(),dr({t:`near`,on:e===`join`}),x()}function b(){s.open&&s.close()}s.addEventListener(`close`,()=>{dr({t:`near`,on:!1}),f&&=(dr({t:`cancel`}),null),l=null}),n4(`room-x`).onclick=n4(`room-back`).onclick=b;function x(){if(l){if(s.dataset.view=f?`wait`:l===`join`?`join`:u?`lobby`:l,n4(`room-mic`).hidden=!u,f)return D();if(l===`join`)return E();if(u)return S()}}function S(){let e=u.host===H.me?.uid,n=Math.max(u.size,u.players.length),r=[];if(n4(`room-title`).textContent=e?`তোমার রুম`:`${u.players.find(e=>e.uid===u.host)?.name||``}-এর রুম`,e){let e=v(),n=q(`div`,`code`);[...u.code].forEach((e,t)=>{let r=q(`span`,``,e);r.style.animationDelay=t*45+`ms`,n.append(r)}),u.code===g&&n.classList.add(`still`),g=u.code;let i=q(`div`,`ring`);i.id=`ring`,i.innerHTML=`<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle cx="22" cy="22" r="19" pathLength="100"/></svg><b></b>`;let a=q(`div`,`acts`,i4(`main`,`শেয়ার করো`,async()=>{let t=e?`${e}/?room=${u.code}`:``,n=`RUNO ষোলো গুটি খেলি! কোড: ${u.code}${t?`
`+t:``}`;if(navigator.share)try{await navigator.share({title:`RUNO`,text:n})}catch{}else T(n)}),i4(``,`কোড কপি`,()=>T(u.code)),i4(``,`নতুন কোড`,()=>{t.tick(),dr({t:`code`})})),o=q(`div`,`code-box`,q(`small`,``,`রুমের কোড, ৬০ সেকেন্ড চলবে`),q(`div`,`code-row`,n,i),a),s=e?q(`div`,`qr`):null;s&&(s.innerHTML=t4(`${e}/?room=${u.code}`,{border:1,blackColor:`#0a0a0a`,whiteColor:`#fff`}),s.append(q(`small`,``,e.replace(/^https?:\/\//,``)))),r.push(q(`div`,`room-top`,o,s)),u.asks.length&&r.push(q(`div`,`asks`,...u.asks.map(e=>q(`div`,`ask`,a4(e.char),q(`span`,``,q(`b`,``,e.name),` ঢুকতে চায়`),i4(`no`,`না`,()=>dr({t:`answer`,uid:e.uid,yes:!1})),i4(`main`,`ঢুকতে দাও`,()=>{t.uno(),dr({t:`answer`,uid:e.uid,yes:!0})})))))}let i=q(`div`,`seats`);for(let t=0;t<n;t++){let n=u.players[t];if(!n){i.append(q(`div`,`seat-card empty`,q(`i`,`face`),q(`b`,``,u.bots?`বট`:`খালি`),q(`small`,``,u.bots?`কেউ না এলে খেলবে`:`অপেক্ষা…`)));continue}let r=q(`div`,`seat-card`+(n.on?``:` off`)+(h.has(n.uid)?` still`:``),a4(n.char),q(`b`,``,n.name),q(`small`,``,n.uid===u.host?`হোস্ট`:n.uid===H.me?.uid?`তুমি`:n.on?`তৈরি`:`সংযোগ গেছে`));if(e&&n.uid!==u.host){let e=i4(`kick`,`×`,()=>dr({t:`kick`,uid:n.uid}));e.setAttribute(`aria-label`,`${n.name}-কে বের করো`),r.append(e)}i.append(r),h.add(n.uid)}if(r.push(i),e){let e=o.list,t=u[o.key],n=e.indexOf(t),i=t=>dr({t:`setup`,[o.key]:e[Math.max(0,Math.min(e.length-1,n+t))]}),s=q(`div`,`step`,i4(``,`−`,()=>i(-1)),q(`b`,``,r4(o.label(t))),i4(``,`+`,()=>i(1)));s.firstChild.disabled=n<=0||o.key===`size`&&t<=u.players.length,s.lastChild.disabled=n>=e.length-1,s.firstChild.setAttribute(`aria-label`,`কমাও`),s.lastChild.setAttribute(`aria-label`,`বাড়াও`);let c=Object.assign(document.createElement(`input`),{type:`checkbox`,checked:u.bots,onchange:e=>dr({t:`setup`,bots:e.target.checked})}),l=i4(`main go`,`খেলা শুরু`,()=>{dr({t:`start`})});l.disabled=!u.bots&&u.players.length<a,r.push(q(`div`,`room-foot`,s,q(`label`,``,c,`খালি আসনে বট`),i4(``,`রুম ছাড়ি`,w),l))}else r.push(q(`div`,`room-foot`,q(`p`,`dots`,`হোস্ট শুরু করলেই খেলা খুলবে`),i4(``,`রুম ছাড়ি`,w)));c.replaceChildren(...r),C()}function C(){let e=n4(`ring`);if(!e)return;let t=Math.max(0,p-performance.now()),n=Math.ceil(t/1e3),r=e.closest(`.code-box`);e.querySelector(`b`).textContent=r4(n),e.querySelectorAll(`circle`)[1].style.strokeDashoffset=100-t/m*100,r.classList.toggle(`late`,n<=10&&n>0),r.classList.toggle(`dead`,!n),r.querySelector(`small`).textContent=n?`রুমের কোড, ৬০ সেকেন্ড চলবে`:`কোডের মেয়াদ শেষ। নতুন কোড নাও`}setInterval(C,200);function w(){dr({t:`leave`}),u=null,b()}async function T(n){try{await navigator.clipboard.writeText(n)}catch{let e=Object.assign(document.createElement(`textarea`),{value:n});s.append(e),e.select(),document.execCommand(`copy`),e.remove()}e(`কপি হয়েছে`),t.tick()}function E(){if(n4(`room-title`).textContent=`জয়েন রুম`,!n4(`code-in`)){let n=Object.assign(document.createElement(`input`),{id:`code-in`,inputMode:`numeric`,autocomplete:`one-time-code`,maxLength:6,ariaLabel:`৬ সংখ্যার কোড`}),r=q(`div`,`cells`,...Array.from({length:6},()=>q(`span`))),i=()=>{let e=n.value=n.value.replace(/[০-৯]/g,e=>`০১২৩৪৫৬৭৮৯`.indexOf(e)).replace(/\D/g,``).slice(0,6);[...r.children].forEach((t,n)=>{e[n]&&t.textContent!==e[n]&&(t.classList.remove(`in`),t.offsetWidth,t.classList.add(`in`)),t.textContent=e[n]||``,t.classList.toggle(`at`,n===e.length)}),r.classList.remove(`bad`),o.disabled=e.length<6},a=()=>{n.value.length===6&&!_()&&dr({t:`join`,code:n.value})},o=i4(`main`,`জয়েন রিকোয়েস্ট পাঠাও`,a);o.disabled=!0,n.oninput=()=>{t.tick(),i(),n.value.length===6&&a()},n.onkeydown=e=>{e.key===`Enter`&&a()},n.setCode=e=>{n.value=e,i(),a()};let s=i4(``,`পেস্ট`,async()=>{try{n.value=await navigator.clipboard.readText(),n.oninput()}catch{n.focus(),e(`কোডের ঘরে চেপে ধরে পেস্ট করো`)}});c.replaceChildren(q(`div`,`join`,q(`section`,``,q(`h3`,``,`কাছাকাছি রুম`),q(`div`,`radar`,q(`i`),q(`i`),q(`i`)),Object.assign(q(`div`,`near`),{id:`near`})),q(`section`,``,q(`h3`,``,`কোড দিয়ে`),q(`label`,`code-in`,n,r),q(`div`,`acts`,o,s),Object.assign(q(`p`,`err`),{id:`join-err`})))),i(),matchMedia(`(pointer:fine)`).matches&&n.focus()}n4(`own-room`)?.remove(),u&&(c.prepend(q(`div`,`own-room`,q(`span`,``,u.host===H.me?.uid?`তোমার নিজের রুম খোলা আছে`:`তুমি এখন একটা রুমে আছো`),Object.assign(i4(``,`রুমে ফিরে যাও`,()=>{l=`lobby`,x()}),{}))),c.firstChild.id=`own-room`),n4(`near`).replaceChildren(...d.length?d.map(e=>{let t=i4(`near-room`,``,()=>{_()||dr({t:`join`,id:e.id})});return t.append(a4(e.char),q(`span`,``,q(`b`,``,`${e.name}-এর রুম`),q(`small`,``,`${r4(e.count)}/${r4(e.size)} জন`)),q(`em`,``,`ঢুকি`)),t}):[q(`p`,`none`,H.up?`একই ওয়াইফাই বা হটস্পটে কেউ রুম খুললে এখানে নিজে থেকেই চলে আসবে।`:`সার্ভারে যুক্ত হচ্ছে…`)])}function D(){n4(`room-title`).textContent=`অনুমতির অপেক্ষা`,c.replaceChildren(q(`div`,`wait`,q(`div`,`deal`,q(`i`),q(`i`),q(`i`),q(`i`)),q(`p`,`dots`,`${f}-কে রিকোয়েস্ট পাঠানো হয়েছে`),i4(``,`বাতিল`,()=>{dr({t:`cancel`}),f=null,x()})))}return U(`room`,n=>{let r=!u||u.id!==n.id,i=n.asks.length>(u?.asks.length||0);r&&(h=new Set,l===`join`&&(l=`lobby`)),u=n,p=performance.now()+n.left,m=n.life,f=null,i&&(t.special(),s.open||e(`${n.asks.at(-1).name} রুমে ঢুকতে চায়`)),!n.playing&&r&&!s.open&&document.body.matches(`.intro-ready.menu-on`)?y(`lobby`):x()}),U(`near`,e=>{d=e.rooms,l===`join`&&!u&&!f&&E()}),U(`asked`,e=>{f=e.name,x()}),U(`joined`,()=>{t.uno()}),U(`denied`,n=>{if(f=null,t.no(),s.open){x();let e=n4(`join-err`);if(e){e.textContent=n.text;let t=s.querySelector(`.cells`);t.classList.remove(`bad`),t.offsetWidth,t.classList.add(`bad`)}}else e(n.text)}),U(`closed`,t=>{u=null,b(),e(t.text)}),U(`left`,()=>{u=null}),U(`note`,t=>e(t.text)),U(`me`,()=>{u=null,x(),l===`join`&&dr({t:`near`,on:!0})}),U(`down`,()=>{u=null,f=null,x(),s.open&&s.dataset.view!==`join`&&b()}),U(`start`,b),{create(){_()||(u?y(`lobby`):dr({t:`create`,size:n(),mode:r(),rules:i()}))},join(e){y(`join`),e&&n4(`code-in`)?.setCode(e)},lobby(){u&&y(`lobby`)},leave:w,get room(){return u},get view(){return s.open?l:null},get host(){return!!u&&u.host===H.me?.uid}}}({note:h6,sound:o4,size:()=>i7.size,rules:()=>Y.rules,min:2,stepper:{key:`size`,list:aa.modes,label:e=>`${e} জন`}}),s7=function({net:e,on:t,send:n,note:r,onChange:i=()=>{}}){let a=new Map,o=null,s=null,c=!1,l=!0,u=null,d=null,f=(()=>{try{return JSON.parse(localStorage.getItem(n6))||{}}catch{return{}}})();f.volume??=1,f.speaker??=!0,f.members??={};let p=()=>{try{localStorage.setItem(n6,JSON.stringify(f))}catch{}},m=new Map,h=()=>e.me?.uid,g=()=>!!(window.RTCPeerConnection&&navigator.mediaDevices?.getUserMedia);function _(e){let t=a.get(e),n=f.members[e]||{};t?.audio&&(t.audio.volume=Math.max(0,Math.min(1,f.volume*(n.volume??1))),t.audio.muted=!f.speaker||!!n.muted)}function v(){u&&u.state===`suspended`&&u.resume().catch(()=>{});for(let e of a.values())e.audio&&e.audio.paused&&e.audio.play().catch(()=>{})}addEventListener(`pointerdown`,v,{passive:!0});function y(e){try{(u??=new AudioContext).state===`suspended`&&u.resume();let t=u.createAnalyser();t.fftSize=256,u.createMediaStreamSource(e).connect(t);let n=new Uint8Array(t.fftSize);return()=>{t.getByteTimeDomainData(n);let e=0;for(let t of n)e=Math.max(e,Math.abs(t-128));return e/128}}catch{return()=>0}}function b(e){let t=a.get(e);if(t){a.delete(e);try{t.pc.close()}catch{}t.audio?.remove()}}function x(e){let t=e.pc.getTransceivers().find(e=>e.receiver.track?.kind===`audio`||e.sender.track?.kind===`audio`);return t?t.direction=`sendrecv`:t=e.pc.addTransceiver(`audio`,{direction:`sendrecv`}),t}async function S(e,t=!1){let r=a.get(e);if(r&&!r.making){r.making=!0;try{let i=x(r),a=s?.getAudioTracks()[0]||null;i.sender.track!==a&&await i.sender.replaceTrack(a).catch(()=>{});let o=await r.pc.createOffer(t?{iceRestart:!0}:void 0);if(r.pc.signalingState!==`stable`)return;await r.pc.setLocalDescription(o),n({t:`rtc`,to:e,data:{sdp:r.pc.localDescription.toJSON()}})}catch(e){console.warn(`voice offer`,e)}finally{r.making=!1}}}function C(e){b(e);let t=new RTCPeerConnection({iceServers:t6}),r={pc:t,queue:[],level:()=>0,making:!1,polite:String(h())>String(e)};return a.set(e,r),t.onicecandidate=t=>{t.candidate&&n({t:`rtc`,to:e,data:{ice:t.candidate.toJSON()}})},t.ontrack=t=>{let n=t.streams[0]||new MediaStream([t.track]);r.audio??=Object.assign(document.createElement(`audio`),{autoplay:!0,playsInline:!0}),r.audio.srcObject=n,r.audio.isConnected||document.body.append(r.audio),_(e),r.audio.play().catch(()=>{}),r.level=y(n)},t.onconnectionstatechange=()=>{t.connectionState===`failed`&&a.get(e)?.pc===t&&!r.polite&&S(e,!0),i()},r}t(`rtc`,async e=>{if(!l||!o||!m.has(e.from))return;let t=e.data||{};try{let r=a.get(e.from);if(t.sdp){r||=C(e.from);let i=t.sdp.type===`offer`&&(r.making||r.pc.signalingState!==`stable`);if(i&&!r.polite)return;i&&await r.pc.setLocalDescription({type:`rollback`}).catch(()=>{}),await r.pc.setRemoteDescription(t.sdp);for(let e of r.queue.splice(0))await r.pc.addIceCandidate(e).catch(()=>{});if(t.sdp.type===`offer`){let t=x(r),i=s?.getAudioTracks()[0]||null;t.sender.track!==i&&await t.sender.replaceTrack(i).catch(()=>{}),await r.pc.setLocalDescription(await r.pc.createAnswer()),n({t:`rtc`,to:e.from,data:{sdp:r.pc.localDescription.toJSON()}})}}else t.ice&&((r||=C(e.from)).pc.remoteDescription?await r.pc.addIceCandidate(t.ice).catch(()=>{}):r.queue.push(t.ice))}catch(e){console.warn(`voice rtc`,e)}});function w(){let e=h();if(!l||!o||!e||!g()){for(let e of[...a.keys()])b(e);return i()}for(let e of[...a.keys()])m.get(e)?.on||b(e);for(let[t,n]of m)n.on&&!a.has(t)&&String(e)<String(t)&&(C(t),S(t));i()}t(`room`,e=>{let t=new Map(m);o=e.id,m.clear();for(let n of e.players)n.uid!==h()&&(m.set(n.uid,{uid:n.uid,name:n.name,char:n.char,on:n.on,mic:!!n.mic}),t.get(n.uid)?.on===!1&&n.on&&b(n.uid));c&&n({t:`voice`,on:!0}),w()}),t(`voice`,e=>{let t=m.get(e.uid);t&&(t.mic=e.on,e.gone&&(m.delete(e.uid),b(e.uid)),v(),i())});let T=()=>{o=null,m.clear(),E(!1,!0),w()};for(let e of[`left`,`closed`,`down`])t(e,T);t(`cfg`,e=>{!(l=e.voice!==!1)&&c&&E(!1),w()});async function E(e,t){if(e===c)return c;if(e){if(!l)return r(`অ্যাডমিন এখন ভয়েস চ্যাট বন্ধ রেখেছে`),!1;if(!o)return r(`রুমে বন্ধুদের সঙ্গে খেলার সময় কথা বলা যাবে`),!1;if(!g())return r(isSecureContext?`এই ব্রাউজারে মাইক চালানো যাচ্ছে না`:`মাইক শুধু https ঠিকানায় (বা localhost-এ) চলে`),!1;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return r(`মাইকের অনুমতি পাওয়া যায়নি — ব্রাউজার সেটিংসে Allow দাও`),!1}d=y(s),v()}else s?.getTracks().forEach(e=>e.stop()),s=null,d=null;c=e;let u=s?.getAudioTracks()[0]||null;for(let[e,t]of a){let n=x(t);await n.sender.replaceTrack(u).catch(()=>{}),c&&n.currentDirection!==`sendrecv`&&n.currentDirection!==`sendonly`&&S(e)}return t||r(c?`মাইক চালু হয়েছে`:`মাইক বন্ধ`),(!t||o)&&n({t:`voice`,on:c}),i(),c}return{get mic(){return c},get speaker(){return f.speaker},get volume(){return f.volume},get inRoom(){return!!o},get enabled(){return l},members:()=>[...m.values()].map(e=>({...e,muted:!!f.members[e.uid]?.muted,volume:f.members[e.uid]?.volume??1,linked:a.get(e.uid)?.pc.connectionState===`connected`})),level:e=>e===`me`?d?.()||0:a.get(e)?.level()||0,setMic:E,toggleMic:()=>E(!c),setVolume(e){f.volume=Math.max(0,Math.min(1,e)),p();for(let e of a.keys())_(e);i()},setSpeaker(e){f.speaker=!!e,p();for(let e of a.keys())_(e);v(),i()},setMember(e,t){f.members[e]={...f.members[e],...t},p(),_(e),i()}}}({net:H,on:U,send:dr,note:h6,onChange:()=>{c7?.paint(),l7()}}),c7=function({voice:e,sound:t,note:n,online:r}){let i=e=>document.getElementById(e),a=i(`voice`),o=i(`d-voice`);a.innerHTML=`<button id="v-mic" class="vb" type="button"></button><button id="v-spk" class="vb" type="button"></button>
    <span class="vol"><button id="v-down" class="vb sm" type="button" aria-label="আওয়াজ কমাও">${i6(r6.minus)}</button><b id="v-pct"></b><button id="v-up" class="vb sm" type="button" aria-label="আওয়াজ বাড়াও">${i6(r6.plus)}</button></span>
    <span id="v-people"></span><button id="v-more" class="vb sm" type="button" aria-label="ভয়েস সেটিংস">${i6(r6.more)}</button>`;let s=+(localStorage.getItem(`runo-vol`)??1),c=()=>e.inRoom?e.volume:s;function l(n){s=n=Math.round(Math.max(0,Math.min(1,n))*10)/10;try{localStorage.setItem(`runo-vol`,n)}catch{}t.volume(n),e.setVolume(n),u()}t.volume(s);function u(){let t=e.inRoom&&r();a.classList.toggle(`live`,t),a.classList.toggle(`talking`,e.mic),i(`v-mic`).innerHTML=i6(e.mic?r6.mic:r6.micOff),i(`v-mic`).classList.toggle(`on`,e.mic),i(`v-mic`).setAttribute(`aria-label`,e.mic?`মাইক বন্ধ করো`:`মাইক চালু করো`),i(`v-spk`).innerHTML=i6(e.speaker?r6.spk:r6.spkOff),i(`v-spk`).classList.toggle(`off`,!e.speaker),i(`v-spk`).setAttribute(`aria-label`,e.speaker?`সবার আওয়াজ বন্ধ`:`সবার আওয়াজ চালু`),i(`v-pct`).textContent=Math.round(c()*100)+`%`;let s=t?e.members():[];i(`v-people`).replaceChildren(...s.slice(0,4).map(t=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`vp`+(t.muted?` muted`:``)+(t.mic?` mic`:``)+(t.on?``:` away`),r.dataset.uid=t.uid,r.style.backgroundImage=`url(${ir(t.char)})`,r.title=t.name,r.setAttribute(`aria-label`,`${t.name}: ${t.muted?`আওয়াজ চালু করো`:`আওয়াজ বন্ধ করো`}`),r.onclick=()=>{e.setMember(t.uid,{muted:!t.muted}),n(`${t.name}: ${t.muted?`আওয়াজ চালু`:`আওয়াজ বন্ধ`}`)},r}),...s.length>4?[Object.assign(document.createElement(`i`),{textContent:`+`+(s.length-4)})]:[]),o.open&&d()}function d(){let t=e.inRoom?e.members():[];i(`vd-mic`).checked=e.mic,i(`vd-spk`).checked=e.speaker,i(`vd-vol`).value=Math.round(c()*100),i(`vd-vol-v`).textContent=i(`vd-vol`).value+`%`,i(`vd-list`).replaceChildren(...t.length?t.map(t=>{let n=document.createElement(`div`);n.className=`vd-row`+(t.on?``:` away`),n.innerHTML=`<i class="face" style="background-image:url(${ir(t.char)})"></i><span><b></b><small>${t.on?t.mic?t.linked?`কথা বলছে · মাইক চালু`:`যুক্ত হচ্ছে…`:`মাইক বন্ধ`:`অফলাইন`}</small></span>
        <input type="range" min="0" max="100" step="5" aria-label="আওয়াজ"><button type="button" class="vb sm"></button>`,n.querySelector(`b`).textContent=t.name;let r=n.querySelector(`input`),i=n.querySelector(`button`);return r.value=Math.round(t.volume*100),r.oninput=()=>e.setMember(t.uid,{volume:r.value/100}),i.innerHTML=i6(t.muted?r6.spkOff:r6.spk),i.classList.toggle(`off`,t.muted),i.setAttribute(`aria-label`,t.muted?`আওয়াজ চালু করো`:`আওয়াজ বন্ধ করো`),i.onclick=()=>e.setMember(t.uid,{muted:!t.muted}),n}):[Object.assign(document.createElement(`p`),{className:`none`,textContent:`রুমে বন্ধুদের সঙ্গে খেলার সময় এখানে সবাইকে দেখা যাবে।`})])}return i(`v-mic`).onclick=async()=>{await e.toggleMic(),u()},i(`v-spk`).onclick=()=>{e.setSpeaker(!e.speaker),e.inRoom||t.mute(!e.speaker),n(e.speaker?`স্পিকার চালু`:`স্পিকার বন্ধ`),u()},i(`v-down`).onclick=()=>l(c()-.1),i(`v-up`).onclick=()=>l(c()+.1),i(`v-more`).onclick=()=>{d(),o.showModal()},i(`vd-x`).onclick=i(`vd-ok`).onclick=()=>o.close(),i(`vd-mic`).onchange=async t=>{t.target.checked=await e.setMic(t.target.checked),u()},i(`vd-spk`).onchange=n=>{e.setSpeaker(n.target.checked),e.inRoom||t.mute(!n.target.checked),u()},i(`vd-vol`).oninput=e=>l(e.target.value/100),setInterval(()=>{if(e.inRoom&&!document.hidden){a.style.setProperty(`--me`,e.mic?Math.min(1,e.level(`me`)*3).toFixed(2):0);for(let t of a.querySelectorAll(`.vp`))t.style.setProperty(`--lv`,Math.min(1,e.level(t.dataset.uid)*3).toFixed(2))}},100),u(),{paint:u}}({voice:s7,sound:o4,note:h6,online:()=>!!o7.room});function l7(){let e=J(`room-mic`);e.classList.toggle(`on`,s7.mic),e.innerHTML=s7.mic?`<svg viewBox="0 0 24 24"><path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/></svg>`:`<svg viewBox="0 0 24 24"><path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M12 17v3.5M4 4l16 16"/></svg>`,e.setAttribute(`aria-label`,s7.mic?`মাইক বন্ধ করো`:`মাইক চালু করো`)}J(`room-mic`).onclick=()=>s7.toggleMic(),l7();function u7(){Y.name=`তুমি`,Y.char=`shark`,Y.pic=null,p6(),m5(),t9(),i7.open&&!i7.busy&&i7.refresh()}var d7=function({note:e,sound:t,net:n,onEdit:r,onRules:i,onTheme:a,onLogout:o,onClose:s}){let c=document.getElementById(`account`),l=!1,u=null;n.on(`stats`,e=>{u=e,l&&f()});function d(e){let t=(e.round_wins||0)*20+(e.rounds||0)*6+(e.solo_wins||0)*4+(e.solo||0),n=Math.floor(Math.sqrt(t/40))+1,r=40*(n-1)**2,i=40*n**2;return{l:n,p:Math.min(1,(t-r)/(i-r))}}function f(){let t=n.net.me||{},r=u||{},i=t.char||`shark`,a=d(r),o=(r.games||0)+(r.solo||0),s=(r.wins||0)+(r.solo_wins||0),l=o?Math.round(s/o*100):0,f=r.since?new Date(r.since).toLocaleDateString(`bn-BD`,{year:`numeric`,month:`long`}):``;c.innerHTML=`
      <header class="ac-top"><button type="button" class="dback" id="ac-back" aria-label="মেনুতে ফিরে যাও">${c6}</button><h1>প্রোফাইল</h1><button type="button" class="ac-edit" id="ac-edit">এডিট</button></header>
      <div class="ac-body">
        <section class="ac-left">
          <div class="ac-head"><i class="face" style="background-image:url(${ir(i)})"></i><div><h2></h2><p>@<span class="u"></span>${t.admin?` <em>অ্যাডমিন</em>`:``}</p></div></div>
          <article class="pcard" style="--c:${_r[i]?.theme[0]||`#e8172e`};--d:${_r[i]?.theme[1]||`#7d0713`}">
            <div class="pc-top"><b>RUNO</b><small>PLAYER CARD</small><span>লেভেল ${a6(a.l)}</span></div>
            <img src="${ir(i)}" alt="">
            <div class="pc-name"></div>
            <div class="pc-bar"><i style="width:${Math.round(a.p*100)}%"></i></div>
            <div class="pc-row"><span><small>কয়েন</small><b>${o6(r.coins??0)}</b></span><span><small>র‍্যাঙ্ক</small><b>#${a6(r.rank||`—`)}</b></span><span><small>জয়</small><b>${a6(s)}</b></span></div>
            <div class="pc-foot">${f?`যোগ দিয়েছে `+f:``}</div>
          </article>
        </section>
        <section class="ac-right">
          <div class="stats">
            ${[[`এখনকার কয়েন`,o6(r.coins??0),`gold`],[`মোট জেতা কয়েন`,o6(r.won||0),`up`],[`হারানো কয়েন`,o6(r.lost||0),`down`],[`ম্যাচ জয়`,a6(r.wins||0)],[`খেলা ম্যাচ`,a6(r.games||0)],[`রাউন্ড জয়`,`${a6(r.round_wins||0)}/${a6(r.rounds||0)}`],[`জয়ের হার`,a6(l)+`%`],[`সেরা জেতা`,o6(r.best||0)],[`বটের সঙ্গে`,`${a6(r.solo_wins||0)}/${a6(r.solo||0)}`]].map(([e,t,n])=>`<div class="stat ${n||``}"><small>${e}</small><b>${t}</b></div>`).join(``)}
          </div>
          <h3>অ্যাকাউন্ট</h3>
          <div class="group">
            <button type="button" class="gi" data-a="edit">${s6(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>`)}<span>নাম ও চরিত্র বদলাও</span>${l6}</button>
            <button type="button" class="gi" data-a="pass">${s6(`<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>`)}<span>পাসওয়ার্ড বদলাও</span>${l6}</button>
            <form class="pass" hidden><input type="password" name="o" placeholder="পুরোনো পাসওয়ার্ড" autocomplete="current-password"><input type="password" name="n" placeholder="নতুন পাসওয়ার্ড (৬+)" autocomplete="new-password"><button class="main" type="submit">সেভ</button></form>
          </div>
          <h3>পছন্দ</h3>
          <div class="group">
            <button type="button" class="gi" data-a="theme">${s6(`<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/>`)}<span>থিম, শব্দ ও সেটিংস</span>${l6}</button>
            <button type="button" class="gi" data-a="rules">${s6(`<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>`)}<span>খেলার নিয়ম</span>${l6}</button>
            ${t.admin?`<button type="button" class="gi" data-a="admin">${s6(`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>`)}<span>অ্যাডমিন প্যানেল</span>${l6}</button>`:``}
          </div>
          <div class="group"><button type="button" class="gi out" data-a="out">${s6(`<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M14 8l4 4-4 4M18 12H9"/>`)}<span>লগ আউট</span></button></div>
        </section>
      </div>`,c.querySelector(`.ac-head h2`).textContent=t.name||``,c.querySelector(`.u`).textContent=t.user||``,c.querySelector(`.pc-name`).textContent=t.name||``,c.querySelector(`#ac-back`).onclick=()=>{m(),history.state?.in&&history.back()},c.querySelector(`#ac-edit`).onclick=()=>p(`edit`),c.querySelectorAll(`.gi`).forEach(e=>{e.onclick=()=>p(e.dataset.a)});let h=c.querySelector(`form.pass`);h.onsubmit=async t=>{t.preventDefault();let n=h.querySelector(`button`);n.disabled=!0;try{await(await mn(async()=>{let{fbChangePassword:e}=await import(`./firebase-Dk1Q7jf3.js`);return{fbChangePassword:e}},[])).fbChangePassword(h.o.value,h.n.value),e(`পাসওয়ার্ড বদলানো হয়েছে`),h.hidden=!0,h.reset()}catch(t){e(t.message||`পাসওয়ার্ড বদলানো গেল না`)}n.disabled=!1}}async function p(s){if(t.tick(),s===`edit`&&(m(!0),r()),s===`pass`){let e=c.querySelector(`form.pass`);e.hidden=!e.hidden,e.hidden||e.o.focus()}if(s===`theme`&&a(),s===`rules`&&i(),s===`admin`&&(location.href=`/runo-sholo/admin/`),s===`out`){u=null,o();try{await(await mn(async()=>{let{fbLogout:e}=await import(`./firebase-Dk1Q7jf3.js`);return{fbLogout:e}},[])).fbLogout()}catch{}n.setFirebaseAuth(null),n.logout(),e(`লগ আউট হয়েছে`),m()}}function m(e=!1){l&&(l=!1,c.classList.remove(`on`),e?(c.classList.remove(`behind`),setTimeout(()=>{l||(c.hidden=!0)},400)):(c.classList.add(`behind`),s(()=>{l||(c.classList.remove(`behind`),c.hidden=!0)})))}return{peek(){c.hidden=!1,f(),n.send({t:`stats`}),c.classList.remove(`on`),c.classList.add(`behind`)},open(){l=!0,c.hidden?(c.hidden=!1,f(),n.send({t:`stats`}),requestAnimationFrame(()=>c.classList.add(`on`))):(c.classList.add(`on`),c.classList.remove(`behind`))},close:m,get open_(){return l}}}({note:h6,sound:o4,net:at,onEdit:()=>f7(),onRules:()=>J(`d-rules`).showModal(),onTheme:()=>_5(),onLogout:u7,onClose:e=>i7.home(e)});async function f7(){await a7.warm(),i7.open?(history.pushState({in:1},``),i7.visit(a7.world)):(Z.world(a7.world),document.body.classList.add(`login-on`),a7.enter())}function p7(){H.me?.user?(history.pushState({in:1},``),i7.visit(null,()=>d7.open(),()=>d7.peek())):f7()}var m7=!1;function h7(e){let t=J(`d-sheet`);t.open&&!m7&&(m7=!0,t.classList.add(`closing`),setTimeout(()=>{t.classList.remove(`closing`),t.open&&t.close(),m7=!1,e?.()},290))}J(`m-menu`).onclick=function(){let e=J(`d-sheet`);if(e.open||m7)return;let t=(e,t,n,r=``)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`sh-item `+r,i.innerHTML=`<svg viewBox="0 0 24 24">${e}</svg><span></span>`,i.querySelector(`span`).textContent=t,i.onclick=()=>h7(n),i},n=H.me;J(`sheet-list`).replaceChildren(t(`<path d="M7 4.5v15l12-7.5z"/>`,`টেবিলে খেলো`,()=>J(`portal`).click(),`hot`),t(`<path d="M12 5v14M5 12h14"/>`,o7.room?`আমার রুম`:`রুম তৈরি`,()=>o7.create()),t(`<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M4 12h11M11 8l4 4-4 4"/>`,`জয়েন রুম`,()=>o7.join()),t(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>`,n?.user?`প্রোফাইল · ${n.name}`:`লগ ইন / প্রোফাইল`,p7),t(`<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>`,`নিয়ম`,()=>J(`d-rules`).showModal()),t(`<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`,`সেটিংস ও থিম`,_5),t(`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>`,Y.sound?`শব্দ বন্ধ করো`:`শব্দ চালু করো`,()=>J(`m-sound`).click()),t(`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,`ফুল স্ক্রিন`,()=>J(`m-full`).click()),...u9&&!f9()?[t(`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`,`অ্যাপ ইনস্টল করো`,()=>J(`s-install`).click())]:[],...n?.admin?[t(`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>`,`অ্যাডমিন প্যানেল`,()=>{location.href=`/runo-sholo/admin/`},`admin`)]:[]),e.classList.remove(`closing`),e.showModal()},J(`sh-x`).onclick=()=>h7(),J(`d-sheet`).oncancel=e=>{e.preventDefault(),h7()},J(`d-sheet`).addEventListener(`click`,e=>{e.target===J(`d-sheet`)&&h7()});function g7(){i7.open||($=null,_8(),i7.back())}function _7(){if(d7.open_)return d7.close();if(a7.open)return a7.close();e5()&&($?J(`d-leave`).showModal():g7())}J(`l-stay`).onclick=()=>J(`d-leave`).close(),J(`l-go`).onclick=()=>{J(`d-leave`).close(),o7.leave(),g7()},J(`back`).onclick=_7;var e9=0;addEventListener(`popstate`,()=>{let e=[...document.querySelectorAll(`dialog[open]`)].pop();e&&e.id!==`d-end`?(e.id===`d-sheet`?h7():e.close(),history.pushState({in:1},``)):d7.open_||a7.open||e5()?($&&history.pushState({in:1},``),_7()):performance.now()-e9>2500?(e9=performance.now(),history.pushState({menu:1},``),h6(`বের হতে আবার Back চাপো`)):history.back()});function t9(){let e=!!H.me?.user;J(`m-name`).textContent=e?H.me.name:Y.name===`তুমি`?`লগ ইন`:Y.name;let t=J(`m-who`).querySelector(`i`),n=Y.pic||(e||Y.name!==`তুমি`?ir(Y.char):``);t.style.backgroundImage=n?`url("${n}")`:``,t.classList.toggle(`has-avatar`,!!n),t.classList.toggle(`has-char`,!Y.pic&&!!n),J(`m-sound`).classList.toggle(`muted`,!Y.sound),J(`m-sound`).setAttribute(`aria-label`,Y.sound?`শব্দ বন্ধ করো`:`শব্দ চালু করো`)}J(`m-play`).onclick=J(`m-home`).onclick=()=>J(`portal`).click(),J(`m-create`).onclick=J(`b-create`).onclick=()=>o7.create(),J(`m-join`).onclick=J(`b-join`).onclick=()=>o7.join(),J(`m-rules`).onclick=J(`s-rules`).onclick=()=>{J(`d-set`).close(),J(`d-rules`).showModal()},J(`r-close`).onclick=J(`r-back`).onclick=()=>J(`d-rules`).close(),J(`d-rules`).querySelectorAll(`.r-tabs button`).forEach(e=>{e.onclick=()=>f6(e.dataset.r)}),J(`d-rules`).addEventListener(`close`,()=>{d6=null,f6(Y.rules)}),f6(),J(`m-set`).onclick=_5,J(`m-who`).onclick=p7,J(`m-sound`).onclick=()=>{Y.sound=!Y.sound,p4(!Y.sound),p6(),t9(),l3()},J(`m-full`).onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},J(`s-menu`).onclick=()=>{J(`d-set`).close(),_7()},J(`d-set`).addEventListener(`close`,()=>{t9(),i7.open&&!i7.busy&&i7.refresh()}),U(`me`,e=>{e.user&&(Y.name=e.name,Y.char=e.char,p6()),t9(),i7.open&&!i7.busy&&e.user&&i7.refresh()}),U(`logout`,u7),H.me?.user&&(Y.name=H.me.name,Y.char=H.me.char,p6()),U(`room`,()=>J(`m-create`).closest(`.capsule`).classList.add(`live`));for(let e of[`left`,`closed`,`down`])U(e,()=>J(`m-create`).closest(`.capsule`).classList.remove(`live`));U(`news`,e=>{e.text&&h6(`📣 `+e.text,6e3)}),U(`cfg`,e=>{i7.chip(),document.body.classList.toggle(`maint`,!!e.maintenance)}),U(`banned`,()=>h6(`তোমার অ্যাকাউন্ট বন্ধ করা হয়েছে, গেস্ট হিসেবে খেলছো`));var n9;addEventListener(`resize`,()=>{t5(),clearTimeout(n9),n9=setTimeout(_b,60)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?g8():$&&dr({t:`ping`})}),addEventListener(`pagehide`,g8),U(`woke`,()=>{$&&(r7?.(),i7.back(),h6(`৫ মিনিটের বেশি বাইরে ছিলে, তাই অনলাইন খেলা থেকে বের করে দেওয়া হয়েছে`))}),t5(),t9(),await i7.preload(e=>Z.prewarm(e));var r9={"d-rules":`/rules`,"d-set":`/settings`,"d-voice":`/voice`,"d-leave":`/play`};function i9(){return[...document.querySelectorAll(`dialog[open]`)].map(e=>e.id===`d-room`?o7.view===`join`?`/join`:`/room`:r9[e.id]).filter(Boolean).pop()||(d7.open_?`/profile`:a7.open?`/login`:i7.open?`/`:`/play`)}var a9=`/runo-sholo/`.replace(/\/+$/,``),o9=e=>e===`/`?(a9||``)+`/`:a9+e;function s9(){let e=o9(i9());location.pathname!==e&&history.replaceState(history.state,``,e+location.search)}var c9=(location.pathname.startsWith(a9)?location.pathname.slice(a9.length):location.pathname).replace(/\/+$/,``)||`/`;t7(),setTimeout(()=>a7.warm(),400),history.replaceState(null,``,o9(`/`)+location.search),history.pushState({menu:1},``),setInterval(s9,250),addEventListener(`popstate`,()=>setTimeout(s9,0)),{"/play":async function(){let e=ex();if(e)e7=()=>gx(e),await i7.play(e.g.n)||gx(e);else{for(let e=0;e<12&&!$;e++)await new Promise(e=>setTimeout(e,70));!$&&i7.open&&i7.play()}},"/login":f7,"/profile":p7,"/rules":()=>J(`d-rules`).showModal(),"/settings":_5,"/join":()=>l9(()=>o7.join()),"/room":()=>l9(()=>o7.create())}[c9]?.();async function l9(e){for(let e=0;e<40&&!H.up;e++)await new Promise(e=>setTimeout(e,100));e()}{let e=new URLSearchParams(location.search).get(`room`);if(e){if(history.replaceState(null,``,location.pathname),!o7.room){for(let e=0;e<30&&!H.up;e++)await new Promise(e=>setTimeout(e,100));o7.join(e)}}else o7.room&&!$&&o7.lobby()}var u9=null,d9=!!window.Capacitor?.isNativePlatform?.(),f9=()=>d9||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone,p9=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1;function m9(){J(`s-install-row`).hidden=f9()||!u9&&!p9,p9&&!u9&&(J(`s-install`).hidden=!0,J(`s-install-hint`).textContent=`Safari-তে শেয়ার বোতাম চাপো, তারপর "Add to Home Screen"`)}addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),u9=e,m9()}),addEventListener(`appinstalled`,()=>{u9=null,m9(),h6(`RUNO ষোলো গুটি অ্যাপ ইনস্টল হয়েছে`)}),J(`s-install`).onclick=async()=>{u9&&(u9.prompt(),await u9.userChoice.catch(()=>{}),u9=null,m9())},m9(),!(d9&&location.hostname===`localhost`)&&`serviceWorker`in navigator&&navigator.serviceWorker.register(`/runo-sholo/sw.js`,{scope:`/runo-sholo/`}).then(()=>navigator.serviceWorker.ready).then(e=>e.active?.postMessage({cache:performance.getEntriesByType(`resource`).map(e=>e.name)})).catch(()=>{}),addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;let t=e.target.closest?.(`button`);t&&(t.classList.add(`tap`),setTimeout(()=>t.classList.remove(`tap`),650))},{passive:!0});{let e=!1,t=()=>i7.open&&!document.querySelector(`dialog[open]`)&&!$,n=async()=>{if(!e)try{let t=await(await fetch(`/runo-sholo/version.json?t=`+Date.now(),{cache:`no-store`})).json();e=!!t.b&&t.b!==`1798098568759`}catch{}e&&t()&&location.reload()};setInterval(n,18e4),setInterval(()=>{e&&t()&&location.reload()},5e3),document.addEventListener(`visibilitychange`,()=>{document.hidden||n()})}