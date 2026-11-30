(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
if(b&&n){
 function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')}
 b.addEventListener('click',function(){set(!n.classList.contains('open'))});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
 n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
}
document.querySelectorAll('.copy-btn').forEach(function(btn){
 btn.addEventListener('click',function(){
  var t=document.getElementById(btn.dataset.target),txt=t.textContent.trim(),old=btn.textContent;
  function done(m){btn.textContent=m;setTimeout(function(){btn.textContent=old},1800)}
  function sel(){var r=document.createRange();r.selectNodeContents(t);var s=getSelection();s.removeAllRanges();s.addRange(r);done('Text markiert')}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done('Kopiert')},sel)}else sel();
 });
});
})();
