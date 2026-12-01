(function(){
  var stored = null;
  try { stored = localStorage.getItem('wangji-site-lang'); } catch(e) {}
  var lang = stored || (navigator.language && navigator.language.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'zh');
  function apply(next){
    var en = next === 'en';
    document.body.classList.toggle('en', en);
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    var btns = document.querySelectorAll('[data-lang-toggle]');
    for (var i=0;i<btns.length;i++) btns[i].textContent = en ? '中文' : 'EN';
    try { localStorage.setItem('wangji-site-lang', next); } catch(e) {}
  }
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-lang-toggle]');
    if (t){ apply(document.body.classList.contains('en') ? 'zh' : 'en'); }
  });
  apply(lang);
})();
