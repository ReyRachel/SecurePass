"use strict";
const $=id=>document.getElementById(id), password=$("password"), generated=$("generated"), length=$("length"), keys=["upper","lower","numbers","symbols"];
const colors=["","#fa7185","#f6b95f","#93d76c","#4fe7bd"];
function refresh(){
 const a=SecurePass.evaluate(password.value);
 $("rating").textContent=a.rating;$("rating").style.color=colors[a.score]||"#9eafc3";
 [...$("meter").children].forEach((el,i)=>el.style.background=i<a.score?colors[a.score]:"#2b394c");
 $("count").innerHTML=a.length+" <small>characters</small>";$("types").innerHTML=a.typeCount+" <small>of 4</small>";
 const checks=[["At least 16 characters",a.length>=16],["Uppercase letters",a.types[0]],["Lowercase letters",a.types[1]],["Numbers",a.types[2]],["Special symbols",a.types[3]],["No obvious common patterns",a.length>0&&!a.patterns]];
 $("checks").replaceChildren(...checks.map(([label,pass])=>{const li=document.createElement("li"),icon=document.createElement("span");icon.className="checkmark";icon.textContent=pass?"✓":"–";icon.setAttribute("aria-label",pass?"Met":"Not met");if(pass)li.className="pass";li.append(icon,document.createTextNode(label));return li}));
 $("recommendation").textContent=!a.length?"Enter a sample password to see personalized suggestions.":a.suggestions.length?a.suggestions.join(" "):"Good length and variety. Use a unique password for each account; this estimate cannot check every possible risk.";
}
function make(){try{generated.value=SecurePass.generate(Number(length.value),keys.filter(k=>$(k).checked));$("generate-status").textContent="New random password generated.";$("copy").disabled=false;$("analyze").disabled=false;}catch(e){generated.value="";$("generate-status").textContent=e.message;$("copy").disabled=true;$("analyze").disabled=true;}}
password.addEventListener("input",refresh);
$("toggle").addEventListener("click",()=>{const visible=password.type==="password";password.type=visible?"text":"password";$("toggle").textContent=visible?"Hide":"Show";$("toggle").setAttribute("aria-label",visible?"Hide password":"Show password");$("toggle").setAttribute("aria-pressed",String(visible))});
document.querySelectorAll("[data-example]").forEach(button=>button.addEventListener("click",()=>{password.value=button.dataset.example;refresh()}));
$("clear").addEventListener("click",()=>{password.value="";refresh();password.focus()});
$("generate").addEventListener("click",make);
length.addEventListener("input",()=>{$("length-value").value=length.value;make()});
keys.forEach(k=>$(k).addEventListener("change",()=>{if(!keys.some(k=>$(k).checked)){$(k).checked=true;$("generate-status").textContent="Keep at least one character type selected.";return}make()}));
$("analyze").addEventListener("click",()=>{password.value=generated.value;refresh();$("checker").scrollIntoView({behavior:"smooth",block:"start"});password.focus({preventScroll:true})});
$("copy").addEventListener("click",async()=>{try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(generated.value);$("generate-status").textContent="Copied to clipboard."}catch{generated.focus();generated.select();$("generate-status").textContent="Password selected. Use your device’s copy command."}});
refresh();make();
