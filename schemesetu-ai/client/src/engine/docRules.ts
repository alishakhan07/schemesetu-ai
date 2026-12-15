// Validity rules only where a rule is defined. DEMO rule below is NOT an official rule; replace after verifying with the issuing authority.
export const VALIDITY_MONTHS:Record<string,number|undefined>={income:12/*DEMO*/,caste:undefined,domicile:undefined,marksheet:undefined};
export function expiry(doc:string,issued?:string,now=new Date()){const m=VALIDITY_MONTHS[doc];if(m===undefined)return{status:"no_rule" as const};if(!issued)return{status:"missing_date" as const};const age=(now.getTime()-new Date(issued).getTime())/2.63e9;return{status:age>m?"expired" as const:"ok" as const,months:Math.floor(age)}}
export const checklist=(required:string[],have:string[])=>({received:required.filter(d=>have.includes(d)),missing:required.filter(d=>!have.includes(d))});
