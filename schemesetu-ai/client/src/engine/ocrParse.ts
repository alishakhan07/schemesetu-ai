// Parses raw OCR text into candidate fields. Text is never stored or logged.
export function parseDoc(text:string){const nm=text.match(/(?:name|naam)\s*(?:of\s*(?:the\s*)?(?:applicant|student|candidate))?\s*[:\-]\s*([A-Za-z][A-Za-z .]{2,40})/i);
 const iso=(m:RegExpMatchArray|null)=>m?`${m[4]}-${m[3]}-${m[2]}`:"";
 const dob=text.match(/(birth|dob)[^0-9]{0,20}(\d{2})[\/\-.](\d{2})[\/\-.](\d{4})/i);const iss=text.match(/(issued?|issue date|दिनांक)[^0-9]{0,20}(\d{2})[\/\-.](\d{2})[\/\-.](\d{4})/i);
 return{name:nm?nm[1].trim().replace(/\s+/g," "):"",dob:iso(dob),issued:iso(iss)}}
