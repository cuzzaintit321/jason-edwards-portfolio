
(() => {
"use strict";
const form=document.querySelector("form");
if(!form)return;
const out=document.querySelector("#result");
const kind=form.dataset.kind;
const value=id=>document.getElementById(id).value;
const show=x=>{out.textContent=x;};
form.addEventListener("submit",async event=>{
event.preventDefault();
if(kind==="uptime-calculator"){
 const pct=Number(value("percent")),days=Number(value("period"));
 if(!Number.isFinite(pct)||pct<0||pct>100||![1,7,30,365].includes(days)){show("Enter a percentage from 0 to 100.");return;}
 const seconds=Math.round(days*86400*(1-pct/100));
 show("Allowed downtime: "+Math.floor(seconds/86400)+" days, "+Math.floor(seconds%86400/3600)+" hours, "+Math.floor(seconds%3600/60)+" minutes, "+seconds%60+" seconds");
 return;
}
if(kind==="cron-generator"){
 const minute=Number(value("minute")),hour=Number(value("hour")),day=Number(value("weekday")),freq=value("frequency");
 if(!Number.isInteger(minute)||minute<0||minute>59||!Number.isInteger(hour)||hour<0||hour>23||!Number.isInteger(day)||day<0||day>6){show("Enter valid schedule fields.");return;}
 const expression={hourly:minute+" * * * *",daily:minute+" "+hour+" * * *",weekly:minute+" "+hour+" * * "+day}[freq];
 show(expression+"\nMinute · Hour · Day of month · Month · Day of week");return;
}
const button=form.querySelector("button");
button.disabled=true;
show("Checking…");
try{
 const url=new URL(form.dataset.api+"/check");
 url.searchParams.set("kind",kind);
 url.searchParams.set("target",value("target").trim());
 if(kind==="dns-lookup")url.searchParams.set("record",value("record"));
 const response=await fetch(url,{credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(20000)});
 const data=await response.json();
 show(response.ok?JSON.stringify(data,null,2):String(data.detail||"Check unavailable."));
}catch(error){show("The network tool is unavailable or the request timed out. This is not evidence that the target is down.");}
finally{button.disabled=false;}
});
})();
