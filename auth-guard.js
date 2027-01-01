(function(){
  'use strict';
  var config=window.NS_FIREBASE_CONFIG;
  function ready(user){
    document.documentElement.classList.remove('ns-auth-pending');
    window.NS_CURRENT_USER=user?{uid:user.uid,displayName:user.displayName||null}:null;
    window.dispatchEvent(new CustomEvent('ns-auth-ready',{detail:window.NS_CURRENT_USER}));
  }
  if(!config || !config.apiKey || config.apiKey==='PASTE_API_KEY_HERE'){ready(null);return;}
  try {
    if(!window.firebase || !firebase.auth){ready(null);return;}
    if(!firebase.apps.length) firebase.initializeApp(config);
    firebase.auth().onAuthStateChanged(function(user){ready(user);},function(error){
      console.error('NS auth state unavailable',error);ready(null);
    });
    // Public home must remain visible even if Firebase takes time to respond.
    setTimeout(function(){document.documentElement.classList.remove('ns-auth-pending');},5000);
  } catch(e) {
    document.documentElement.classList.remove('ns-auth-pending');
    console.error('NS Study Academy auth initialization failed',e);
  }
})();