(function(){
var nav=document.querySelector('nav'),b=document.querySelector('.menu-btn');
if(b){
 function set(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')}
 b.addEventListener('click',function(){set(!nav.classList.contains('open'))});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){set(false);b.focus()}});
 nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
}
document.querySelectorAll('.copy').forEach(function(btn){
 btn.addEventListener('click',function(){
  var el=document.getElementById(btn.dataset.target),t=el.textContent.trim(),old=btn.textContent;
  function ok(m){btn.textContent=m;setTimeout(function(){btn.textContent=old},2000)}
  function sel(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);ok('Text markiert')}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){ok('Kopiert')},sel)}else sel();
 });
});
})();
