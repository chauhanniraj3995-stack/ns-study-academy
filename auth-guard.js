(function(){
  'use strict';
  var config=window.NS_FIREBASE_CONFIG;
  if(!config || !config.apiKey || config.apiKey==='PASTE_API_KEY_HERE') return;
  document.documentElement.classList.add('ns-auth-pending');
  try {
    if(!firebase.apps.length) firebase.initializeApp(config);
    var auth=firebase.auth();
    auth.onAuthStateChanged(function(user){
      if(!user){
        var next=location.pathname+location.search+location.hash;
        location.replace('./login.html?next='+encodeURIComponent(next));
        return;
      }
      document.documentElement.classList.remove('ns-auth-pending');
      window.NS_CURRENT_USER={uid:user.uid,email:user.email||null,phoneNumber:user.phoneNumber||null};
      window.dispatchEvent(new CustomEvent('ns-auth-ready',{detail:window.NS_CURRENT_USER}));
    },function(){
      document.documentElement.classList.remove('ns-auth-pending');
    });
  } catch(e) {
    document.documentElement.classList.remove('ns-auth-pending');
    console.error('NS Study Academy auth initialization failed',e);
  }
})();