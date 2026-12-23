let jobs=[
 {id:"j1",company:"Example HealthTech",title:"Full-Stack Developer",location:"Dublin",status:"APPLIED",salary:45000,ownerId:"u2"},
 {id:"j2",company:"Example SaaS",title:"Junior Software Engineer",location:"Remote (Ireland)",status:"INTERVIEW",salary:42000,ownerId:"u2"},
 {id:"j3",company:"Example Fintech",title:"React Developer",location:"Galway",status:"SAVED",salary:48000,ownerId:"u2"}
];
const STATUSES=["SAVED","APPLIED","INTERVIEW","OFFER","REJECTED"];
function stats(list){return STATUSES.reduce((a,s)=>(a[s]=list.filter(j=>j.status===s).length,a),{})}
module.exports={jobs,STATUSES,stats,get:()=>jobs,set:v=>jobs=v};
