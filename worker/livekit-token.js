/**
 * NS Study Academy LiveKit token endpoint.
 * Deploy as a SEPARATE Cloudflare Worker; do not merge into ai-help.js.
 * Required secrets/vars: LIVEKIT_API_KEY, LIVEKIT_API_SECRET, LIVEKIT_URL,
 * FIREBASE_API_KEY, FIREBASE_PROJECT_ID, ALLOWED_ORIGIN
 */
const ADMIN_UIDS = ["2dKnFQuJMshXvukyA8pxSNcg0343"];
const DEFAULT_ORIGIN = "https://chauhanniraj3995-stack.github.io";
function b64url(bytes) {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function json(data, status, origin, allowed) {
  const headers = {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Vary":"Origin","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type"};
  if (origin === allowed) headers["Access-Control-Allow-Origin"] = allowed;
  return new Response(JSON.stringify(data), {status, headers});
}
async function verifyFirebaseUser(idToken, env) {
  const response = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(env.FIREBASE_API_KEY), {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({idToken})
  });
  if (!response.ok) throw new Error("लॉगिन की पुष्टि नहीं हो सकी। दोबारा Google लॉगिन करें।");
  const data = await response.json();
  const user = data.users && data.users[0];
  if (!user || !user.localId) throw new Error("Firebase यूजर नहीं मिला।");
  return user.localId;
}
async function teacherIsApproved(uid, idToken, env) {
  if (ADMIN_UIDS.includes(uid)) return true;
  const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(env.FIREBASE_PROJECT_ID) + "/databases/(default)/documents/teacherApprovals/" + encodeURIComponent(uid);
  const response = await fetch(url, {headers:{"Authorization":"Bearer " + idToken}});
  if (!response.ok) return false;
  const doc = await response.json();
  return !!(doc.fields && doc.fields.approved && doc.fields.approved.booleanValue === true);
}
async function signLiveKitToken(uid, room, canPublish, env) {
  const now = Math.floor(Date.now()/1000);
  const header = b64url(new TextEncoder().encode(JSON.stringify({alg:"HS256",typ:"JWT"})));
  const payload = b64url(new TextEncoder().encode(JSON.stringify({
    iss:env.LIVEKIT_API_KEY, sub:uid, nbf:now-5, iat:now, exp:now+3600,
    video:{roomJoin:true,room,canPublish,canSubscribe:true,canPublishData:canPublish}
  })));
  const message = header + "." + payload;
  const key = await crypto.subtle.importKey("raw",new TextEncoder().encode(env.LIVEKIT_API_SECRET),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const signature = await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(message));
  return message + "." + b64url(new Uint8Array(signature));
}
export default {
 async fetch(request,env) {
  const allowed=env.ALLOWED_ORIGIN||DEFAULT_ORIGIN;
  const origin=request.headers.get("Origin")||"";
  if(request.method==="OPTIONS") {
    const headers={"Vary":"Origin","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type"};
    if(origin===allowed) headers["Access-Control-Allow-Origin"]=allowed;
    return new Response(null,{status:204,headers});
  }
  if(origin && origin!==allowed) return json({error:"Origin not allowed"},403,origin,allowed);
  if(request.method!=="POST") return json({error:"Use POST"},405,origin,allowed);
  for(const key of ["LIVEKIT_API_KEY","LIVEKIT_API_SECRET","LIVEKIT_URL","FIREBASE_API_KEY","FIREBASE_PROJECT_ID"])
   if(!env[key]) return json({error:"सर्वर सेटिंग अधूरी है: "+key},503,origin,allowed);
  const auth=request.headers.get("Authorization")||"";
  const idToken=auth.startsWith("Bearer ")?auth.slice(7):"";
  if(!idToken) return json({error:"पहले Google लॉगिन करें।"},401,origin,allowed);
  let body; try{body=await request.json()}catch{return json({error:"गलत अनुरोध।"},400,origin,allowed)}
  const room=typeof body.room==="string"?body.room.trim():"";
  const role=body.role;
  if(!/^[a-zA-Z0-9_-]{3,50}$/.test(room)) return json({error:"Room नाम 3 से 50 अक्षरों का रखें (English अक्षर/अंक/-/_)."},400,origin,allowed);
  if(role!=="host"&&role!=="student") return json({error:"गलत भूमिका।"},400,origin,allowed);
  try {
   const uid=await verifyFirebaseUser(idToken,env);
   if(role==="host" && !(await teacherIsApproved(uid,idToken,env))) return json({error:"Live Class शुरू करने के लिए Admin से शिक्षक मंजूरी जरूरी है।"},403,origin,allowed);
   const token=await signLiveKitToken(uid,room,role==="host",env);
   return json({token,serverUrl:env.LIVEKIT_URL,role,room},200,origin,allowed);
  } catch(error) {
   return json({error:error&&error.message?error.message:"Token नहीं बन पाया।"},401,origin,allowed);
  }
 }
};
