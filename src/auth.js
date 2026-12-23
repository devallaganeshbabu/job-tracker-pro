const crypto=require("crypto");
const SECRET=process.env.JWT_SECRET||"dev-secret-change-me";
// Demo users (passwords hashed with scrypt; demo password for all: password123)
function hash(p,salt){return crypto.scryptSync(p,salt,32).toString("hex")}
const users=[
 {id:"u1",email:"admin@demo.ie",name:"Admin",role:"ADMIN",salt:"s1",passwordHash:hash("password123","s1")},
 {id:"u2",email:"user@demo.ie",name:"Ganesh",role:"USER",salt:"s2",passwordHash:hash("password123","s2")},
 {id:"u3",email:"viewer@demo.ie",name:"Viewer",role:"VIEWER",salt:"s3",passwordHash:hash("password123","s3")}
];
function sign(payload){const h=Buffer.from(JSON.stringify({alg:"HS256",typ:"JWT"})).toString("base64url");const b=Buffer.from(JSON.stringify({...payload,exp:Date.now()+86400000})).toString("base64url");const s=crypto.createHmac("sha256",SECRET).update(h+"."+b).digest("base64url");return h+"."+b+"."+s}
function verify(token){try{const[h,b,s]=token.split(".");const exp=crypto.createHmac("sha256",SECRET).update(h+"."+b).digest("base64url");if(s!==exp)return null;const p=JSON.parse(Buffer.from(b,"base64url"));return p.exp>Date.now()?p:null}catch{return null}}
function login(email,password){const u=users.find(x=>x.email===email);if(!u||hash(password,u.salt)!==u.passwordHash)return null;return{token:sign({sub:u.id,email:u.email,role:u.role}),user:{id:u.id,email:u.email,name:u.name,role:u.role}}}
module.exports={login,verify,users};
