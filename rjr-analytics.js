'use strict';
(function analytics(w,d){
  'use strict';
  const id='G-WWELK2KGRP', key='rjr_analytics_consent_v1', disabled='ga-disable-'+id;
  let choice='', loaded=false, panel, settings;
  const paths=['/','/index.html','/gypsy-safari.html','/canter-safari.html','/hotel-booking.html','/taxi-services.html','/safari-zones.html','/tiger-stories.html','/ranthambore-safari-price.html','/ranthambore-tatkal-safari-booking.html','/ranthambore-current-safari-booking.html','/privacy-policy.html','/terms-and-conditions.html','/cancellation-refund-policy.html'];
  function cleanPage(){return w.location.origin+(paths.includes(w.location.pathname)?w.location.pathname:'/');}
  function cleanRef(){try {const u=new URL(d.referrer);return /^https?:$/.test(u.protocol)?u.origin+'/':'';}catch{return '';}}
  function safeCampaign(){
    const p=new URLSearchParams(w.location.search);
    const source=(p.get('utm_source')||'').toLowerCase(), medium=(p.get('utm_medium')||'').toLowerCase();
    const result={};
    if(['google','google_business_profile','gbp','facebook','instagram','whatsapp','bing','tripadvisor','justdial','threads','youtube','direct'].includes(source))result.campaign_source=source;
    if(['organic','social','referral','email','cpc','paid_social','profile','organic_social','messaging'].includes(medium))result.campaign_medium=medium;
    return result;
  }
  try{choice=w.localStorage.getItem(key)||'';}catch{}
  w[disabled]=choice!=='granted';
  function start(){
    if(loaded||choice!=='granted')return;
    loaded=true;w[disabled]=false;
    w.dataLayer=w.dataLayer||[];
    w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
    w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    w.gtag('js',new Date());
    w.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanPage(),page_referrer:cleanRef(),...safeCampaign(),...(w.location.hostname.endsWith('.netlify.app')?{debug_mode:true}:{})});
    const tag=d.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;tag.referrerPolicy='no-referrer';d.head.appendChild(tag);
  }
  function track(name){
    if(choice!=='granted'||!loaded||!['whatsapp_click','phone_click','generate_lead','booking_enquiry_attempt'].includes(name))return;
    w.gtag('event',name,{send_to:id,page_location:cleanPage(),page_referrer:cleanRef()});
  }
  w.rjrAnalyticsEvent=track;
  function setChoice(value){
    choice=value;try{w.localStorage.setItem(key,value);}catch{}
    w[disabled]=value!=='granted';
    if(value==='granted'){if(loaded)w.gtag('consent','update',{analytics_storage:'granted'});else start();}
    else if(loaded){w.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}
    if(value==='denied'){
      for(const part of d.cookie.split(';')){
        const name=part.split('=')[0].trim();
        if(/^_ga(?:_|$)/.test(name)){
          d.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax';
          d.cookie=name+'=; Max-Age=0; Path=/; Domain='+w.location.hostname+'; SameSite=Lax';
          if(w.location.hostname.endsWith('ranthamborejungleridesafaribooking.in'))d.cookie=name+'=; Max-Age=0; Path=/; Domain=ranthamborejungleridesafaribooking.in; SameSite=Lax';
        }
      }
    }
    if(panel)panel.hidden=true;
    if(settings)settings.focus();
  }
  if(choice==='granted')start();
  d.addEventListener('click',function(e){
    const a=e.target?.closest?.('a[href],button#whatsappFallback');
    if(!a)return;
    if(a.id==='whatsappFallback'){track('whatsapp_click');return;}
    const href=a.getAttribute('href')||'';
    if(/^tel:/i.test(href))track('phone_click');
    else if(/^https:\/\/(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)(?:\/|$)/i.test(href))track('whatsapp_click');
  },true);
  function ui(){
    const style=d.createElement('style');style.textContent='#rjr-analytics-panel[hidden]{display:none!important}#rjr-analytics-panel{position:fixed;bottom:76px;right:12px;width:min(420px,calc(100% - 24px));z-index:10000;background:#fff;color:#142e23;border:1px solid #2f5233;border-radius:12px;padding:14px;box-shadow:0 6px 28px #0003;font:14px/1.45 system-ui,sans-serif;box-sizing:border-box}#rjr-analytics-panel p{margin:0 0 9px}#rjr-analytics-panel button,#rjr-analytics-settings{font:inherit;cursor:pointer;border:1px solid #2f5233;border-radius:6px;padding:8px 12px;background:#fff;color:#142e23}#rjr-analytics-panel button:first-of-type{background:#2f5233;color:#fff}#rjr-analytics-panel a{color:#2f5233;text-decoration:underline}#rjr-analytics-panel button:focus-visible,#rjr-analytics-settings:focus-visible{outline:3px solid #d97706;outline-offset:2px}#rjr-analytics-settings{margin:8px 0}';d.head.appendChild(style);
    panel=d.createElement('section');panel.id='rjr-analytics-panel';panel.setAttribute('aria-label','Optional analytics cookies');panel.hidden=choice==='granted'||choice==='denied';
    panel.innerHTML='<p><strong>Optional analytics cookies</strong></p><p>Help us improve our safari website with Google Analytics. You can decline and still use all booking features. <a href="privacy-policy.html">Privacy Policy</a></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-choice="granted">Accept analytics</button><button type="button" data-choice="denied">Decline</button></div>';
    panel.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setChoice(b.dataset.choice)));
    d.body.appendChild(panel);
    settings=d.createElement('button');settings.type='button';settings.id='rjr-analytics-settings';settings.textContent='Analytics privacy choices';settings.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus();});
    (d.querySelector('footer')||d.body).appendChild(settings);
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',ui,{once:true});else ui();
})(window, document);
