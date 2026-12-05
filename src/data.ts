export interface Company {id:string; name:string; short:string; sector:string; x:number; y:number; revenue:string}
export interface Transaction {id:string;from:string;to:string;amount:number;quarter:string;date:string;type:string;group:number;description:string}
export const companies: Company[]=[
{id:'atlas',name:'Atlas Technologies',short:'AT',sector:'Cloud infrastructure',x:480,y:270,revenue:'12,480,000'},
{id:'meridian',name:'Meridian Ventures',short:'MV',sector:'Capital & advisory',x:235,y:115,revenue:'4,250,000'},
{id:'nova',name:'Nova Systems',short:'NS',sector:'Enterprise software',x:225,y:420,revenue:'6,810,000'},
{id:'vertex',name:'Vertex Analytics',short:'VA',sector:'Data intelligence',x:710,y:115,revenue:'3,960,000'},
{id:'prism',name:'Prism Cloud',short:'PC',sector:'Compute services',x:730,y:420,revenue:'8,320,000'},
{id:'north',name:'Northstar Capital',short:'NC',sector:'Investment management',x:65,y:270,revenue:'9,100,000'},
{id:'orbit',name:'Orbit Digital',short:'OD',sector:'Digital services',x:905,y:270,revenue:'2,720,000'},
{id:'helix',name:'Helix Labs',short:'HL',sector:'Research & development',x:475,y:540,revenue:'1,540,000'}];
export const transactions:Transaction[]=[
{id:'TX-0041',from:'atlas',to:'meridian',amount:1250000,quarter:'Q4',date:'2024-10-03',type:'Services',group:1,description:'Strategic advisory retainer'},
{id:'TX-0042',from:'meridian',to:'nova',amount:1250000,quarter:'Q4',date:'2024-10-07',type:'Licensing',group:1,description:'Enterprise platform licensing'},
{id:'TX-0043',from:'nova',to:'atlas',amount:1250000,quarter:'Q4',date:'2024-10-11',type:'Services',group:1,description:'Cloud infrastructure commitment'},
{id:'TX-0054',from:'atlas',to:'vertex',amount:840000,quarter:'Q4',date:'2024-11-02',type:'Licensing',group:2,description:'Analytics software subscription'},
{id:'TX-0055',from:'vertex',to:'prism',amount:620000,quarter:'Q4',date:'2024-11-09',type:'Infrastructure',group:2,description:'Compute capacity provisioning'},
{id:'TX-0056',from:'prism',to:'atlas',amount:780000,quarter:'Q4',date:'2024-11-16',type:'Services',group:2,description:'Managed infrastructure services'},
{id:'TX-0018',from:'north',to:'meridian',amount:450000,quarter:'Q3',date:'2024-09-18',type:'Funding',group:0,description:'Series A capital contribution'},
{id:'TX-0062',from:'prism',to:'orbit',amount:320000,quarter:'Q4',date:'2024-12-02',type:'Services',group:0,description:'Integration and support'},
{id:'TX-0027',from:'helix',to:'nova',amount:180000,quarter:'Q3',date:'2024-08-23',type:'Licensing',group:0,description:'Research platform license'},
{id:'TX-0068',from:'atlas',to:'helix',amount:240000,quarter:'Q4',date:'2024-12-08',type:'Services',group:0,description:'Applied research services'},
{id:'TX-0030',from:'orbit',to:'vertex',amount:210000,quarter:'Q3',date:'2024-09-06',type:'Licensing',group:0,description:'Data visualization license'}];
export const fixtureRepository={async getCase(){return {companies,transactions}},async getRuns(){return []}};
// Demonstration predictions only. No real model evaluation has been run.
export const illustrativeModels=[{name:'Evidence-aware agent',caught:92.4,removed:3.2,calls:34,time:'48.2s'},{name:'Conservative agent',caught:81.6,removed:1.8,calls:28,time:'39.4s'},{name:'Graph-cycle baseline',caught:100,removed:38.5,calls:1,time:'0.2s'}];
