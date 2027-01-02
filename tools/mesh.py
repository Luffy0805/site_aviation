import base64
exec(open('conv.py').read())
W=np.empty_like(T);W[:,:,0]=118+(T[:,:,0]-405.7)*.6;W[:,:,2]=277.5-(T[:,:,2]+439.7)*.66;W[:,:,1]=T[:,:,1]*.75+1
n=np.cross(W[:,1]-W[:,0],W[:,2]-W[:,0]);a=np.linalg.norm(n,axis=1);keep=a>.12;W=W[keep];n=n[keep]/a[keep,None];m=M[keep]
sh=.62+.38*np.abs(n@np.array([.35,.85,.4]))
rgb=np.array([[int(C[i][k:k+2],16) for k in (1,3,5)] for i in m])*sh[:,None]
for i in range(len(m)):
    if 'vitre' in names[m[i]].lower(): rgb[i]=(127,224,255)
b=lambda x:base64.b64encode(x.tobytes()).decode()
open('src/data/lille-mesh.js','w').write('const LILLE=["%s","%s"];\n'%(b((W*20).round().astype('<i2')),b(np.repeat(rgb.clip(0,255).astype(np.uint8)[:,None],3,1))))
print(len(W))
