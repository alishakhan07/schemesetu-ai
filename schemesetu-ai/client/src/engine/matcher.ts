export interface Profile{age:number;state:string;type:string;edu:string;cat?:string;inc:string;ints:string[]}
export interface Scheme{id:string;name:string;demo:boolean;types:string[];minAge:number;maxAge:number;incLakh:number;states:string[]|"All";cats?:string[];edu?:string[];interest:string;docs:string[];sourceUrl:string|null;lastVerified:string|null}
export const INCOME:Record<string,[number,number]>={lt1:[0,1],"1-2.5":[1,2.5],"2.5-5":[2.5,5],"5-8":[5,8],gt8:[8,Infinity]};
export interface Result{met:string[];need:string[];not:string[];status:"may_qualify"|"needs_info"|"no_match"}
export function match(s:Scheme,p:Profile):Result{const met:string[]=[],need:string[]=[],not:string[]=[];
 s.types.includes(p.type)?met.push(`User type: ${p.type}`):not.push(`Intended for: ${s.types.join(", ")}`);
 p.age>=s.minAge&&p.age<=s.maxAge?met.push(`Age ${p.age} within ${s.minAge}-${s.maxAge}`):not.push(`Age ${p.age} outside ${s.minAge}-${s.maxAge}`);
 if(s.states==="All")met.push("Open to all states");else s.states.includes(p.state)?met.push(`State: ${p.state}`):not.push(`Only for ${s.states.join(", ")}`);
 const [lo,hi]=INCOME[p.inc];if(hi<=s.incLakh)met.push(`Income band within ${s.incLakh} lakh limit`);else if(lo<s.incLakh)need.push(`Income band straddles ${s.incLakh} lakh limit; exact figure needed`);else not.push(`Income above ${s.incLakh} lakh limit`);
 if(s.cats)p.cat?(s.cats.includes(p.cat)?met.push(`Category ${p.cat}`):not.push(`Requires category ${s.cats.join("/")}`)):need.push("Category not provided");
 if(s.edu)s.edu.includes(p.edu)?met.push("Education level fits"):not.push("Education level does not fit");
 return{met,need,not,status:not.length?"no_match":need.length?"needs_info":"may_qualify"}}
