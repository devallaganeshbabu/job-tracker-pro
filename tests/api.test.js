const test=require("node:test");const assert=require("node:assert");
const app=require("../src/app");
let server,base;
test.before(async()=>{await new Promise(r=>server=app.listen(0,r));base="http://127.0.0.1:"+server.address().port});
test.after(()=>server.close());
async function login(email){const r=await fetch(base+"/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password:"password123"})});return r.json()}
test("health",async()=>{const r=await fetch(base+"/api/health");assert.equal(r.status,200)});
test("unauthorized blocked",async()=>{const r=await fetch(base+"/api/jobs");assert.equal(r.status,401)});
test("login + list + create",async()=>{const{token}=await login("user@demo.ie");assert.ok(token);const r=await fetch(base+"/api/jobs",{headers:{Authorization:"Bearer "+token}});assert.ok((await r.json()).length>=3);const c=await fetch(base+"/api/jobs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({company:"TestCo",title:"Developer"})});assert.equal(c.status,201)});
test("VIEWER cannot create (RBAC)",async()=>{const{token}=await login("viewer@demo.ie");const c=await fetch(base+"/api/jobs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({company:"X",title:"Y"})});assert.equal(c.status,403)});
