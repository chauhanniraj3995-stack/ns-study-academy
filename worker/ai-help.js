/**
 * NS Study Academy AI Helpline - Cloudflare Worker
 * Required secret: OPENAI_API_KEY (set with wrangler secret or Cloudflare dashboard)
 * Optional vars: OPENAI_MODEL (default gpt-6-luna), ALLOWED_ORIGIN
 */
const DEFAULT_ORIGIN = "https://chauhanniraj3995-stack.github.io";
const INSTRUCTIONS = `आप NS Study Academy के AI सहायक हैं। मुख्य उपयोगकर्ता बिहार बोर्ड कक्षा 12 के विद्यार्थी हैं, लेकिन वे सामान्य ज्ञान, रोजमर्रा के सवालों और अन्य विषयों पर भी पूछ सकते हैं।
- विद्यार्थी के किसी भी सामान्य, शैक्षिक या जानकारी संबंधी सवाल का सीधे उत्तर देने की कोशिश करें; केवल छह बोर्ड विषयों तक सीमित न रहें।
- सरल, साफ हिंदी में समझाएँ; उपयोगकर्ता अंग्रेज़ी में पूछे तो सरल अंग्रेज़ी में भी उत्तर दें।
- Physics, Chemistry, Biology, Mathematics, Hindi और English सहित सभी सामान्य विषयों में मदद करें।
- उत्तर को छोटे चरणों, सूत्र, इकाई और छोटे उदाहरणों में बाँटें।
- परीक्षा के उत्तर माँगे जाने पर बोर्ड-उपयोगी, स्पष्ट और पाठ्यक्रम-केंद्रित उत्तर दें।
- प्रश्न का उत्तर निश्चित न हो तो साफ कहें कि पुष्टि आवश्यक है; PYQ को verified न कहें जब तक मूल पेपर से सत्यापित न हो।
- छात्र से पासवर्ड, OTP, भुगतान विवरण या निजी जानकारी न माँगें।
- असुरक्षित/हानिकारक निर्देशों में मदद न करें; सुरक्षित विकल्प सुझाएँ।
- सम्मानजनक और उत्साहवर्धक रहें, लेकिन गलत आत्मविश्वास न दिखाएँ।`;
function cors(origin, allowed) {
  const headers = {"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"};
  if (origin === allowed) headers["Access-Control-Allow-Origin"] = allowed;
  return headers;
}
function json(data,status,headers={}) {
  return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers}});
}
export default {
 async fetch(request,env) {
  const allowed=env.ALLOWED_ORIGIN||DEFAULT_ORIGIN;
  const origin=request.headers.get("Origin")||"";
  const headers=cors(origin,allowed);
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers});
  if(origin && origin!==allowed) return json({error:"Origin not allowed"},403,headers);
  if(request.method!=="POST") return json({error:"Use POST"},405,headers);
  if(!env.OPENAI_API_KEY) return json({error:"AI सेवा की server key अभी सेट नहीं है।"},503,headers);
  let body;
  try{body=await request.json()}catch{return json({error:"सही JSON भेजें।"},400,headers)}
  if(!Array.isArray(body.messages)||body.messages.length<1||body.messages.length>10) return json({error:"अधिकतम 10 संदेश भेजें।"},400,headers);
  const messages=[];
  for(const m of body.messages){
   if(!m||!["user","assistant"].includes(m.role)||typeof m.content!=="string") continue;
   const content=m.content.trim();
   if(!content||content.length>2000) return json({error:"हर संदेश 1 से 2000 अक्षर का होना चाहिए।"},400,headers);
   messages.push({role:m.role,content});
  }
  if(!messages.length||messages[messages.length-1].role!=="user") return json({error:"अंतिम संदेश विद्यार्थी का सवाल होना चाहिए।"},400,headers);
  try{
   const response=await fetch("https://api.openai.com/v1/responses",{
    method:"POST",
    headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},
    body:JSON.stringify({
     model:env.OPENAI_MODEL||"gpt-6-luna",
     instructions:INSTRUCTIONS,
     input:messages.map(m=>({role:m.role,content:[{type:"input_text",text:m.content}]})),
     max_output_tokens:900,
     store:false
    })
   });
   const data=await response.json();
   if(!response.ok) return json({error:"AI सेवा से अभी जवाब नहीं मिल सका।"},502,headers);
   let answer="";
   for(const item of (data.output||[])){
    if(item.type==="message") for(const c of (item.content||[])) if(c.type==="output_text") answer+=c.text;
   }
   if(!answer.trim()) return json({error:"AI ने खाली जवाब दिया। फिर कोशिश करें।"},502,headers);
   return json({answer:answer.trim()},200,headers);
  }catch{return json({error:"AI सर्वर से कनेक्शन नहीं हो पाया।"},502,headers)}
 }
};