(() => {
  "use strict";
  const host = "https://www.aptredlight.com";
  const store = "https://apps.apple.com/us/app/aptredlight/id6757103268";
  const heights = [0,120,887,758,728,315,871,728,652,494,700,521,526,416,472];
  const page = (path) => host + path;
  const css = `
    .aptref-home .aptref-section {position:relative}
    .aptref-home .aptref-hit {
      position:absolute!important;display:block!important;box-sizing:border-box!important;min-height:0!important;min-width:0!important;
      z-index:4;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;
      box-shadow:none!important;background:transparent!important;color:transparent!important;
      text-decoration:none!important;appearance:none!important;cursor:pointer;
    }
    .aptref-home .aptref-hit:focus-visible {outline:3px solid #0765c5!important;outline-offset:1px!important;background:rgba(255,255,255,.1)!important}
    .aptref-home .aptref-hit[hidden] {display:none!important}
    .aptref-home .aptref-film {position:absolute;z-index:6;background:#08090b}
    .aptref-home .aptref-film video {display:block!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:contain;background:black}
    .aptref-home .aptref-film button {position:absolute;top:.3em;right:.4em;min-width:28px;min-height:28px;line-height:1;border:1px solid white;color:white;background:#111;padding:0 .35em;border-radius:3px;font:500 1.05rem/1.4 system-ui;cursor:pointer}
    .aptref-home .aptref-film [role="status"] {position:absolute;left:5%;right:5%;top:30%;color:white;text-align:center;font:400 .9rem/1.4 system-ui}
    .aptref-navpop {position:fixed;z-index:2147483640;width:max-content;max-width:calc(100vw - 16px);max-height:70vh;box-sizing:border-box;overflow:auto;padding:5px;background:white;border:1px solid #bbb;border-radius:5px;box-shadow:0 5px 22px #0003;color:#141414;font:500 14px/1.45 Arial,sans-serif}
    .aptref-navpop a {display:block;padding:7px 12px;text-decoration:none;color:#111;font:inherit}
    .aptref-navpop a:focus-visible,.aptref-navpop a:hover {background:#f2f2f2;color:#a00000}
    .aptref-home .aptref-review-crop {position:absolute;z-index:2;pointer-events:none;background-color:white;background-repeat:no-repeat}
  `;
  function run() {
    const root = document.querySelector(".aptref-home");
    if (!root || root.dataset.aptrefNavReady) return;
    root.dataset.aptrefNavReady = "true";
    const style = document.createElement("style");
    style.textContent = css;
    document.head.append(style);
    const section = (n) => root.querySelector(".aptref-section.aptref-h" + String(n).padStart(2,"0") + ":not(.aptref-replaced)");
    function place(node, n, box) {
      const [x,y,w,h] = box;
      Object.assign(node.style, {left: (100*x/1920)+"%", top:(100*y/heights[n])+"%", width:(100*w/1920)+"%", height:(100*h/heights[n])+"%"});
    }
    function hit(n, box, label, action) {
      const region = section(n);
      if (!region) return null;
      const isLink = typeof action === "string";
      const control = document.createElement(isLink ? "a" : "button");
      control.className = "aptref-hit";
      control.setAttribute("aria-label",label);
      if (isLink) {
        control.href = action;
      } else {
        control.type = "button";
        control.addEventListener("click", () => action(control));
      }
      place(control,n,box);
      region.append(control);
      return control;
    }
    let popup = null;
    let opener = null;
    function closeMenu(returnFocus = false) {
      if (!popup) return;
      popup.remove();
      opener.setAttribute("aria-expanded","false");
      opener.removeAttribute("aria-controls");
      if (returnFocus) opener.focus({preventScroll:true});
      opener = null;
      popup = null;
    }
    function positionMenu() {
      if (!popup) return;
      const box = opener.getBoundingClientRect();
      const y = Math.max(4, Math.min(box.bottom, window.innerHeight - popup.offsetHeight - 6));
      const x = Math.max(6, Math.min(box.left, window.innerWidth - popup.offsetWidth - 6));
      Object.assign(popup.style,{left:x+"px",top:y+"px"});
    }
    function menu(box,label,links) {
      const toggle = hit(1,box,label,(button) => {
        if (opener === button) { closeMenu(true); return; }
        closeMenu();
        popup = document.createElement("nav");
        popup.id = "aptref-nav-popup";
        popup.className = "aptref-navpop";
        popup.setAttribute("aria-label",label);
        opener = button;
        button.setAttribute("aria-expanded","true");
        button.setAttribute("aria-controls",popup.id);
        for (const [text,href] of links) {
          const a = document.createElement("a");
          a.textContent = text;
          a.href = href;
          if (href.startsWith("#")) {
            a.addEventListener("click",() => {
              closeMenu();
              // Native fragment navigation runs after click dispatch.
              const target = document.getElementById(href.slice(1));
              if (target) { target.setAttribute("tabindex","-1"); target.focus({preventScroll:true}); }
            });
          }
          popup.append(a);
        }
        document.body.append(popup);
        positionMenu();
        popup.firstElementChild.focus({preventScroll:true});
      });
      if (toggle) toggle.setAttribute("aria-expanded","false");
    }
    document.addEventListener("pointerdown",(e) => {if (popup && !popup.contains(e.target) && e.target !== opener) closeMenu();});
    document.addEventListener("focusin",(e) => {if (popup && !popup.contains(e.target) && e.target !== opener) closeMenu();});
    document.addEventListener("keydown",(e) => {if (popup && e.key === "Escape") {e.preventDefault();closeMenu(true);}});
    window.addEventListener("resize",positionMenu);
    window.addEventListener("scroll",positionMenu,{passive:true});
    const library = page("/product-library.html");
    const guides = page("/guides/");
    const company = page("/company.html");
    const oem = page("/oem-odm.html");
    const solutions = page("/solutions/");
    const reports = page("/certificates.html");
    const panel = page("/solutions/red-light-panels-oem.html");
    const bed = page("/products/red-light-therapy-bed.html");
    hit(1,[183,33,335,56],"APTREDLIGHT home","#h01");
    hit(1,[562,39,60,43],"Home","#h01");
    menu([631,39,119,43],"Products",[["Product categories","#h04"],["Product library",library],["Red therapy light bed",bed],["Panel platforms",panel]]);
    menu([759,39,133,43],"Customized",[["Start your custom journey","#h05"],["One-stop service","#h06"],["OEM and ODM",oem]]);
    menu([902,39,111,43],"Solutions",[["Industry-customized solutions","#h07"],["All solutions",solutions]]);
    menu([1022,39,115,43],"About us",[["About APTREDLIGHT","#h03"],["Our certificates","#h08"],["Shenzhen factory",company]]);
    menu([1144,39,78,43],"Blog",[["Blog","#h10"],["OEM and ODM buyer guides",guides]]);
    hit(1,[1231,39,124,43],"Contact us","#h11");
    menu([1441,39,91,43],"Language",[["English","#h01"],["简体中文",page("/zh-CN/")],["Deutsch",page("/de/")],["Français",page("/fr/")],["Español",page("/es/")]]);
    hit(1,[1531,37,42,45],"Search the product library",library+"#library-search");
    hit(1,[1575,35,130,56],"Get a quote","#h11");

    const filmBox = [960,59,558,422];
    hit(3,filmBox,"Play the factory film",(trigger) => {
      const player = document.createElement("div");
      player.className = "aptref-film";
      place(player,3,filmBox);
      const video = document.createElement("video");
      video.setAttribute("aria-label","Shenzhen factory film");
      video.playsInline = true;
      video.controls = true;
      video.preload = "metadata";
      video.src = root.dataset.factoryFilm || page("/assets/apt-home-h1-h6/media/factory-film.mp4");
      if (root.dataset.factoryCaptions) {
        const track = document.createElement("track");
        track.kind = "captions"; track.srclang = "en"; track.label = "English"; track.src = root.dataset.factoryCaptions;
        video.append(track);
      }
      const stop = document.createElement("button");
      stop.type = "button";
      stop.textContent = "×";
      stop.setAttribute("aria-label","Close the factory film");
      const close = () => {
        video.pause();
        player.remove();
        trigger.hidden = false;
        trigger.focus({preventScroll:true});
      };
      stop.addEventListener("click",close);
      player.addEventListener("keydown",(e) => {if(e.key === "Escape" && !document.fullscreenElement) {e.preventDefault();close();}});
      video.addEventListener("error",() => {
        const status=document.createElement("span");status.setAttribute("role","status");
        status.textContent="The factory film could not be loaded.";player.append(status);
      },{once:true});
      player.append(video,stop); trigger.hidden = true; trigger.after(player);
      stop.focus({preventScroll:true});
      const attempt = video.play();
      if (attempt) attempt.catch(() => { /* Native playback controls remain available. */ });
    });
    hit(3,[388,679,104,37],"Learn more about APTREDLIGHT",company);
    const items = [
      [484,629,"Wearable red light therapy",library],
      [844,987,"Red therapy light bed",bed],
      [1205,1348,"Touch button therapy panel",panel]
    ];
    for (const [left,quote,title,href] of items) {
      hit(4,[left-5,683,113,32],title+" — learn more",href);
      hit(4,[quote-6,683,105,32],title+" — get a quote","#h11");
    }
    hit(5,[279,172,267,40],"Customized light therapy products",oem);

    const reviews = section(9);
    if (reviews) {
      const source = reviews.querySelector("img");
      const boxes = [[404,163,362,248],[782,165,356,244],[1154,165,358,246]];
      const names = ["Sarah M.","Mark T.","Emma L."];
      let offset = 0;
      function shift(step) {
        offset = (offset + step + boxes.length) % boxes.length;
        reviews.querySelectorAll(".aptref-review-crop").forEach((node) => node.remove());
        if (!source || !offset) return;
        boxes.forEach((box,i) => {
          const index=(i+offset)%boxes.length;
          const [x,y,w,h]=boxes[index];
          const card=document.createElement("span");
          card.className="aptref-review-crop";
          card.setAttribute("role","img");card.setAttribute("aria-label","Customer review by "+names[index]);
          place(card,9,box);
          card.style.backgroundImage="url("+JSON.stringify(source.currentSrc || source.src)+")";
          card.style.backgroundSize=(1920/w*100)+"% "+(heights[9]/h*100)+"%";
          card.style.backgroundPosition=(x/(1920-w)*100)+"% "+(y/(heights[9]-h)*100)+"%";
          reviews.append(card);
          // A native text edit belongs to its review when that review changes columns.
          for (const layer of reviews.querySelectorAll(":scope > .aptref-edit-layer")) {
            const lx = parseFloat(layer.style.left) * 1920 / 100;
            const ly = parseFloat(layer.style.top) * heights[9] / 100;
            if (lx < x || lx >= x+w || ly < y || ly >= y+h) continue;
            const copy = layer.cloneNode(true);
            const lw = parseFloat(layer.style.width)*1920/100;
            const lh = parseFloat(layer.style.height)*heights[9]/100;
            Object.assign(copy.style, {
              left:((lx-x)/w*100)+"%",top:((ly-y)/h*100)+"%",
              width:(lw/w*100)+"%",height:(lh/h*100)+"%"
            });
            card.append(copy);
          }
        });
      }
      hit(9,[347,243,46,46],"Previous customer review",() => shift(-1));
      hit(9,[1527,243,46,46],"Next customer review",() => shift(1));
    }
    hit(10,[905,568,112,44],"More news and buyer guides",guides);
    hit(13,[534,232,125,35],"APTREDLIGHT on the App Store",store);
    function footer(x,y,w,label,href) { hit(14,[x,y,w,20],label,href); }
    footer(388,122,105,"Our certificates","#h08");
    footer(388,146,80,"Our factory",company);
    footer(388,194,80,"Factory film","#h03");
    footer(678,219,138,"Red therapy light bed",bed);
    footer(678,243,196,"Portable red light therapy panel",page("/solutions/portable-red-light-oem.html"));
    footer(678,267,165,"Wearable red therapy light",library);
    footer(678,291,139,"LED face beauty mask",page("/solutions/led-mask-oem.html"));
    footer(967,102,163,"APTREDLIGHT on the App Store",store);
    footer(967,173,100,"About us","#h03");
    footer(967,197,105,"Contact us","#h11");
    footer(967,221,140,"Privacy policy",page("/privacy.html"));
    footer(967,245,135,"Customized",oem);
    footer(967,269,135,"Downloads",library);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",run,{once:true}); else run();
})();
