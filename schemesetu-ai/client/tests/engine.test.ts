import assert from "node:assert";import {match,Profile,Scheme} from "../src/engine/matcher";import {compare} from "../src/engine/consistency";import {expiry} from "../src/engine/docRules";import {validateFile,laplacianVariance,isBlurry} from "../src/engine/readability";import schemes from "../src/data/schemes.demo.json";
const p:Profile={age:19,state:"Bihar",type:"student",edu:"ug",inc:"1-2.5",ints:["scholarship"]};const S=schemes as unknown as Scheme[];
assert.equal(match(S[0],p).status,"may_qualify");assert.equal(match(S[1],p).status,"needs_info");assert.equal(match(S[0],{...p,age:40}).status,"no_match");assert.equal(match(S[0],{...p,inc:"gt8"}).status,"no_match");
assert.equal(compare([{doc:"a",name:"Ravi Kumar"},{doc:"b",name:"Kumar Ravi"}]).length,0);assert.equal(compare([{doc:"a",name:"Ravi Kumar"},{doc:"b",name:"Ravi Kumr"}])[0].severity,"possible_typo");assert.equal(compare([{doc:"a",dob:"2005-01-01"},{doc:"b",dob:"2005-02-01"}]).length,1);
assert.equal(expiry("caste").status,"no_rule");assert.equal(expiry("income","2020-01-01").status,"expired");
assert.ok(validateFile({name:"a.gif",type:"image/gif",size:1}));assert.equal(validateFile({name:"a.pdf",type:"application/pdf",size:100}),null);
assert.ok(isBlurry(laplacianVariance(new Array(100).fill(128),10,10)));console.log("ALL TESTS PASSED");

import {parseDoc} from "../src/engine/ocrParse";
const o=parseDoc("Name: Rahul Kumar\nDate of Birth: 10/05/2005\nIssued on: 01/02/2026");assert.equal(o.name,"Rahul Kumar");assert.equal(o.dob,"2005-05-10");assert.equal(o.issued,"2026-02-01");assert.equal(parseDoc("random text").name,"");console.log("OCR PARSE TESTS PASSED");
