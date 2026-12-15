export interface DocFields{doc:string;name?:string;dob?:string}
export const normName=(n:string)=>n.toLowerCase().replace(/[^a-z\u0900-\u097f ]/g," ").split(/\s+/).filter(Boolean).sort().join(" ");
function lev(a:string,b:string){const d=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[a.length][b.length]}
export interface Finding{kind:"name"|"dob";severity:"possible_typo"|"mismatch";sources:string[];detail:string}
export function compare(docs:DocFields[]):Finding[]{const out:Finding[]=[];const ns=docs.filter(d=>d.name);
 for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++){const a=normName(ns[i].name!),b=normName(ns[j].name!);if(a!==b)out.push({kind:"name",severity:lev(a,b)<=2?"possible_typo":"mismatch",sources:[ns[i].doc,ns[j].doc],detail:`"${ns[i].name}" vs "${ns[j].name}"`})}
 const ds=docs.filter(d=>d.dob);for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++)if(ds[i].dob!==ds[j].dob)out.push({kind:"dob",severity:"mismatch",sources:[ds[i].doc,ds[j].doc],detail:`${ds[i].dob} vs ${ds[j].dob}`});return out}
