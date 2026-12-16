from osgeo import gdal;import numpy as np,json,math
gdal.UseExceptions()
a=gdal.Open('/w/dem.tif').ReadAsArray()
d=gdal.Warp('/w/d256.tif','/w/dem.tif',width=256,height=256,resampleAlg='average').ReadAsArray()
# light blur: the 30 m surface model carries tree and roof noise
k=np.array([1,2,1])/4
for ax in(0,1):
  p=np.pad(d,1,mode='edge'); d=(p[:-2,1:-1]*.25+p[1:-1,1:-1]*.5+p[2:,1:-1]*.25) if ax==0 else (p[1:-1,:-2]*.25+p[1:-1,1:-1]*.5+p[1:-1,2:]*.25)
np.round(d*100).astype('<u2').tofile('/w/kaimur-elevation.bin')
print(d.min(),d.max())
W,S,E_,N=83.42,24.855,83.78,25.18
my=lambda la:math.log(math.tan(math.pi/4+math.radians(la)/2))
def uv(la,lo):return (lo-W)/(E_-W),(my(N)-my(la))/(my(N)-my(S))
def simp(p,e):
  if len(p)<3:return p
  (x0,y0),(x1,y1)=p[0],p[-1];L=math.hypot(x1-x0,y1-y0) or 1e-9
  ds=[abs((x1-x0)*(y0-y)-(x0-x)*(y1-y0))/L if L>1e-8 else math.hypot(x-x0,y-y0) for x,y in p[1:-1]]
  i=max(range(len(ds)),key=ds.__getitem__)
  return simp(p[:i+2],e)[:-1]+simp(p[i+1:],e) if ds[i]>e else [p[0],p[-1]]
out={'water':[],'roads':[],'places':[]}
for e in json.load(open('/w/osm.json'))['elements']:
  t=e['tags']
  if e['type']=='node':
    u,v=uv(e['lat'],e['lon']);out['places'].append([t.get('name:en') or t['name'],round(u,4),round(v,4),1 if t['place']=='town' else 0]);continue
  pts=[uv(g['lat'],g['lon']) for g in e['geometry']]
  seg=[]
  def flush():
    if len(seg)>1:
      q=simp(list(seg),.0006);out['water' if 'waterway' in t else 'roads'].append([round(c*4096) for p in q for c in p])
  for p in pts:
    if 0<=p[0]<=1 and 0<=p[1]<=1:seg.append(p)
    else:flush();seg=[]
  flush()
m=uv(25.0159865,83.5655770);out['places'].append(['Mokari',round(m[0],4),round(m[1],4),2])
json.dump(out,open('/w/kaimur-map.json','w'),separators=(',',':'))
for n in['feb','may','oct','dec']:
  gdal.Translate(f'/w/kaimur-{n}.png',f'/w/{n}.tif',width=1024,height=1024,resampleAlg='average')
