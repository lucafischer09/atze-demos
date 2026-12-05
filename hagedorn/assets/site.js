(function(){
var b=document.querySelector('.menubtn'),n=document.getElementById('nav');
function close(){n.classList.remove('open');b.setAttribute('aria-expanded','false')}
if(b&&n){
 b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){close();b.focus()}});
}
document.querySelectorAll('.copy').forEach(function(c){
 c.addEventListener('click',function(){
  var t=document.querySelector(c.dataset.copy),txt=t.textContent.trim(),old=c.textContent;
  function sel(){var r=document.createRange();r.selectNodeContents(t);var s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent='Text markiert'}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){c.textContent='Kopiert'},sel)}else{sel()}
  setTimeout(function(){c.textContent=old},2000);
 });
});
})();
