/* Limited-time offer: 20% off any build, ends Sat Dec 19, 2026 11:59 PM Pacific. Removes itself after the deadline. */
(function(){
  var END=Date.UTC(2026,11,20,7,59,59); // Dec 19 23:59:59 PST
  if(Date.now()>END)return;
  var b=document.body;if(!b)return;
  var bar=document.createElement('div');
  bar.className='lv-offer';bar.setAttribute('role','region');bar.setAttribute('aria-label','Limited time offer');
  bar.innerHTML='<span class="lo-tag">Limited time</span><span><b>20% off</b> any build + <b>first month of care free</b>. Ends Sat, Dec 19.</span><span class="lo-cd" id="lo-cd"></span><a href="/pricing.html">See pricing</a>';
  b.insertBefore(bar,b.firstChild);
  function tick(){
    var ms=END-Date.now();if(ms<=0){bar.remove();return}
    var d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);
    var el=document.getElementById('lo-cd');if(el)el.textContent='Ends in '+d+'d '+h+'h '+m+'m';
  }
  tick();setInterval(tick,30000);
  // pricing page: show the discounted build prices
  var map={'$750':'$600','$1,500':'$1,200','From $2,500':'From $2,000','$3,500 and up':'$2,800 and up'};
  var amts=document.querySelectorAll('.proj .amt');
  if(amts.length){
    amts.forEach(function(a){
      var n=a.firstChild;if(!n||n.nodeType!==3)return;
      var old=n.nodeValue.trim(),neu=map[old];if(!neu)return;
      var s=document.createElement('s');s.textContent=old;
      var w=document.createElement('span');w.className='lv-new';w.textContent=neu;
      a.insertBefore(w,n);a.insertBefore(s,w);a.removeChild(n);
    });
    document.querySelectorAll('.plan').forEach(function(pl){
    if(pl.querySelector('.tagp'))return;
    var sp=document.createElement('span');sp.className='tagp lv-spacer';sp.setAttribute('aria-hidden','true');sp.textContent='Recommended';
    pl.insertBefore(sp,pl.firstChild);
  });
  document.querySelectorAll('.plan .price').forEach(function(p){
    var n=p.firstChild;if(!n||n.nodeType!==3)return;
    var d=document.createElement('div');d.className='lv-first';
    d.innerHTML='<b>First month free</b><span>Then '+n.nodeValue.trim()+' a month. Sign up by Dec 19.</span>';
    p.parentNode.insertBefore(d,p.nextSibling);
  });
    var projs=document.querySelector('.projects');
    if(projs){
      var deal=document.createElement('div');deal.className='lv-deal';
      deal.innerHTML='<p><strong>20% off every build, plus your first month of care free, through Saturday, Dec 19.</strong> The build prices below are already discounted. Your free look and homepage preview stay free.</p><small>Both apply when you say go and pay your deposit by Dec 19. Your first month of care is free, then it bills monthly like normal.</small>';
      projs.parentNode.insertBefore(deal,projs);
    }
  }
})();
