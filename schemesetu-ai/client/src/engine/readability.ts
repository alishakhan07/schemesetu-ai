export function laplacianVariance(g:ArrayLike<number>,w:number,h:number){let s=0,s2=0,n=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,l=g[i-1]+g[i+1]+g[i-w]+g[i+w]-4*g[i];s+=l;s2+=l*l;n++}return s2/n-(s/n)**2}
export const isBlurry=(v:number,threshold=100)=>v<threshold;
export const validateFile=(f:{name:string;type:string;size:number})=>!/\.(jpe?g|png|pdf)$/i.test(f.name)||!/^(image\/(jpeg|png)|application\/pdf)$/.test(f.type)?"Only JPG, PNG or PDF allowed":f.size>5*1048576?"File exceeds 5 MB":null;
