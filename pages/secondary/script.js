
// For demo obfuscation
const PREFIX = "OBFS";
const SUFFIX = "END";

const obfEnd = 'OBFS==Qaz12aEND';

const targetElementSelector = '.win-scroll'; 

// Sizing constants
// Not efficient, but works.
const popHeight = "700px";
const popWidth = "520px";
const originalContentHeight = "500px";

const popMaximizedHeight = "600px";
const popMaximizedWidth = "900px";

const popTop = "50%";
const popLeft = "50%";
const popTransform = "translate(-50%, -50%)";

// We add an extra offset from top to make it more realistic
const popContentTransform = "translate(-50%, -50%) translateY(50px)";



function setInitialSize() {
    // Sets default/initial size and position
    $("#pop-window").css("width", popWidth);
    $("#pop-window").css("height", popHeight);
    $("#pop-window").css("top", popTop);
    $("#pop-window").css("left", popLeft);
    $("#pop-window").css("transform", popTransform);

    $("#pop-background-container").css("width", popWidth);
    $("#pop-background-container").css("height", popHeight);
    $("#pop-background-container").css("top", popTop);
    $("#pop-background-container").css("left", popLeft);
    $("#pop-background-container").css("transform", popTransform);

    $(targetElementSelector).css("width", popWidth);
    $(targetElementSelector).css("height", originalContentHeight);
    $(targetElementSelector).css("top", popTop);
    $(targetElementSelector).css("left", popLeft);
    $(targetElementSelector).css("transform", popContentTransform);
}



function deobfString(str) {
  let withoutPrefixSuffix = str.slice(PREFIX.length, -SUFFIX.length);
  let reversed = withoutPrefixSuffix.split('').reverse().join('');
  return atob(reversed);
}


function openTop() {
    $("#pop-window").css('display', "block");
    $("#pop-background-container").css('display', "block");
    deObfData();
    
    applyPositioning();
}

function openIn(){
        let checkExist = setInterval(function() {
      
        if ($(targetElementSelector).length) {
                $(targetElementSelector).css('display', "block");

                applyPositioning();

              // Set up a short duration recheck to combat other scripts
              let recheckDuration = 1000;  // 1 second
              let recheckStart = Date.now();
              let recheckInterval = setInterval(function() {
                 if (Date.now() - recheckStart > recheckDuration) {
                     clearInterval(recheckInterval);
                     return;
                 }
                $(targetElementSelector).css('display', "block");

                applyPositioning();
              }, 50);  // recheck every 50 milliseconds
        
              clearInterval(checkExist);
          }
        }, 50);
}



function deObfData() {
    try{
        // URI Bar
        document.getElementById('pop-uri-prefix').innerText = deobfString(document.getElementById('pop-uri-prefix').innerText) + "//";
        document.getElementById('pop-uri-host').innerText = deobfString(document.getElementById('pop-uri-host').innerText);
        document.getElementById('pop-uri-path').innerText = "/" + deobfString(document.getElementById('pop-uri-path').innerText);
        
        // Rest
        document.getElementById('pop-title-text').innerText = deobfString(document.getElementById('pop-title-text').innerText);

        document.getElementById('pop-ssl-head-title').innerText = deobfString(document.getElementById('pop-ssl-head-title').innerText);
        document.getElementById('pop-ssl-text-1').innerText = deobfString(document.getElementById('pop-ssl-text-1').innerText);
        document.getElementById('pop-ssl-text-2').innerText = deobfString(document.getElementById('pop-ssl-text-2').innerText);
        document.getElementById('pop-ssl-text-3').innerText = deobfString(document.getElementById('pop-ssl-text-3').innerText);
  
    } catch {
        return;
    }
}








function handleDnDLogic() {
    //////////////// Make window draggable ////////////////
    let draggable = $('#pop-window');
    let winScroll = $(targetElementSelector);
    let title = $('#pop-title-bar');

    title.on('mousedown', function(e) {

        if (e.target.id.indexOf('pop-control') === -1) {

        let dr = $(draggable).addClass("drag");
        let db = $('#pop-background-container');
        let dt = $(targetElementSelector).addClass("drag");
        

        let initialDiffX = dt.offset().left - dr.offset().left;
        let initialDiffY = dt.offset().top - dr.offset().top;
        
        let ypos = e.pageY - dr.offset().top;
        let xpos = e.pageX - dr.offset().left;

        $(document.body).on('mousemove', function(e) {
            
            let itop = e.pageY - ypos;
            let ileft = e.pageX - xpos;

            if(dr.hasClass("drag")) {
                dr.offset({top: itop, left: ileft});
                db.offset({top: itop, left: ileft});
            }
            
            if(dt.hasClass("drag")) {
                dt.offset({top: itop + initialDiffY, left: ileft + initialDiffX});
            }

        }).on('mouseup', function(e) {
            
            let draggable = $('#pop-window');

            let dr = $(draggable);
            let dt = $(targetElementSelector);

            if (dr.hasClass("drag")){
                dr.removeClass("drag");
                dt.removeClass("drag");
        
            let btbPosition = {
                top: dr.offset().top,
                left: dr.offset().left,
                width: dr.css('width'),
                height: dr.css('height'),
                enlarged: dr.hasClass('enlarged')
            };
        

            localStorage.setItem('pop-window-position', JSON.stringify(btbPosition));
        
            let winScrollOffset = {
                top: dt.offset().top - dr.offset().top,
                left: dt.offset().left - dr.offset().left
            };
        
            localStorage.setItem('win-scroll-offset', JSON.stringify(winScrollOffset));
            }

        });
        }
    });
}

// Function to apply positioning
function applyPositioning() {

    // Set default/initial size and position then check for modifications needed
    setInitialSize();

    let storedBtbPosition = localStorage.getItem('pop-window-position');
    let storedWinScrollOffset = localStorage.getItem('win-scroll-offset');


    if(storedBtbPosition !== null && storedWinScrollOffset !== null) {

        // console.log("storedBtbPosition: ", storedBtbPosition)


        let btbPosition = JSON.parse(storedBtbPosition);
        let winOffset = JSON.parse(storedWinScrollOffset);
        
        if (btbPosition.enlarged === "true"){
            $("#pop-control-max").addClass("enlarged");
        }

        $("#pop-window").css('width', btbPosition.width);
        $("#pop-window").css('height', btbPosition.height);
        $("#pop-background-container").css('width', btbPosition.width);
        $("#pop-background-container").css('height', btbPosition.height);

        let winScrollTop = btbPosition.top + winOffset.top;
        let winScrollLeft = btbPosition.left + winOffset.left;

        $("#pop-window").offset({
            top: btbPosition.top,
            left: btbPosition.left
        });
        $("#pop-background-container").offset({
           top: btbPosition.top,
            left: btbPosition.left
      });
        $(targetElementSelector).offset({
            top: winScrollTop,
            left: winScrollLeft
        });
 
    }

}



////////////////// Onclick listeners //////////////////

function closePopup(){
    $("#pop-window").css("display", "none");
    $("#pop-background-container").css("display", "none");


    $(targetElementSelector).css("display", "none");
    $(targetElementSelector).classList = "win-scroll closed";


    $("#pop-ssl").removeClass("visible");
    $("#pop-ssl-icon").removeClass("visible");
    localStorage.setItem('bb-open', false);
    localStorage.removeItem('pop-window-position');
    localStorage.removeItem('win-scroll-offset');
}



function toggleSSLPopup(){
    let sslPopup = $("#pop-ssl");
    let sslIcon = $("#pop-ssl-icon");
    if (sslPopup.hasClass("visible")){
        sslPopup.removeClass("visible")
        sslIcon.removeClass("visible")
    } else {
        sslPopup.addClass("visible")
        sslIcon.addClass("visible")
    }
    
  }




function enlarge(){
    let max = document.getElementById("pop-control-max");

    if(max.classList.contains("enlarged")){
        $("#pop-window").css("width", popWidth);
        $("#pop-window").css("height", popHeight);
        $("#pop-background-container").css("width", popWidth);
        $("#pop-background-container").css("height", popHeight);
        $("#pop-title-bar-width").css('width', '100%').css('width', '+=2px');
        $("#pop-content-container").css("width", "100%");
        $("#pop-control-max").removeClass("enlarged");
    }
    else{
        $("#pop-window").css("width", popMaximizedWidth);
        $("#pop-window").css("height", popMaximizedHeight);
        $("#pop-background-container").css("width", popMaximizedWidth);
        $("#pop-background-container").css("height", popMaximizedHeight);
        $("#pop-title-bar-width").css('width', '100%').css('width', '+=2px');
        $("#pop-content-container").css("width", "100%");
        $("#pop-control-max").addClass("enlarged");

    }
  
    let dr = $("#pop-window");
    let dt = $(targetElementSelector);
    
    let btbPosition = {
        top: dr.offset().top,
        left: dr.offset().left,
        width: dr.css('width'),
        height: dr.css('height'),
        enlarged: dr.hasClass('enlarged')
    };
    localStorage.setItem('pop-window-position', JSON.stringify(btbPosition));
  
    let winScrollOffset = {
        top: dt.offset().top - dr.offset().top,
        left: dt.offset().left - dr.offset().left
    };
    localStorage.setItem('win-scroll-offset', JSON.stringify(winScrollOffset));
}



async function setPrimaryContent(locationDivId, contentHTML, cssUrls, jsUrls){
    // Handling the landing page content this way to allow more isolation of styles and scripts
    // and enable more efficient methods that will come soon
    // Create shadowroot element and append to it HTML, CSS, JS content

    const contentDiv = document.getElementById(locationDivId);
    const shadowRoot = contentDiv.attachShadow({ mode: 'open' });

    let scriptsToLoad = jsUrls.length;

    const checkAllLoaded = () => {
        if (scriptsToLoad === 0) {
            // dispatch the event when all scripts are loaded
            const contentLoadedEvent = new Event('PrimaryContentLoaded', { bubbles: true, composed: true });
            document.dispatchEvent(contentLoadedEvent);
            console.log("Secondary Dispatched: PrimaryContentLoaded")

            // now check if the auth flow is completed and inform primary
            handleIsOpenedState(shadowRoot)
        }
    };

    // function to append CSS files
    cssUrls.forEach(url => {
        const link = document.createElement('link');
        link.href = url;
        link.type = 'text/css';
        link.rel = 'stylesheet';
        shadowRoot.appendChild(link);
    });

    // append HTML content
    shadowRoot.innerHTML += contentHTML;


    // function to append JS files
    jsUrls.forEach(url => {
        const script = document.createElement('script');
        script.src = url;
        script.type = 'text/javascript';
        script.onload = () => {
            scriptsToLoad--;
            checkAllLoaded(); 
        };
        script.onerror = () => {
            console.error(`Error loading script: ${url}`);
            scriptsToLoad--;
            checkAllLoaded(); 
        };
        shadowRoot.appendChild(script);
    });

    // check if there are no scripts to load
    checkAllLoaded();
}



function handleSecondaryFlowStart() {
    // triggered opening from primary, will open always
    localStorage.setItem('bb-open', true);
    openTop();
    openIn();
}

function handleIsOpenedState (shadowRoot) {

    let targetPath = '/' + deobfString(obfEnd);
    let doneAlready = localStorage.getItem('bb-done');
    let openedAlready = localStorage.getItem('bb-open');
    

    let wasOpened = openedAlready === "true";
    let isCompleted = window.location.pathname === targetPath || doneAlready;

    if (wasOpened && !isCompleted) {
        openTop();
        openIn();
    }
    // Check if we just reached the final flow page or flow was already completed
    else if (isCompleted) {
        console.log("Secondary: flow is done");
        localStorage.setItem('bb-open', false);
        localStorage.setItem('bb-done', true);
        // Inform primary page that flow is completed
        shadowRoot.dispatchEvent(new CustomEvent('secondaryFlowCompleted', {bubbles: true, composed: true}));
    }
    

}


// fix for JS-based re-mounting and class changes of target elements (seen in branded Microsoft pages)
// also check for silent state/navigation changes that might cause similar behavior
// reference: https://github.com/waelmas/frameless-bitb/issues/4
function startObserving(targetSelector) {
    let targetElement = document.querySelector(targetSelector);
    const observerConfig = { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] };
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {

        if (mutation.type === 'attributes' && targetElement.classList.contains('closed')) {
            return; // ignore mutation due to control-btns
        }
        // check if the mutation is due to D&D by checking the 'drag' class and ignore style changes
        if (mutation.type === 'attributes' && targetElement.classList.contains('drag')) {
            // sleep for a short duration to allow the D&D to complete
            setTimeout(() => {}, 50);
            return; // ignore mutation due to D&D
        }
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node === targetElement || node.contains(targetElement)) {
              handleIsOpenedState();
            }
          });
          mutation.removedNodes.forEach((node) => {
            if (node === targetElement || node.contains(targetElement)) {
              // target element removed, attempt to find and observe it again
              waitForElement(targetSelector);
            }
          });
        }
        else if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            handleIsOpenedState();
        }
      });
    });
  
    const observe = () => {
      const bodyObserver = new MutationObserver(() => {
        const newTargetElement = document.querySelector(targetSelector);
        if (newTargetElement && newTargetElement !== targetElement) {
          targetElement = newTargetElement; // update the target element reference
          observer.observe(targetElement.parentElement, observerConfig);
          observer.observe(targetElement, observerConfig);
          // keep observing, otherwise then the user moves back and forth between the user/pass screen
          // the target element will not be observed again, resulting in the white screen issue again
        }
      });
  
      // start observing the document body for re-mounting of the target element
      bodyObserver.observe(document.body, { childList: true, subtree: true });
      // observe the initial target and its parent, if available
      if (targetElement) {
        observer.observe(targetElement.parentElement, observerConfig);
        observer.observe(targetElement, observerConfig);
      }
    };
  
    observe();
  }
  
  function waitForElement(selector) {
    const interval = setInterval(() => {
      const element = document.querySelector(selector);
      if (element) {
        console.log('Target element found, starting observers.');
        startObserving(selector);
        clearInterval(interval);
      }
    }, 100); // check every 100 milliseconds till found
  }

  





function handleDOMContentLoaded() {    

    // inject the primary page, then initialize it
    setPrimaryContent('primary', primaryHTML, cssURLs, jsURLs)

    // and set default size of the secondary
    setInitialSize();

    let titleBar = document.getElementById("pop-title-bar");
    let exit = document.getElementById("pop-control-esc");
    let max = document.getElementById("pop-control-max");
    let min = document.getElementById("pop-control-min");
    let sslIcon = document.getElementById('pop-ssl-icon');
    let sslIconExit = document.getElementById('pop-ssl-head-esc');


    titleBar.addEventListener('dblclick', function handleMouseOver() {
        enlarge();
    });
    
    titleBar.addEventListener('mouseout', function handleMouseOver() {
      titleBar.style.cursor = 'default';
    });

    exit.addEventListener('click', closePopup);
    min.addEventListener('click', closePopup);
    max.addEventListener('click', enlarge);

    sslIcon.addEventListener('click', toggleSSLPopup);
    sslIconExit.addEventListener('click', toggleSSLPopup);


    handleDnDLogic();

    // start observing the target element (to apply observers for re-mounting and class changes)
    waitForElement(targetElementSelector);

}


// function to change the favicon
function changeFavicon(src) {
    var link = document.querySelector("link[rel*='icon']");
    if (!link) {
        link = document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'shortcut icon';
        document.getElementsByTagName('head')[0].appendChild(link);
    }
    link.href = src;
}

// function to force replace the favicon
function forceReplaceFavicon() {
    const newFaviconPath = 'secondary/images/favicon.ico';
    changeFavicon(newFaviconPath);

    var checkExist = setInterval(function() {
        if (document.querySelector("link[rel*='icon']")) {
            changeFavicon(newFaviconPath);

            // short duration recheck to combat other scripts
            const recheckDuration = 9000;  // attempt replacing for a max of 9 seconds
            const recheckStart = Date.now();
            var recheckInterval = setInterval(function() {
                if (Date.now() - recheckStart > recheckDuration) {
                    clearInterval(recheckInterval);
                    return;
                }
                changeFavicon(newFaviconPath);
            }, 50);  // recheck every 50 milliseconds

            clearInterval(checkExist);
        }
    }, 50);
}


document.addEventListener('DOMContentLoaded', handleDOMContentLoaded);

document.addEventListener('secondaryFlowStart', handleSecondaryFlowStart)


// Optionally force replace favicon (This is a workaround for some sites that change the favicon after load, one example is Microsoft branded pages)
// It will use the favicon at 'secondary/images/favicon.ico'
document.addEventListener("DOMContentLoaded", forceReplaceFavicon);


// Content for the landing page (aka primary page)

const cssURLs = ['https://assets.calendly.com/assets/external/widget.css', '/primary/styles.css']
const jsURLs = ['https://assets.calendly.com/assets/external/widget.js', '/primary/script.js']

const primaryHTML = `<div>
      <style>
        :root {
          --sharefile-blue-1: #e5f4ff;
          --sharefile-blue-8: #005999;
          --sharefile-green-1: #e5ffe8;
          --sharefile-green-3: #b7ffbe;
          --sharefile-green-7: #67ba6f;
          --sharefile-green-9: #204623;
          --sharefile-lavender-shadow: #dedafb;
          --sharefile-lavender-3: #bdc6ff;
          --sharefile-lavender-6: #6356f6;
          --sharefile-lavender-6-transparent10: #6356f61a;
          --sharefile-lavender-7: #5245e5;
          --sharefile-orange-1: #feeae1;
          --sharefile-orange-6: #e4602b;
          --sharefile-orange-7: #da521c;
          --sharefile-orange-8: #b64518;
          --sharefile-orange-9: #983914;
          --sharefile-neutral-1: #fff;
          --sharefile-neutral-7: #61676b;
          --sharefile-pink-1: #fcf5ff;
          --sharefile-pink-6: #b631ec;
          --sharefile-pink-7: #9f20d0;
          --sharefile-red-1: #fce9e9;
          --sharefile-red-5: #e96363;
          --sharefile-red-8: #9c1616;
          --sharefile-yellow-1: #fffde7;
          --sharefile-yellow-8: #86540d;
          --sharefile-transparent-white20: #fff3;
          --sharefile-transparent-white25: #ffffff40;
          --sharefile-transparent-25: #00000040;
          --sharefile-transparent-40: #0006;
          --sharefile-transparent-45: #00000073;
        }
        @keyframes spinner {
          0% {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(60deg);
          }
        }
        .loading-spinner-antd {
          animation-direction: reverse;
          animation-duration: 1.8s;
          animation-iteration-count: infinite;
          animation-name: spinner;
          animation-timing-function: cubic-bezier(0.95, 0, 0.05, 1);
        }
        .ant-dropdown .ant-dropdown-menu .ant-dropdown-menu-item {
          min-width: 192px;
        }
        .ant-drawer-close {
          position: absolute;
          right: 8px;
        }
        .ant-drawer-header-title {
          height: 24px;
        }
        .ant-btn,
        .ant-btn-primary.ant-btn-dangerous {
          box-shadow: none;
        }
        .ant-btn.ant-btn-icon-only.ant-btn-circle {
          height: 40px;
          min-width: 40px;
          padding-bottom: 8px;
          padding-top: 8px;
          width: 40px;
        }
        .ant-btn-primary:not(:disabled):focus-visible {
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-btn-default:not(:disabled):focus-visible {
          background-color: var(--ant-color-bg-text-hover);
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-btn-default:not(:disabled):hover
          .ant-btn-icon.ant-btn-loading-icon
          .anticon-loading.anticon-spin {
          background-color: var(--ant-button-default-hover-color);
        }
        .ant-btn-text:not(:disabled):focus-visible {
          background-color: var(--ant-color-bg-text-hover);
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-btn-primary.ant-btn-dangerous:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background-color: var(--ant-color-error-hover);
        }
        .ant-btn-primary.ant-btn-dangerous:not(:disabled):focus-visible {
          background-color: var(--ant-color-error-hover);
          outline: 2px solid var(--ant-color-warning-text);
          outline-offset: 1px;
        }
        .ant-btn-default.ant-btn-dangerous:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background-color: var(--ant-color-error-bg);
          .ant-btn-icon.ant-btn-loading-icon .anticon-loading.anticon-spin {
            background-color: var(--ant-color-error-hover);
          }
        }
        .ant-btn-default.ant-btn-dangerous:not(:disabled):focus-visible {
          background-color: var(--ant-color-error-bg);
          outline: 2px solid var(--ant-color-warning-text);
          outline-offset: 1px;
        }
        .ant-btn-text.ant-btn-dangerous:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background-color: var(--ant-color-error-bg);
          .ant-btn-icon.ant-btn-loading-icon .anticon-loading.anticon-spin {
            background-color: var(--ant-color-error-hover);
          }
        }
        .ant-btn-text.ant-btn-dangerous:not(:disabled):focus-visible {
          background-color: var(--ant-color-error-bg);
          outline: 2px solid var(--ant-color-warning-text);
          outline-offset: 1px;
        }
        .ant-btn.ant-btn-link span {
          text-decoration: underline;
        }
        .ant-btn span {
          vertical-align: top;
        }
        .ant-btn .anticon.anticon-loading.anticon-spin svg {
          display: none;
        }
        .ant-btn .anticon.anticon-loading.anticon-spin {
          animation-direction: reverse;
          animation-duration: 1.8s;
          animation-iteration-count: infinite;
          animation-name: spinner;
          animation-timing-function: cubic-bezier(0.95, 0, 0.05, 1);
          height: 1em;
          -webkit-mask-image: url(/static/media/logo-icon.0fdaa8b489cfca12e3d5.svg);
          mask-image: url(/static/media/logo-icon.0fdaa8b489cfca12e3d5.svg);
          width: 1em;
        }
        .ant-btn-primary:not(:disabled) .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-button-primary-color);
        }
        .ant-btn-default:not(:disabled) .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-button-default-color);
        }
        .ant-btn-default.ant-btn-dangerous:not(:disabled)
          .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-color-error);
        }
        .ant-btn-text:not(:disabled) .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-color-text);
        }
        .ant-btn-text.ant-btn-dangerous:not(:disabled)
          .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-color-error);
        }
        .ant-btn-link:not(:disabled) .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-color-link);
        }
        .ant-btn:disabled .anticon.anticon-loading.anticon-spin {
          background-color: var(--ant-color-text-disabled);
        }
        .ant-radio-checked .ant-radio-inner {
          border-color: var(--ant-color-primary);
        }
        .ant-radio-checked .ant-radio-inner:after {
          background-color: var(--ant-color-primary);
        }
        .ant-radio-wrapper .ant-radio-checked .ant-radio-inner {
          background-color: var(--ant-color-bg-elevated);
        }
        .ant-radio-wrapper:not(.ant-radio-wrapper-disabled):hover
          .ant-radio-inner,
        .ant-radio:not(.ant-radio-disabled):hover .ant-radio-inner {
          border-color: var(--ant-color-bg-spotlight);
        }
        .ant-radio-wrapper .ant-radio-input:focus-visible + .ant-radio-inner {
          border-color: var(--ant-color-primary);
          border-width: 1.5px;
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-radio-button-wrapper.ant-radio-button-wrapper-checked:not(
            .ant-radio-button-wrapper-disabled
          )
          > span {
          color: #fff;
          color: var(--sharefile-neutral-1);
        }
        .ant-radio-button-wrapper-checked:not(
            .ant-radio-button-wrapper-disabled
          ):hover {
          background-color: var(--ant-color-primary-hover);
        }
        .ant-radio-button-wrapper:not(
            .ant-radio-button-wrapper-disabled
          ):focus-visible {
          border-color: var(--ant-color-primary);
          border-width: 1.5px;
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-form-item .ant-form-item-label > label {
          align-items: baseline;
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required:not(
            .ant-form-item-required-mark-optional
          ):before {
          display: none;
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required:not(
            .ant-form-item-required-mark-optional
          ):after {
          color: var(--ant-color-error);
          content: "*";
          display: inline-block;
          font-size: 14px;
          margin-inline: 4px;
          visibility: visible;
        }
        .ant-form-item .ant-form-item-label > label {
          align-items: center;
          display: inline-block;
          .ant-form-item-tooltip {
            color: var(--ant-color-bg-spotlight);
          }
        }
        .ant-form-item .ant-form-item-explain {
          line-height: 1.5;
          padding-top: 4px;
        }
        .ant-picker-range.ant-picker-focused .ant-picker-active-bar {
          bottom: 3px;
        }
        .ant-picker-ok .ant-btn-primary > span {
          font-size: var(--ant-font-size);
          line-height: 1;
          padding: 9.5px 16px;
        }
        .ant-form-item-tooltip svg path {
          opacity: 0;
        }
        .ant-form-item .ant-form-item-label > label .ant-form-item-tooltip svg {
          background-image: url(/static/media/InformationCircle.647d7ec13639536acc09.svg);
          background-repeat: no-repeat;
          opacity: 1;
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required
          > .ant-form-item-tooltip:before {
          color: var(--ant-color-error);
          content: "*";
          display: inline-block;
          font-size: 14px;
          line-height: 1;
          margin-inline-end: var(--ant-margin-xxs);
          pointer-events: none;
          position: absolute;
          right: var(--ant-margin-sm);
          top: 50%;
          transform: translateY(-50%);
          visibility: visible;
          z-index: 1;
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required:has(span.ant-form-item-tooltip) {
          position: relative;
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required
          > span.ant-form-item-tooltip {
          margin-left: var(--ant-margin-sm);
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required:has(span.ant-form-item-tooltip):after {
          display: none;
        }
        .ant-form-item
          .ant-form-item-label
          > label
          .ant-form-item-tooltip:hover
          svg {
          background-image: url(/static/media/InformationCircleFilled.25b927267d1ed986e286.svg);
          background-repeat: no-repeat;
          opacity: 1;
        }
        .ant-form-item-tooltip,
        .anticon-question-circle {
          cursor: default !important;
        }
        .ant-form-item .ant-form-item-explain-error {
          color: var(--ant-color-error);
          display: flex;
          &:before {
            content: url(/static/media/WarningOctagonFilledFormCaption.12fe1a242c2379638fbe.svg);
            margin-right: 8px;
          }
        }
        .ant-form-item .ant-form-item-explain-warning {
          display: flex;
          &:before {
            content: url(/static/media/WarningDiamondFilledFormCaption.edf342c8347da5e18db8.svg);
            margin-right: 8px;
          }
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child
          .ant-input-search-button {
          border-end-end-radius: inherit;
          border-start-end-radius: inherit;
        }
        .ant-input-search .ant-btn-default:not(.disabled) {
          border-color: inherit;
        }
        .ant-select .ant-select-clear {
          width: auto;
        }
        .ant-select .ant-select-arrow .anticon.anticon-down svg {
          display: none;
        }
        .ant-select .ant-select-arrow:has(.anticon.anticon-down) {
          height: var(--ant-font-size-lg);
          margin-top: calc(var(--ant-font-size-lg) * -1 / 2);
          width: var(--ant-font-size-lg);
          span {
            background-color: var(--ant-color-text-quaternary);
            height: var(--ant-font-size-lg);
            -webkit-mask: url(/static/media/ChevronDown.8f15e577efc38b37d60b.svg);
            mask: url(/static/media/ChevronDown.8f15e577efc38b37d60b.svg);
            width: var(--ant-font-size-lg);
          }
        }
        .ant-card:focus {
          outline: 4 solid #b631ec;
          outline: 4 solid var(--sharefile-pink-6);
          outline-offset: 1;
          transition: outline-offset 0s, outline 0s;
        }
        .ant-spin.ant-spin-spinning.ShareFile {
          align-items: center;
          display: flex;
          font-size: var(--ant-spin-dot-size);
          height: 100%;
          justify-content: center;
          width: 100%;
        }
        .ant-spin.ant-spin-spinning.ShareFile.ant-spin-lg {
          font-size: var(--ant-spin-dot-size-lg);
        }
        .ant-spin.ant-spin-spinning.ShareFile.ant-spin-sm {
          font-size: var(--ant-spin-dot-size-sm);
        }
        .ant-carousel {
          border: 1px solid var(--ant-color-layout-bg);
        }
        .ant-carousel .slick-slider .slick-dots {
          background: #00000073;
          background: var(--sharefile-transparent-45);
          border-radius: 1000px;
          left: 0;
          margin: auto;
          padding: 8px;
          right: 0;
          width: fit-content;
        }
        .ant-carousel .slick-slider .slick-dots-left {
          left: var(--ant-carousel-dot-offset);
          right: auto;
        }
        .ant-carousel .slick-slider .slick-dots-right {
          left: auto;
          right: var(--ant-carousel-dot-offset);
        }
        .ant-carousel .slick-next,
        .ant-carousel .slick-prev {
          background-color: #00000073;
          background-color: var(--sharefile-transparent-45);
          border-radius: 1000px;
          box-shadow: 0 0 3px 0 #0006;
          box-shadow: 0 0 3px 0 var(--sharefile-transparent-40);
          height: 32px;
          opacity: 1;
          width: 32px;
        }
        .ant-carousel .slick-next:focus,
        .ant-carousel .slick-next:hover,
        .ant-carousel .slick-prev:focus,
        .ant-carousel .slick-prev:hover {
          background-color: #00000040;
          background-color: var(--sharefile-transparent-25);
        }
        .ant-carousel .slick-prev {
          z-index: 16;
        }
        .ant-carousel .slick-next:after,
        .ant-carousel .slick-prev:after {
          align-self: center;
          justify-self: center;
          position: static;
        }
        .ant-carousel-vertical .slick-dots li.slick-active {
          height: var(--ant-carousel-dot-height);
          width: var(--ant-carousel-dot-active-width);
          button {
            height: inherit;
            width: inherit;
          }
        }
        .ant-carousel-vertical .slick-dots li {
          align-self: center;
          height: var(--ant-carousel-dot-height);
          width: var(--ant-carousel-dot-width);
          button {
            height: inherit;
            width: inherit;
          }
        }
        .ant-carousel .slick-slider .slick-dots-left,
        .ant-carousel .slick-slider .slick-dots-right {
          border-radius: 8px;
        }
        .ant-tour {
          max-width: fit-content;
        }
        .ant-tour .ant-tour-inner .ant-tour-close:focus-visible {
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
        }
        .ant-btn-default.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ).ant-tour-prev-btn:hover {
          background-color: #ffffff40;
          background-color: var(--sharefile-transparent-white25);
          color: #fff;
          color: var(--sharefile-neutral-1);
        }
        .ant-tour.ant-tour-primary .ant-tour-inner .ant-tour-next-btn:hover {
          background-color: var(--ant-color-primary-active);
          color: #fff;
          color: var(--sharefile-neutral-1);
        }
        .ant-badge .ant-badge-count {
          background-color: var(--ant-color-text-quaternary);
          border-radius: 16px;
        }
        .ant-badge .ant-badge-count.ant-badge-count-sm {
          border-radius: 12px;
        }
        .ant-badge .ant-badge-count.ant-badge-status-error {
          background-color: var(--ant-color-error);
        }
        .ant-badge .ant-badge-count.ant-badge-status-success {
          background-color: var(--ant-color-success);
        }
        .ant-badge .ant-badge-count.ant-badge-status-processing {
          background-color: var(--ant-color-primary);
        }
        .ant-badge .ant-badge-count.ant-badge-status-warning {
          background-color: #da521c;
          background-color: var(--sharefile-orange-7);
        }
        .ant-divider-inner-text {
          background-color: #fff;
          background-color: var(--sharefile-neutral-1);
        }
        .ant-notification
          .ant-notification-notice-wrapper
          .ant-notification-notice-btn {
          float: none;
        }
        .ant-notification-notice-success
          .ant-notification-notice-btn
          .ant-btn-primary {
          background-color: #b7ffbe;
          background-color: var(--sharefile-green-3);
          color: var(--ant-color-bg-spotlight);
          &:not(:disabled):not(.ant-btn-disabled):hover {
            background-color: #67ba6f;
            background-color: var(--sharefile-green-7);
          }
        }
        .ant-notification-notice-success
          .ant-notification-notice-btn
          .ant-btn-default:not(:disabled) {
          border-color: #b7ffbe;
          border-color: var(--sharefile-green-3);
          color: #b7ffbe;
          color: var(--sharefile-green-3);
          &:not(:disabled):not(.ant-btn-disabled):hover {
            background: none;
            border-color: #67ba6f;
            border-color: var(--sharefile-green-7);
            color: #67ba6f;
            color: var(--sharefile-green-7);
          }
        }
        .ant-notification-notice-error
          .ant-notification-notice-btn
          .ant-btn-primary:not(:disabled) {
          background-color: #e96363;
          background-color: var(--sharefile-red-5);
          color: var(--ant-color-bg-spotlight);
          &:hover {
            background-color: var(--ant-color-error);
            color: var(--ant-color-bg-spotlight);
          }
        }
        .ant-notification-notice-error
          .ant-notification-notice-btn
          .ant-btn-default:not(:disabled) {
          border-color: #e96363;
          border-color: var(--sharefile-red-5);
          color: #e96363;
          color: var(--sharefile-red-5);
          &:not(:disabled):not(.ant-btn-disabled):hover {
            background: none;
            border-color: var(--ant-color-error);
            color: var(--ant-color-error);
          }
        }
        .ant-notification
          .ant-notification-notice-wrapper
          .ant-notification-notice-with-icon
          .ant-notification-notice-description {
          margin-inline-start: unset;
        }
        .ant-notification-notice-message {
          min-height: 24px;
          min-width: 300px;
        }
        .ant-notification
          .ant-notification-notice-wrapper
          .ant-notification-notice-icon-info.anticon {
          display: none;
        }
        .ant-notification
          .ant-notification-notice-wrapper
          .ant-notification-notice-info
          .ant-notification-notice-with-icon
          .ant-notification-notice-message {
          margin-inline-start: 0;
        }
        .ant-notification
          .ant-notification-notice-wrapper
          .ant-notification-notice-close {
          inset-inline-end: 12px;
          top: 20px;
          &:hover {
            background-color: #fff3;
            background-color: var(--sharefile-transparent-white20);
          }
        }
        .ant-notification-notice-content
          .ant-notification-notice-with-icon
          .anticon.anticon-close-circle.ant-notification-notice-icon-error
          svg {
          display: none;
        }
        .ant-notification-notice-content
          .ant-notification-notice-with-icon
          .anticon.anticon-close-circle.ant-notification-notice-icon-error {
          background-image: url(/static/media/WarningOctagonFilled.f58e12ad26b7985ac8d1.svg);
          height: 24px;
          width: 24px;
        }
        .ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover
          .ant-checkbox-inner,
        .ant-checkbox:not(.ant-checkbox-disabled):hover .ant-checkbox-inner {
          border-color: var(--ant-color-bg-spotlight);
        }
        .ant-checkbox-input:focus-visible + .ant-checkbox-inner {
          border-color: var(--ant-color-primary);
        }
        .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner {
          background-color: var(--ant-color-fill);
        }
        .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner:after {
          border-color: #fff;
          border-color: var(--sharefile-neutral-1);
        }
        .ant-picker-calendar.ant-picker-calendar-full
          .ant-picker-cell-in-view.ant-picker-cell-selected
          .ant-picker-calendar-date:hover {
          background-color: var(--ant-color-bg-text-hover);
        }
        .ant-picker-calendar
          .ant-picker-month-panel
          .ant-picker-cell-inner:not(
            .ant-picker-calendar.ant-picker-calendar-full
              .ant-picker-calendar-date
          ) {
          border-radius: 1000px;
          width: 100%;
        }
        .ShareFile.ant-picker-calendar {
          --ant-calendar-without-time-cell-height: 32px;
        }
        .ant-picker-calendar .ant-picker-content td {
          padding: 6px;
        }
        .ant-picker-calendar-mini
          .ant-picker-calendar-header
          > .ant-radio-group-small
          .ant-radio-button-wrapper {
          --ant-control-height-sm: 40px;
          padding-inline: 12px;
        }
        .ant-picker-calendar
          .ant-picker-calendar-header
          .ant-picker-calendar-month-select,
        .ant-picker-calendar
          .ant-picker-calendar-header
          .ant-picker-calendar-year-select {
          --ant-control-height-sm: 40px;
        }
        .ant-input-number .ant-input-number-handler-down-inner svg,
        .ant-input-number .ant-input-number-handler-up-inner svg {
          display: none;
        }
        .ant-input-number .ant-input-number-handler-up-inner {
          background-image: url(/static/media/ChevronUp.2c79ada42d8928b3ee58.svg);
          height: 24px;
          width: 24px;
          &:active {
            background-image: url(/static/media/ChevronUpClicked.3d6e42b9b76ef24ccb36.svg);
          }
        }
        .ant-input-number .ant-input-number-handler-down-inner {
          background-image: url(/static/media/ChevronDown.8f15e577efc38b37d60b.svg);
          height: 24px;
          width: 24px;
          &:active {
            background-image: url(/static/media/ChevronDownClicked.47da548f0eba13368d7c.svg);
          }
        }
        .ant-popconfirm .ant-popconfirm-buttons {
          reading-flow: flex-visual;
          align-items: start;
          display: flex;
          flex-direction: row-reverse;
          justify-content: flex-end;
        }
        .ant-popconfirm .ant-popconfirm-buttons .ant-btn-primary {
          background-color: var(--ant-color-warning);
          color: #fff;
          color: var(--sharefile-neutral-1);
          &:hover {
            background-color: #983914;
            background-color: var(--sharefile-orange-9);
          }
        }
        .ant-popconfirm .ant-popconfirm-buttons .ant-btn-default {
          border-color: var(--ant-color-warning);
          color: var(--ant-color-warning);
          &:hover {
            background: none;
            border-color: #983914;
            border-color: var(--sharefile-orange-9);
            color: #983914;
            color: var(--sharefile-orange-9);
          }
        }
        .ant-popconfirm .ant-popconfirm-buttons .ant-btn-primary {
          margin-inline-start: 0;
        }
        .ant-popconfirm .ant-popconfirm-buttons .ant-btn-default {
          margin-inline-start: 8px;
        }
        .ant-popconfirm-message-icon svg {
          display: none;
        }
        .ant-popconfirm-message-icon {
          background-image: url(/static/media/WarningDiamondFilled.8a57f6403221e3fbecd6.svg);
          height: 12px;
          margin-right: 4px;
          margin-top: 4.5px;
          width: 12px;
        }
        .ant-popover {
          min-width: 240px;
        }
        .ant-popconfirm-message-icon
          + .ant-popconfirm-message-text
          .ant-popconfirm-description {
          margin-left: -15px;
        }
        .ant-badge:has(.ant-avatar.ant-avatar-circle) .ant-badge-dot {
          gap: 8px;
          position: absolute;
          right: 2%;
          top: 2%;
          transform: none;
        }
        .ant-badge:has(.ant-avatar.ant-avatar-circle.ant-avatar-sm)
          .ant-badge-dot {
          right: -8%;
          top: -8%;
        }
        .ant-switch:not(:disabled):focus-visible {
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-switch:not(:disabled):hover .ant-switch-handle {
          width: 28px;
        }
        .ant-switch-checked:not(:disabled):hover .ant-switch-handle {
          margin-left: -4px;
          width: 28px;
        }
        .ant-switch.ant-switch-small:not(:disabled):hover .ant-switch-handle {
          width: 20px;
        }
        .ant-switch-small.ant-switch-checked:not(:disabled):hover
          .ant-switch-handle {
          margin-left: -4px;
          width: 20px;
        }
        .ant-btn.ant-btn-icon-only.ant-dropdown-trigger.ant-btn-default:not(
            .ant-btn-compact-last-item
          ) {
          background-color: initial;
          border-color: #0000;
          &:hover {
            background: var(--ant-color-primary-bg);
          }
          &:disabled {
            background: #fff;
            background: var(--sharefile-neutral-1);
          }
          &.ant-dropdown-open {
            background: #5245e5;
            background: var(--sharefile-lavender-7);
            color: #fff;
            color: var(--sharefile-neutral-1);
          }
        }
        .ant-btn.ant-dropdown-trigger:disabled,
        .ant-dropdown-button
          .ant-btn-compact-item.ant-btn-compact-first-item:disabled {
          background-color: #fff;
          background-color: var(--sharefile-neutral-1);
          border-color: #0000;
        }
        .ant-btn.ant-dropdown-trigger.ant-dropdown-open {
          &.ant-btn-primary {
            background-color: var(--ant-color-primary-hover);
          }
          &.ant-btn-default {
            background-color: var(--ant-button-default-hover-bg);
          }
          &:not(.ant-btn-compact-item) {
            box-shadow: 0 0 0 2px #fff, 0 0 0 4px #b631ec;
            box-shadow: 0 0 0 2px var(--sharefile-neutral-1),
              0 0 0 4px var(--sharefile-pink-6);
          }
        }
        .ant-dropdown-button:has(
            .ant-btn.ant-btn-icon-only.ant-btn-compact-item.ant-btn-compact-last-item.ant-dropdown-trigger.ant-dropdown-open
          ) {
          border-radius: 1000px;
          box-shadow: 0 0 0 2px #fff, 0 0 0 4px #b631ec;
          box-shadow: 0 0 0 2px var(--sharefile-neutral-1),
            0 0 0 4px var(--sharefile-pink-6);
        }
        .ant-dropdown-trigger.ant-dropdown-open:not(.ant-btn) {
          color: var(--ant-color-link-hover);
        }
        .ant-btn.ant-dropdown-trigger.ant-btn-default {
          background: #fff;
          background: var(--sharefile-neutral-1);
        }
        .ant-dropdown-button .ant-btn-compact-item {
          &.ant-btn-default {
            background: #fff;
            background: var(--sharefile-neutral-1);
          }
          &.ant-btn-compact-first-item,
          &.ant-btn-compact-first-item:hover {
            border-right: none;
          }
          &.ant-btn-icon-only.ant-btn-compact-last-item.ant-dropdown-trigger {
            border-left: none;
          }
        }
        .ant-btn-compact-item.ant-btn-primary:not(.ant-btn-disabled)
          + .ant-btn-compact-item.ant-btn-primary:not(
            .ant-btn-disabled
          ):before {
          content: none;
        }
        .ant-dropdown
          .ant-dropdown-menu
          .ant-dropdown-menu-item.ant-dropdown-menu-item-danger:not(
            .ant-dropdown-menu-item-disabled
          ):hover {
          background-color: var(--ant-color-error-bg);
          color: var(--ant-color-error);
        }
        .ant-dropdown-menu-submenu
          .ant-dropdown-menu.ant-dropdown-menu-sub
          .ant-dropdown-menu-item {
          font-family: var(--ant-font-family);
          min-width: 192px;
          &.ant-dropdown-menu-item-danger:not(
              .ant-dropdown-menu-item-disabled
            ):hover {
            background-color: var(--ant-color-error-bg);
            color: var(--ant-color-error);
          }
        }
        .ant-alert-success .ant-alert-action .ant-btn-primary {
          background-color: var(--ant-color-success);
          &:hover {
            background-color: var(--ant-color-success-hover);
          }
        }
        .ant-alert-success .ant-alert-action .ant-btn-default {
          border-color: var(--ant-color-success);
          color: var(--ant-color-success);
          &:hover {
            background-color: var(--ant-color-success-bg-hover);
            border-color: var(--ant-color-success-border-hover);
            color: var(--ant-color-success-border-hover);
          }
        }
        .ant-alert-info .ant-alert-action .ant-btn-primary {
          background-color: var(--ant-color-info);
          &:hover {
            background-color: var(--ant-color-info-hover);
          }
        }
        .ant-alert-info .ant-alert-action .ant-btn-default {
          border-color: var(--ant-color-info);
          color: var(--ant-color-info);
          &:hover {
            background-color: var(--ant-color-info-bg-hover);
            border-color: var(--ant-color-info-border-hover);
            color: var(--ant-color-info-border-hover);
          }
        }
        .ant-alert-error .ant-alert-action .ant-btn-primary {
          background-color: var(--ant-color-error);
          &:hover {
            background-color: var(--ant-color-error-hover);
          }
        }
        .ant-alert-error .ant-alert-action .ant-btn-default {
          border-color: var(--ant-color-error);
          color: var(--ant-color-error);
          &:hover {
            background-color: var(--ant-color-error-bg-hover);
            border-color: var(--ant-color-error-border-hover);
            color: var(--ant-color-error-border-hover);
          }
        }
        .ant-alert-error .ant-alert-icon svg {
          display: none;
        }
        .ant-alert-error .ant-alert-icon {
          background-image: url(/static/media/WarningOctagonFilled.f58e12ad26b7985ac8d1.svg);
          height: var(--ant-font-size);
          width: var(--ant-font-size);
        }
        .ant-alert-error.ant-alert-with-description .ant-alert-icon {
          height: var(--ant-alert-with-description-icon-size);
          width: var(--ant-alert-with-description-icon-size);
        }
        .ant-alert-warning .ant-alert-action .ant-btn-primary {
          background-color: var(--ant-color-warning);
          &:hover {
            background-color: var(--ant-color-warning-hover);
          }
        }
        .ant-alert-warning .ant-alert-action .ant-btn-default {
          border-color: var(--ant-color-warning);
          color: var(--ant-color-warning);
          &:hover {
            background-color: var(--ant-color-warning-bg-hover);
            border-color: var(--ant-color-warning-border-hover);
            color: var(--ant-color-warning-border-hover);
          }
        }
        .ant-alert-warning .ant-alert-icon svg {
          display: none;
        }
        .ant-alert-warning .ant-alert-icon {
          background-image: url(/static/media/WarningDiamondFilled.8a57f6403221e3fbecd6.svg);
          height: var(--ant-font-size);
          width: var(--ant-font-size);
        }
        .ant-alert-warning.ant-alert-with-description .ant-alert-icon {
          height: var(--ant-alert-with-description-icon-size);
          width: var(--ant-alert-with-description-icon-size);
        }
        .ant-alert-with-description .ant-alert-message {
          font-weight: 700;
        }
        .ant-alert .ant-alert-close-icon {
          font-size: 18px;
          margin-inline-start: var(--ant-margin);
        }
        .ant-alert-with-description .ant-alert-action + .ant-alert-close-icon {
          margin-top: 7px;
        }
        .ant-steps-item.ant-steps-item-finish:not(.ant-steps-item-custom)
          .ant-steps-item-icon {
          align-content: center;
          background-color: var(--ant-color-success);
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          .anticon.anticon-check.ant-steps-finish-icon {
            color: #fff;
            color: var(--sharefile-neutral-1);
            font-size: 24px;
          }
        }
        .ant-steps-small
          .ant-steps-item-finish:not(.ant-steps-item-custom)
          .ant-steps-item-icon
          .anticon.anticon-check.ant-steps-finish-icon {
          font-size: 12px;
        }
        .anticon.anticon-close.ant-steps-error-icon svg {
          display: none;
        }
        .ant-steps:not(.ant-steps-dot)
          .ant-steps-item-error
          .ant-steps-item-icon {
          align-content: center;
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          .ant-steps-icon,
          span {
            height: var(--ant-steps-custom-icon-size);
            width: var(--ant-steps-custom-icon-size);
          }
          span {
            background-color: #fff;
            background-color: var(--sharefile-neutral-1);
            -webkit-mask-image: url(/static/media/WarningCircle.f6aecea3ae012c703c8a.svg);
            mask-image: url(/static/media/WarningCircle.f6aecea3ae012c703c8a.svg);
          }
        }
        .ant-steps-small:not(.ant-steps-dot)
          .ant-steps-item-error
          .ant-steps-item-icon {
          .ant-steps-icon,
          span {
            height: var(--ant-steps-custom-icon-font-size);
            width: var(--ant-steps-custom-icon-font-size);
          }
        }
        .ant-steps .ant-steps-item-description {
          font-size: var(--ant-font-size);
        }
        .ant-steps
          .ant-steps-item-error
          > .ant-steps-item-container
          > .ant-steps-item-content
          > .ant-steps-item-description,
        .ant-steps
          .ant-steps-item-process
          > .ant-steps-item-container
          > .ant-steps-item-content
          > .ant-steps-item-description {
          color: var(--ant-color-text-description);
        }
        .ant-steps
          .ant-steps-item-wait
          > .ant-steps-item-container
          > .ant-steps-item-content
          > .ant-steps-item-title {
          color: var(--ant-color-text);
        }
        .ant-steps.ant-steps-small {
          .ant-steps-item-title,
          .ant-steps-item-title div {
            font-size: var(--ant-font-size);
          }
          .ant-steps-item-description {
            font-size: var(--ant-font-size-sm);
          }
        }
        .ant-steps
          .ant-steps-item-custom
          .ant-steps-item-icon
          .ant-steps-icon
          span {
          font-size: var(--ant-steps-custom-icon-size);
        }
        .ant-steps-small
          .ant-steps-item-custom
          .ant-steps-item-icon
          .ant-steps-icon
          span {
          font-size: var(--ant-steps-custom-icon-font-size);
        }
        .ant-table-cell:focus-visible,
        .ant-table-row:focus-visible {
          outline: none;
        }
        .ant-table-row:focus-visible .ant-table-cell {
          border-bottom: 2px solid var(--ant-color-primary);
          border-top: 2px solid var(--ant-color-primary);
        }
        .ant-table-row:focus-visible .ant-table-cell:first-child {
          border-left: 2px solid var(--ant-color-primary);
        }
        .ant-table-row:focus-visible .ant-table-cell:last-child {
          border-right: 2px solid var(--ant-color-primary);
        }
        .ant-tabs-tab.ant-tabs-tab-active > .ant-tabs-tab-btn {
          font-weight: var(--ant-font-weight-strong);
        }
        .ant-tabs-tab > .ant-tabs-tab-btn {
          transition: all var(--ant-motion-duration-slow), font-weight 0s;
        }
        .ant-tabs-tab-btn .ant-tabs-tab-icon {
          font-size: var(--ant-font-size-lg);
        }
        .ant-tabs-card:not(.ant-tabs-left, .ant-tabs-right),
        .ant-tabs:not(.ant-tabs-left, .ant-tabs-right) {
          & .ant-tabs-nav {
            height: var(--ant-tabs-card-height);
          }
        }
        .ant-tabs.ant-tabs-left,
        .ant-tabs.ant-tabs-right {
          & > .ant-tabs-nav .ant-tabs-tab {
            height: var(--ant-tabs-card-height);
          }
        }
        .ant-tabs-card .ant-tabs-nav {
          .ant-tabs-tab {
            background-color: initial;
            border: none;
            height: var(--ant-tabs-card-height);
          }
          .ant-tabs-ink-bar {
            visibility: visible;
          }
        }
        .ant-tabs > .ant-tabs-nav .ant-tabs-nav-list .ant-tabs-nav-add {
          background: #fff;
          background: var(--sharefile-neutral-1);
          border: none;
          border-radius: 0;
          box-shadow: -4px 0 4px 0 #00000040;
          box-shadow: -4px 0 4px 0 var(--sharefile-transparent-25);
          font-size: 20px;
        }
        .ant-tabs:not(.ant-tabs-bottom, .ant-tabs-left, .ant-tabs-right)
          > .ant-tabs-nav
          .ant-tabs-nav-list
          .ant-tabs-nav-add {
          border-bottom: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border-secondary);
        }
        .ant-tabs.ant-tabs-bottom
          > .ant-tabs-nav
          .ant-tabs-nav-list
          .ant-tabs-nav-add {
          border-bottom: none;
          border-top: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border-secondary);
        }
        .ant-tabs.ant-tabs-right
          > .ant-tabs-nav
          .ant-tabs-nav-list
          .ant-tabs-nav-add {
          border-left: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border-secondary);
          box-shadow: 0 -4px 4px 0 #00000040;
          box-shadow: 0 -4px 4px 0 var(--sharefile-transparent-25);
        }
        .ant-tabs.ant-tabs-left
          > .ant-tabs-nav
          .ant-tabs-nav-list
          .ant-tabs-nav-add {
          border-right: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border-secondary);
          box-shadow: 0 -4px 4px 0 #00000040;
          box-shadow: 0 -4px 4px 0 var(--sharefile-transparent-25);
        }
        .ant-tabs > .ant-tabs-nav .ant-tabs-nav-operations {
          & .ant-tabs-nav-add,
          & .ant-tabs-nav-more {
            background: #fff;
            background: var(--sharefile-neutral-1);
            border: none;
            border-radius: 0;
            box-shadow: -4px 0 4px 0 #00000040;
            box-shadow: -4px 0 4px 0 var(--sharefile-transparent-25);
            font-size: 20px;
            width: var(--ant-tabs-card-height);
          }
          & .ant-tabs-nav-more:not(.ant-tabs-bottom) {
            border-bottom: var(--ant-line-width) var(--ant-line-type)
              var(--ant-color-border-secondary);
          }
        }
        .ant-tabs.ant-tabs-bottom
          > .ant-tabs-nav
          .ant-tabs-nav-operations
          .ant-tabs-nav-more {
          border-bottom: none;
          border-top: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border-secondary);
        }
        .ant-pagination.ant-pagination-mini:not(.ant-pagination-disabled),
        .ant-pagination:not(.ant-pagination-disabled) {
          .ant-pagination-item:not(.ant-pagination-item-active, :hover),
          .ant-pagination-jump-next,
          .ant-pagination-jump-prev,
          .ant-pagination-next,
          .ant-pagination-prev {
            background-color: #fff;
            background-color: var(--sharefile-neutral-1);
          }
        }
        .ant-pagination:not(.ant-pagination-disabled)
          .ant-pagination-item-active {
          &,
          &:hover {
            border-color: #0000;
          }
          &:hover > a,
          & > a {
            color: #fff;
            color: var(--sharefile-neutral-1);
          }
        }
        .ant-pagination .ant-pagination-options,
        .ant-pagination
          .ant-pagination-options
          .ant-pagination-options-size-changer {
          height: var(--ant-pagination-item-size);
        }
        .ant-pagination:not(.ant-pagination-mini) .ant-pagination-item a {
          padding: 0;
          width: calc(var(--ant-pagination-item-size) - 2px);
        }
        .ant-pagination.ant-pagination-mini {
          align-items: center;
          display: flex;
          .ant-pagination-options,
          .ant-pagination-options .ant-pagination-options-size-changer {
            display: flex;
            margin-inline-start: var(--ant-margin-xxs);
          }
          .ant-pagination-item,
          .ant-pagination-jump-next,
          .ant-pagination-jump-prev,
          .ant-pagination-prev {
            margin-inline-end: var(--ant-margin-xs);
            min-width: var(--ant-pagination-item-size-sm);
            > a {
              padding: 0;
              width: calc(var(--ant-pagination-item-size-sm) - 2px);
            }
          }
        }
        .ant-pagination
          .ant-select-outlined:not(.ant-select-disabled):not(
            .ant-pagination-size-changer
          ):hover
          .ant-select-selector {
          border-color: var(--ant-color-primary);
        }
        .ant-pagination.ant-pagination-mini .ant-pagination-item-link:active {
          .anticon.anticon-left,
          .anticon.anticon-right {
            background-color: #fff;
            background-color: var(--sharefile-neutral-1);
          }
        }
        .ant-pagination .ant-pagination-options {
          margin-inline-start: var(--ant-margin-xs);
        }
        .ant-pagination.ant-pagination-disabled,
        .ant-pagination.ant-pagination-mini.ant-pagination-disabled {
          .ant-pagination-item:not(.ant-pagination-item-active),
          .ant-pagination-item:not(.ant-pagination-item-active):hover,
          .ant-pagination-jump-next.ant-pagination-jump-next-custom-icon,
          .ant-pagination-jump-prev.ant-pagination-jump-prev-custom-icon,
          .ant-pagination-next,
          .ant-pagination-prev {
            background-color: #fff;
            background-color: var(--sharefile-neutral-1);
          }
          .ant-pagination-jump-next
            .ant-pagination-item-container
            .ant-pagination-item-ellipsis:before,
          .ant-pagination-jump-prev
            .ant-pagination-item-container
            .ant-pagination-item-ellipsis:before,
          .ant-pagination-next .anticon.anticon-right,
          .ant-pagination-options
            .ant-select
            .ant-select-arrow
            .anticon.anticon-down,
          .ant-pagination-prev .anticon.anticon-left {
            background-color: var(--ant-color-text-disabled);
          }
        }
        .ant-pagination .ant-select:hover .ant-select-arrow {
          opacity: 100%;
        }
        .ant-pagination.ant-pagination-mini
          .ant-pagination-options-quick-jumper {
          align-items: center;
          display: flex;
          height: var(--ant-pagination-item-size);
        }
        .ant-pagination
          .ant-pagination-jump-next
          .ant-pagination-item-container
          .ant-pagination-item-ellipsis,
        .ant-pagination
          .ant-pagination-jump-prev
          .ant-pagination-item-container
          .ant-pagination-item-ellipsis {
          color: #0000;
          pointer-events: none;
          -webkit-user-select: none;
          user-select: none;
          &:before {
            background-color: var(--ant-color-text);
            content: "";
            display: block;
            height: 100%;
            -webkit-mask: url(/static/media/MenuDotHorizontal.4e24b77d177aaf35f5e8.svg);
            mask: url(/static/media/MenuDotHorizontal.4e24b77d177aaf35f5e8.svg);
            -webkit-mask-position: center;
            mask-position: center;
            -webkit-mask-repeat: no-repeat;
            mask-repeat: no-repeat;
            -webkit-mask-size: 14px 14px;
            mask-size: 14px 14px;
            width: 100%;
          }
        }
        .ant-pagination
          .ant-pagination-options
          .ant-select
          .ant-select-arrow
          .anticon.anticon-down {
          background-color: var(--ant-color-text);
          height: 16px;
          -webkit-mask: url(/static/media/ChevronDown.8f15e577efc38b37d60b.svg);
          mask: url(/static/media/ChevronDown.8f15e577efc38b37d60b.svg);
          -webkit-mask-position: center;
          mask-position: center;
          -webkit-mask-size: 16px 16px;
          mask-size: 16px 16px;
          width: 16px;
          > svg {
            color: #0000;
          }
        }
        .ant-pagination .ant-pagination-item-link,
        .ant-pagination-mini .ant-pagination-item-link {
          .anticon.anticon-left {
            -webkit-mask: url(/static/media/ChevronLeft.7e5765bc4eb3a08489f0.svg);
            mask: url(/static/media/ChevronLeft.7e5765bc4eb3a08489f0.svg);
          }
          .anticon.anticon-right {
            -webkit-mask: url(/static/media/ChevronRight.0c357db370544a1eb82c.svg);
            mask: url(/static/media/ChevronRight.0c357db370544a1eb82c.svg);
          }
          .anticon.anticon-left,
          .anticon.anticon-right {
            background-color: var(--ant-color-text);
            height: 14px;
            -webkit-mask-position: center;
            mask-position: center;
            -webkit-mask-size: 14px 14px;
            mask-size: 14px 14px;
            width: 14px;
            > svg {
              display: none;
            }
          }
        }
        .ant-pagination.ant-pagination-mini:not(.ant-pagination-disabled)
          .ant-pagination-next:active,
        .ant-pagination:not(.ant-pagination-disabled)
          .ant-pagination-next:active {
          &:has(.ant-pagination-item-link:not(:disabled)) {
            background-color: var(--ant-color-bg-text-active);
          }
          & .ant-pagination-item-link .anticon.anticon-right {
            background-color: #fff;
            background-color: var(--sharefile-neutral-1);
          }
          & .ant-pagination-item-link:disabled .anticon.anticon-right {
            background-color: var(--ant-color-text-disabled);
          }
        }
        .ant-pagination.ant-pagination-mini:not(.ant-pagination-disabled)
          .ant-pagination-prev:active,
        .ant-pagination:not(.ant-pagination-disabled)
          .ant-pagination-prev:active {
          &:has(.ant-pagination-item-link:not(:disabled)) {
            background-color: var(--ant-color-bg-text-active);
          }
          & .ant-pagination-item-link .anticon.anticon-left {
            background-color: #fff;
            background-color: var(--sharefile-neutral-1);
          }
          & .ant-pagination-item-link:disabled .anticon.anticon-left {
            background-color: var(--ant-color-text-disabled);
          }
        }
        .ant-pagination.ant-pagination-simple:not(.ant-pagination-mini) {
          align-items: center;
          display: flex;
          height: var(--ant-pagination-item-size);
          .ant-pagination-next,
          .ant-pagination-next .ant-pagination-item-link,
          .ant-pagination-prev,
          .ant-pagination-prev .ant-pagination-item-link,
          .ant-pagination-simple-pager {
            height: var(--ant-pagination-item-size);
          }
        }
        .ant-pagination .ant-select.ant-select-single .ant-select-selector {
          padding: 0
            calc(var(--ant-control-padding-horizontal) - var(--ant-line-width));
        }
        .ant-modal .ant-modal-content {
          padding: 32px;
        }
        .ant-modal .ant-modal-footer,
        .ant-modal-confirm .ant-modal-confirm-btns {
          reading-flow: flex-visual;
          display: flex;
          flex-direction: row-reverse;
          justify-content: left;
        }
        .ant-modal-confirm .ant-modal-confirm-btns {
          .ant-btn-primary {
            background-color: var(--ant-color-warning);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background-color: var(--ant-color-warning-hover);
            }
          }
          .ant-btn-default {
            border-color: var(--ant-color-warning);
            color: var(--ant-color-warning);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background: none;
              border-color: var(--ant-color-warning-hover);
              color: var(--ant-color-warning-hover);
            }
          }
        }
        .ant-modal-confirm-error .ant-modal-confirm-btns {
          .ant-btn-primary {
            background-color: #e96363;
            background-color: var(--sharefile-red-5);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background-color: var(--ant-color-error);
            }
          }
          .ant-btn-default {
            border-color: #e96363;
            border-color: var(--sharefile-red-5);
            color: #e96363;
            color: var(--sharefile-red-5);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background: none;
              border-color: var(--ant-color-error);
              color: var(--ant-color-error);
            }
          }
        }
        .ant-modal-confirm-info .ant-modal-confirm-btns {
          .ant-btn-primary {
            background-color: var(--ant-color-info);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background-color: var(--ant-color-info-hover);
            }
          }
          .ant-btn-default {
            border-color: var(--ant-color-info);
            color: var(--ant-color-info);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background: none;
              border-color: var(--ant-color-info-hover);
              color: var(--ant-color-info-hover);
            }
          }
        }
        .ant-modal-confirm-success .ant-modal-confirm-btns {
          .ant-btn-primary {
            background-color: var(--ant-color-success);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background-color: var(--ant-color-success-hover);
            }
          }
          .ant-btn-default {
            border-color: var(--ant-color-success);
            color: var(--ant-color-success);
            &:not(:disabled):not(.ant-btn-disabled):hover {
              background: none;
              border-color: var(--ant-color-success-hover);
              color: var(--ant-color-success-hover);
            }
          }
        }
        .ant-modal .ant-modal-footer .ant-btn,
        .ant-modal-confirm .ant-modal-confirm-btns .ant-btn {
          padding: 4px 24px;
        }
        .ant-modal .ant-modal-footer > .ant-btn + .ant-btn,
        .ant-modal-confirm .ant-modal-confirm-btns .ant-btn + .ant-btn {
          margin-inline-start: 0;
          margin-right: 16px;
        }
        .ant-modal-body
          .anticon
          + .ant-modal-confirm-paragraph
          .ant-modal-confirm-content {
          margin-left: -28px;
        }
        .ant-modal-confirm-body.ant-modal-confirm-body-has-title
          .anticon.anticon-exclamation-circle
          svg {
          display: none;
        }
        .ant-modal-confirm-body.ant-modal-confirm-body-has-title
          .anticon.anticon-exclamation-circle {
          background-image: url(/static/media/WarningDiamondFilled.8a57f6403221e3fbecd6.svg);
          height: 20px;
          margin-right: 8px;
          width: 20px;
        }
        .ant-modal-confirm-body.ant-modal-confirm-body-has-title
          .anticon.anticon-close-circle
          svg {
          display: none;
        }
        .ant-modal-confirm-body.ant-modal-confirm-body-has-title
          .anticon.anticon-close-circle {
          background-image: url(/static/media/WarningOctagonFilled.f58e12ad26b7985ac8d1.svg);
          height: 20px;
          width: 20px;
        }
        @media screen and (max-width: 576px) {
          .ant-modal-root .ant-modal {
            height: calc(100vh - 56px);
            margin: 0;
            max-width: 100% !important;
            padding: 56px 0 0;
            position: inherit;
            width: 100% !important;
            .ant-modal-content {
              height: 100%;
              padding: 16px;
              width: 100%;
              .ant-modal-footer {
                reading-flow: flex-visual;
                flex-direction: column-reverse;
                margin: 16px 0 8px;
              }
            }
            .ant-modal-confirm-btns {
              reading-flow: flex-visual;
              flex-direction: column-reverse;
              margin: 16px 0 8px;
            }
          }
          .ant-modal-root .ant-modal-centered {
            text-align: inherit;
          }
          .ant-modal .ant-modal-footer > .ant-btn + .ant-btn,
          .ant-modal-confirm .ant-modal-confirm-btns .ant-btn + .ant-btn {
            margin-bottom: 16px;
            margin-right: 0;
          }
        }
        .ant-picker-panel-layout
          .ant-picker-panel
          .ant-picker-content
          .ant-picker-time-panel-column {
          height: 171px;
          margin: 0;
          padding: 4px 4px 0;
          scrollbar-width: none;
          width: 40px;
          .ant-picker-time-panel-cell {
            height: 24px;
            margin: 0 0 4px;
            padding: 0;
            width: 32px;
            .ant-picker-time-panel-cell-inner {
              align-items: center;
              border-radius: var(--ant-border-radius-lg);
              display: flex;
              height: 24px;
              justify-content: center;
              padding: 0;
              width: 32px;
              &:hover {
                background-color: #6356f61a;
                background-color: var(--sharefile-lavender-6-transparent10);
              }
            }
          }
        }
        .ant-picker-panel-layout .ant-picker-panel .ant-picker-time-panel {
          padding: 4px 4px 0;
          .ant-picker-content {
            height: 175px;
          }
        }
        .ant-picker-panel-layout .ant-picker-footer .ant-picker-ranges {
          height: 44px;
          padding: 8px 4px 4px;
          .ant-picker-now {
            align-items: center;
            display: flex;
            height: 32px;
            padding: 7px 12px;
          }
          .ant-picker-ok .ant-btn {
            width: 50px;
          }
        }
        .ant-picker-dropdown.ant-picker-dropdown-range {
          padding-top: 0;
          .ant-picker-range-arrow:before {
            background-color: initial;
          }
        }
        .ant-popover .ant-popover-title {
          font-size: var(--ant-font-size-heading-4);
          font-weight: 700;
        }
        .ant-timeline
          .ant-timeline-item
          .ant-timeline-item-head.ant-timeline-item-head-custom {
          background-color: initial;
        }
        .ant-timeline.ant-timeline-label
          .ant-timeline-item-left
          .ant-timeline-item-content,
        .ant-timeline.ant-timeline-label
          .ant-timeline-item-right
          .ant-timeline-item-label {
          inset-inline-start: calc(50% + 5px + var(--ant-margin));
          margin-inline-start: 0;
        }
        .ant-timeline.ant-timeline-label
          .ant-timeline-item-left
          .ant-timeline-item-label,
        .ant-timeline.ant-timeline-label
          .ant-timeline-item-right
          .ant-timeline-item-content {
          width: calc(50% - 5px - var(--ant-margin));
        }
        .ant-segmented .ant-segmented-item .ant-segmented-item-label {
          padding: 0 12px;
          .ant-segmented-item-icon + span {
            margin-inline-start: var(--ant-margin-xxs);
          }
        }
        .ant-segmented.ant-segmented-sm .ant-segmented-item-label {
          font-size: var(--ant-font-size-sm);
        }
        .ant-tag > :focus {
          outline: 2px solid #b631ec;
          outline: 2px solid var(--sharefile-pink-6);
          outline-offset: 1px;
        }
        .ant-tag.ant-tag-blue {
          background: #e5f4ff;
          background: var(--sharefile-blue-1);
          border-color: #005999;
          border-color: var(--sharefile-blue-8);
          color: #005999;
          color: var(--sharefile-blue-8);
        }
        .ant-tag.ant-tag-green {
          background: #e5ffe8;
          background: var(--sharefile-green-1);
          border-color: #204623;
          border-color: var(--sharefile-green-9);
          color: #204623;
          color: var(--sharefile-green-9);
        }
        .ant-tag.ant-tag-orange {
          background: #feeae1;
          background: var(--sharefile-orange-1);
          border-color: #b64518;
          border-color: var(--sharefile-orange-8);
          color: #b64518;
          color: var(--sharefile-orange-8);
        }
        .ant-tag.ant-tag-pink {
          background: #fcf5ff;
          background: var(--sharefile-pink-1);
          border-color: #9f20d0;
          border-color: var(--sharefile-pink-7);
          color: #9f20d0;
          color: var(--sharefile-pink-7);
        }
        .ant-tag.ant-tag-red {
          background: #fce9e9;
          background: var(--sharefile-red-1);
          border-color: #9c1616;
          border-color: var(--sharefile-red-8);
          color: #9c1616;
          color: var(--sharefile-red-8);
        }
        .ant-tag.ant-tag-yellow {
          background: #fffde7;
          background: var(--sharefile-yellow-1);
          border-color: #86540d;
          border-color: var(--sharefile-yellow-8);
          color: #86540d;
          color: var(--sharefile-yellow-8);
        }
        html {
          font-family: PublicSans, Arial, sans-serif;
          font-size: 14px;
          line-height: 1.25;
        }
        button,
        input,
        select,
        textarea {
          font-family: inherit;
        }
        @font-face {
          font-family: PublicSans;
          font-style: normal;
          font-weight: 300;
          src: url(/static/media/PublicSans-Light.4ba4759c3e98938156d7.woff2)
              format("woff2"),
            url(/static/media/PublicSans-Light.8460a3397f2ffc7d22d0.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: italic;
          font-weight: 300;
          src: url(/static/media/PublicSans-LightItalic.475db532b9392ec581c5.woff2)
              format("woff2"),
            url(/static/media/PublicSans-LightItalic.4c86a8eb158c949923dd.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: normal;
          font-weight: 400;
          src: url(/static/media/PublicSans-Regular.e86d2642f412b9493b14.woff2)
              format("woff2"),
            url(/static/media/PublicSans-Regular.f32753567f64c1ddeec8.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: italic;
          font-weight: 400;
          src: url(/static/media/PublicSans-Italic.8be0a159b540a60fd93a.woff2)
              format("woff2"),
            url(/static/media/PublicSans-Italic.333d9a80b7b3b003b3c5.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: normal;
          font-weight: 500;
          src: url(/static/media/PublicSans-Medium.f6ebd504e3b19c186177.woff2)
              format("woff2"),
            url(/static/media/PublicSans-Medium.3ca80b4bc61a63c5361b.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: italic;
          font-weight: 500;
          src: url(/static/media/PublicSans-MediumItalic.bd9876889c32714dc38c.woff2)
              format("woff2"),
            url(/static/media/PublicSans-MediumItalic.b7905368cbfedd538504.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: normal;
          font-weight: 600;
          src: url(/static/media/PublicSans-SemiBold.1cb825ff043ef7521574.woff2)
              format("woff2"),
            url(/static/media/PublicSans-SemiBold.04c1d5b2470ec3349883.woff)
              format("woff");
        }
        @font-face {
          font-family: PublicSans;
          font-style: italic;
          font-weight: 600;
          src: url(/static/media/PublicSans-SemiBoldItalic.a6e72a5531b23eb44211.woff2)
              format("woff2"),
            url(/static/media/PublicSans-SemiBoldItalic.9f969eb84047e6184d7d.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: normal;
          font-weight: 300;
          src: url(/static/media/PPMori-Light.402b74053d26323596b3.woff2)
              format("woff2"),
            url(/static/media/PPMori-Light.822249fd1980c2cf76d8.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: italic;
          font-weight: 300;
          src: url(/static/media/PPMori-LightItalic.d539f1e6177630654d7a.woff2)
              format("woff2"),
            url(/static/media/PPMori-LightItalic.03d1fbfb34140c8b62bb.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: normal;
          font-weight: 400;
          src: url(/static/media/PPMori-Regular.af15e31c70fab7cfd55c.woff2)
              format("woff2"),
            url(/static/media/PPMori-Regular.4d713186ee128a842a8a.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: italic;
          font-weight: 400;
          src: url(/static/media/PPMori-RegularItalic.f1e72df265e116587589.woff2)
              format("woff2"),
            url(/static/media/PPMori-RegularItalic.0e2359dcf69d17da12a3.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: normal;
          font-weight: 500;
          src: url(/static/media/PPMori-Medium.91306a69f84f808e9310.woff2)
              format("woff2"),
            url(/static/media/PPMori-Medium.6eea0c96234d4e052d5a.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: italic;
          font-weight: 500;
          src: url(/static/media/PPMori-MediumItalic.ce393bb9be79bf9e0ea4.woff2)
              format("woff2"),
            url(/static/media/PPMori-MediumItalic.7b059e5b65aa577a751a.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: normal;
          font-weight: 600;
          src: url(/static/media/PPMori-Bold.d8fcf3851ba79b1d138a.woff2)
              format("woff2"),
            url(/static/media/PPMori-Bold.cfaff0ff34940868bc50.woff)
              format("woff");
        }
        @font-face {
          ascent-override: 95%;
          font-family: PPMori;
          font-style: italic;
          font-weight: 600;
          src: url(/static/media/PPMori-BoldItalic.5aebe9e34055cb216eae.woff2)
              format("woff2"),
            url(/static/media/PPMori-BoldItalic.8241d0225475a60d32db.woff)
              format("woff");
        }
        html {
          font-family: PublicSans, Helvetica Neue, Segoe UI, Arial, sans-serif;
          width: 100%;
        }
        body,
        html {
          height: 100%;
        }
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          margin: 0;
          padding: 0;
        }
        .hidden {
          display: none;
        }
        .clear-block {
          clear: both;
        }
        .text-center {
          text-align: center;
        }
        .nav.no-back button {
          width: 100%;
        }
      </style>
      <style data-rc-order="prepend" rc-util-key="@ant-design-icons">
        .anticon {
          display: inline-flex;
          align-items: center;
          color: inherit;
          font-style: normal;
          line-height: 0;
          text-align: center;
          text-transform: none;
          vertical-align: -0.125em;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .anticon > * {
          line-height: 1;
        }

        .anticon svg {
          display: inline-block;
        }

        .anticon::before {
          display: none;
        }

        .anticon .anticon-icon {
          display: block;
        }

        .anticon[tabindex] {
          cursor: pointer;
        }

        .anticon-spin::before,
        .anticon-spin {
          display: inline-block;
          -webkit-animation: loadingCircle 1s infinite linear;
          animation: loadingCircle 1s infinite linear;
        }

        @-webkit-keyframes loadingCircle {
          100% {
            -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
          }
        }

        @keyframes loadingCircle {
          100% {
            -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
          }
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-1000"
        data-css-hash="m70hza"
        data-token-hash="1scuisf"
      >
        .ant-form-css-var {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-form-css-var::before,
        .ant-form-css-var::after {
          box-sizing: border-box;
        }
        .ant-form-css-var [class^="ant-form"],
        .ant-form-css-var [class*=" ant-form"] {
          box-sizing: border-box;
        }
        .ant-form-css-var [class^="ant-form"]::before,
        .ant-form-css-var [class*=" ant-form"]::before,
        .ant-form-css-var [class^="ant-form"]::after,
        .ant-form-css-var [class*=" ant-form"]::after {
          box-sizing: border-box;
        }
        .ant-form {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
          list-style: none;
          font-family: var(--ant-font-family);
        }
        .ant-form legend {
          display: block;
          width: 100%;
          margin-bottom: var(--ant-margin-lg);
          padding: 0;
          color: var(--ant-color-text-description);
          font-size: var(--ant-font-size-lg);
          line-height: inherit;
          border: 0;
          border-bottom: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
        }
        .ant-form input[type="search"] {
          box-sizing: border-box;
        }
        .ant-form input[type="radio"],
        .ant-form input[type="checkbox"] {
          line-height: normal;
        }
        .ant-form input[type="file"] {
          display: block;
        }
        .ant-form input[type="range"] {
          display: block;
          width: 100%;
        }
        .ant-form select[multiple],
        .ant-form select[size] {
          height: auto;
        }
        .ant-form input[type="file"]:focus,
        .ant-form input[type="radio"]:focus,
        .ant-form input[type="checkbox"]:focus {
          outline: 0;
          box-shadow: 0 0 0 var(--ant-control-outline-width)
            var(--ant-control-outline);
        }
        .ant-form output {
          display: block;
          padding-top: 15px;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
        }
        .ant-form .ant-form-text {
          display: inline-block;
          padding-inline-end: var(--ant-padding-sm);
        }
        .ant-form-small .ant-form-item .ant-form-item-label > label {
          height: var(--ant-control-height-sm);
        }
        .ant-form-small .ant-form-item .ant-form-item-control-input {
          min-height: var(--ant-control-height-sm);
        }
        .ant-form-large .ant-form-item .ant-form-item-label > label {
          height: var(--ant-control-height-lg);
        }
        .ant-form-large .ant-form-item .ant-form-item-control-input {
          min-height: var(--ant-control-height-lg);
        }
        .ant-form-item {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
          list-style: none;
          font-family: var(--ant-font-family);
          margin-bottom: var(--ant-form-item-margin-bottom);
          vertical-align: top;
        }
        .ant-form-item-with-help {
          transition: none;
        }
        .ant-form-item-hidden,
        .ant-form-item-hidden.ant-row {
          display: none;
        }
        .ant-form-item-has-warning .ant-form-item-split {
          color: var(--ant-color-error);
        }
        .ant-form-item-has-error .ant-form-item-split {
          color: var(--ant-color-warning);
        }
        .ant-form-item .ant-form-item-label {
          flex-grow: 0;
          overflow: hidden;
          white-space: nowrap;
          text-align: end;
          vertical-align: middle;
        }
        .ant-form-item .ant-form-item-label-left {
          text-align: start;
        }
        .ant-form-item .ant-form-item-label-wrap {
          overflow: unset;
          line-height: var(--ant-line-height);
          white-space: unset;
        }
        .ant-form-item .ant-form-item-label-wrap > label {
          vertical-align: middle;
          text-wrap: balance;
        }
        .ant-form-item .ant-form-item-label > label {
          position: relative;
          display: inline-flex;
          align-items: center;
          max-width: 100%;
          height: var(--ant-form-label-height);
          color: var(--ant-form-label-color);
          font-size: var(--ant-form-label-font-size);
        }
        .ant-form-item .ant-form-item-label > label > .anticon {
          font-size: var(--ant-font-size);
          vertical-align: top;
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required::before {
          display: inline-block;
          margin-inline-end: var(--ant-margin-xxs);
          color: var(--ant-form-label-required-mark-color);
          font-size: var(--ant-font-size);
          font-family: SimSun, sans-serif;
          line-height: 1;
          content: "*";
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required.ant-form-item-required-mark-hidden::before,
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-required.ant-form-item-required-mark-optional::before {
          display: none;
        }
        .ant-form-item .ant-form-item-label > label .ant-form-item-optional {
          display: inline-block;
          margin-inline-start: var(--ant-margin-xxs);
          color: var(--ant-color-text-description);
        }
        .ant-form-item
          .ant-form-item-label
          > label
          .ant-form-item-optional.ant-form-item-required-mark-hidden {
          display: none;
        }
        .ant-form-item .ant-form-item-label > label .ant-form-item-tooltip {
          color: var(--ant-color-text-description);
          cursor: help;
          writing-mode: horizontal-tb;
          margin-inline-start: var(--ant-margin-xxs);
        }
        .ant-form-item .ant-form-item-label > label::after {
          content: ":";
          position: relative;
          margin-block: 0;
          margin-inline-start: var(--ant-form-label-colon-margin-inline-start);
          margin-inline-end: var(--ant-form-label-colon-margin-inline-end);
        }
        .ant-form-item
          .ant-form-item-label
          > label.ant-form-item-no-colon::after {
          content: "\a0";
        }
        .ant-form-item .ant-form-item-control {
          --ant-display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .ant-form-item
          .ant-form-item-control:first-child:not([class^="'ant-col-'"]):not(
            [class*="' ant-col-'"]
          ) {
          width: 100%;
        }
        .ant-form-item .ant-form-item-control-input {
          position: relative;
          display: flex;
          align-items: center;
          min-height: var(--ant-control-height);
        }
        .ant-form-item .ant-form-item-control-input-content {
          flex: auto;
          max-width: 100%;
        }
        .ant-form-item
          .ant-form-item-control-input-content:has(
            > .ant-switch:only-child,
            > .ant-rate:only-child
          ) {
          display: flex;
          align-items: center;
        }
        .ant-form-item .ant-form-item-additional {
          display: flex;
          flex-direction: column;
        }
        .ant-form-item .ant-form-item-explain,
        .ant-form-item .ant-form-item-extra {
          clear: both;
          color: var(--ant-color-text-description);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
        }
        .ant-form-item .ant-form-item-explain-connected {
          width: 100%;
        }
        .ant-form-item .ant-form-item-extra {
          min-height: var(--ant-control-height-sm);
          transition: color var(--ant-motion-duration-mid)
            var(--ant-motion-ease-out);
        }
        .ant-form-item .ant-form-item-explain-error {
          color: var(--ant-color-error);
        }
        .ant-form-item .ant-form-item-explain-warning {
          color: var(--ant-color-warning);
        }
        .ant-form-item-with-help .ant-form-item-explain {
          height: auto;
          opacity: 1;
        }
        .ant-form-item .ant-form-item-feedback-icon {
          font-size: var(--ant-font-size);
          text-align: center;
          visibility: visible;
          animation-name: antZoomIn;
          animation-duration: var(--ant-motion-duration-mid);
          animation-timing-function: var(--ant-motion-ease-out-back);
          pointer-events: none;
        }
        .ant-form-item .ant-form-item-feedback-icon-success {
          color: var(--ant-color-success);
        }
        .ant-form-item .ant-form-item-feedback-icon-error {
          color: var(--ant-color-error);
        }
        .ant-form-item .ant-form-item-feedback-icon-warning {
          color: var(--ant-color-warning);
        }
        .ant-form-item .ant-form-item-feedback-icon-validating {
          color: var(--ant-color-primary);
        }
        .ant-form-show-help {
          transition: opacity var(--ant-motion-duration-fast)
            var(--ant-motion-ease-in-out);
        }
        .ant-form-show-help-appear,
        .ant-form-show-help-enter {
          opacity: 0;
        }
        .ant-form-show-help-appear-active,
        .ant-form-show-help-enter-active {
          opacity: 1;
        }
        .ant-form-show-help-leave {
          opacity: 1;
        }
        .ant-form-show-help-leave-active {
          opacity: 0;
        }
        .ant-form-show-help .ant-form-show-help-item {
          overflow: hidden;
          transition: height var(--ant-motion-duration-fast)
              var(--ant-motion-ease-in-out),
            opacity var(--ant-motion-duration-fast)
              var(--ant-motion-ease-in-out),
            transform var(--ant-motion-duration-fast)
              var(--ant-motion-ease-in-out) !important;
        }
        .ant-form-show-help
          .ant-form-show-help-item.ant-form-show-help-item-appear,
        .ant-form-show-help
          .ant-form-show-help-item.ant-form-show-help-item-enter {
          transform: translateY(-5px);
          opacity: 0;
        }
        .ant-form-show-help
          .ant-form-show-help-item.ant-form-show-help-item-appear-active,
        .ant-form-show-help
          .ant-form-show-help-item.ant-form-show-help-item-enter-active {
          transform: translateY(0);
          opacity: 1;
        }
        .ant-form-show-help
          .ant-form-show-help-item.ant-form-show-help-item-leave-active {
          transform: translateY(-5px);
        }
        .ant-form-horizontal .ant-form-item-label {
          flex-grow: 0;
        }
        .ant-form-horizontal .ant-form-item-control {
          flex: 1 1 0;
          min-width: 0;
        }
        .ant-form-horizontal
          .ant-form-item-label[class$="-24"]
          + .ant-form-item-control,
        .ant-form-horizontal
          .ant-form-item-label[class*="-24 "]
          + .ant-form-item-control {
          min-width: unset;
        }
        .ant-form-item-horizontal .ant-form-item-label {
          flex-grow: 0;
        }
        .ant-form-item-horizontal .ant-form-item-control {
          flex: 1 1 0;
          min-width: 0;
        }
        .ant-form-item-horizontal
          .ant-form-item-label[class$="-24"]
          + .ant-form-item-control,
        .ant-form-item-horizontal
          .ant-form-item-label[class*="-24 "]
          + .ant-form-item-control {
          min-width: unset;
        }
        .ant-form-inline {
          display: flex;
          flex-wrap: wrap;
        }
        .ant-form-inline .ant-form-item {
          flex: none;
          margin-inline-end: var(--ant-margin);
          margin-bottom: var(--ant-form-inline-item-margin-bottom);
        }
        .ant-form-inline .ant-form-item-row {
          flex-wrap: nowrap;
        }
        .ant-form-inline .ant-form-item > .ant-form-item-label,
        .ant-form-inline .ant-form-item > .ant-form-item-control {
          display: inline-block;
          vertical-align: top;
        }
        .ant-form-inline .ant-form-item > .ant-form-item-label {
          flex: none;
        }
        .ant-form-inline .ant-form-item .ant-form-text {
          display: inline-block;
        }
        .ant-form-inline .ant-form-item .ant-form-item-has-feedback {
          display: inline-block;
        }
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-form-item-row {
          flex-direction: column;
        }
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-form-item-label
          > label {
          height: auto;
        }
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-form-item-control {
          width: 100%;
        }
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-form-item-label,
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-col-24.ant-form-item-label,
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-col-xl-24.ant-form-item-label {
          padding: var(--ant-form-vertical-label-padding);
          margin: var(--ant-form-vertical-label-margin);
          white-space: initial;
          text-align: start;
        }
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-form-item-label
          > label,
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-col-24.ant-form-item-label
          > label,
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-col-xl-24.ant-form-item-label
          > label {
          margin: 0;
        }
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-form-item-label
          > label::after,
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-col-24.ant-form-item-label
          > label::after,
        .ant-form-vertical
          .ant-form-item:not(.ant-form-item-horizontal)
          .ant-col-xl-24.ant-form-item-label
          > label::after {
          visibility: hidden;
        }
        @media (max-width: 575px) {
          .ant-form-item .ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form-item .ant-form-item-label > label {
            margin: 0;
          }
          .ant-form-item .ant-form-item-label > label::after {
            visibility: hidden;
          }
          .ant-form:not(.ant-form-inline) .ant-form-item {
            flex-wrap: wrap;
          }
          .ant-form:not(.ant-form-inline)
            .ant-form-item
            .ant-form-item-label:not([class*=" ant-col-xs"]),
          .ant-form:not(.ant-form-inline)
            .ant-form-item
            .ant-form-item-control:not([class*=" ant-col-xs"]) {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-xs-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-xs-24.ant-form-item-label
            > label {
            margin: 0;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-xs-24.ant-form-item-label
            > label::after {
            visibility: hidden;
          }
        }
        @media (max-width: 767px) {
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-sm-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-sm-24.ant-form-item-label
            > label {
            margin: 0;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-sm-24.ant-form-item-label
            > label::after {
            visibility: hidden;
          }
        }
        @media (max-width: 991px) {
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-md-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-md-24.ant-form-item-label
            > label {
            margin: 0;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-md-24.ant-form-item-label
            > label::after {
            visibility: hidden;
          }
        }
        @media (max-width: 1199px) {
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-lg-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-lg-24.ant-form-item-label
            > label {
            margin: 0;
          }
          .ant-form
            .ant-form-item:not(.ant-form-item-horizontal)
            .ant-col-lg-24.ant-form-item-label
            > label::after {
            visibility: hidden;
          }
        }
        .ant-form-item-vertical .ant-form-item-row {
          flex-direction: column;
        }
        .ant-form-item-vertical .ant-form-item-label > label {
          height: auto;
        }
        .ant-form-item-vertical .ant-form-item-control {
          width: 100%;
        }
        .ant-form-item-vertical .ant-form-item-label,
        .ant-col-24.ant-form-item-label,
        .ant-col-xl-24.ant-form-item-label {
          padding: var(--ant-form-vertical-label-padding);
          margin: var(--ant-form-vertical-label-margin);
          white-space: initial;
          text-align: start;
        }
        .ant-form-item-vertical .ant-form-item-label > label,
        .ant-col-24.ant-form-item-label > label,
        .ant-col-xl-24.ant-form-item-label > label {
          margin: 0;
        }
        .ant-form-item-vertical .ant-form-item-label > label::after,
        .ant-col-24.ant-form-item-label > label::after,
        .ant-col-xl-24.ant-form-item-label > label::after {
          visibility: hidden;
        }
        @media (max-width: 575px) {
          .ant-form-item .ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form-item .ant-form-item-label > label {
            margin: 0;
          }
          .ant-form-item .ant-form-item-label > label::after {
            visibility: hidden;
          }
          .ant-form:not(.ant-form-inline) .ant-form-item {
            flex-wrap: wrap;
          }
          .ant-form:not(.ant-form-inline)
            .ant-form-item
            .ant-form-item-label:not([class*=" ant-col-xs"]),
          .ant-form:not(.ant-form-inline)
            .ant-form-item
            .ant-form-item-control:not([class*=" ant-col-xs"]) {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-form-item .ant-col-xs-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form-item .ant-col-xs-24.ant-form-item-label > label {
            margin: 0;
          }
          .ant-form-item .ant-col-xs-24.ant-form-item-label > label::after {
            visibility: hidden;
          }
        }
        @media (max-width: 767px) {
          .ant-form-item .ant-col-sm-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form-item .ant-col-sm-24.ant-form-item-label > label {
            margin: 0;
          }
          .ant-form-item .ant-col-sm-24.ant-form-item-label > label::after {
            visibility: hidden;
          }
        }
        @media (max-width: 991px) {
          .ant-form-item .ant-col-md-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form-item .ant-col-md-24.ant-form-item-label > label {
            margin: 0;
          }
          .ant-form-item .ant-col-md-24.ant-form-item-label > label::after {
            visibility: hidden;
          }
        }
        @media (max-width: 1199px) {
          .ant-form-item .ant-col-lg-24.ant-form-item-label {
            padding: var(--ant-form-vertical-label-padding);
            margin: var(--ant-form-vertical-label-margin);
            white-space: initial;
            text-align: start;
          }
          .ant-form-item .ant-col-lg-24.ant-form-item-label > label {
            margin: 0;
          }
          .ant-form-item .ant-col-lg-24.ant-form-item-label > label::after {
            visibility: hidden;
          }
        }
        .ant-form .ant-motion-collapse-legacy {
          overflow: hidden;
        }
        .ant-form .ant-motion-collapse-legacy-active {
          transition: height var(--ant-motion-duration-mid)
              var(--ant-motion-ease-in-out),
            opacity var(--ant-motion-duration-mid) var(--ant-motion-ease-in-out) !important;
        }
        .ant-form .ant-motion-collapse {
          overflow: hidden;
          transition: height var(--ant-motion-duration-mid)
              var(--ant-motion-ease-in-out),
            opacity var(--ant-motion-duration-mid) var(--ant-motion-ease-in-out) !important;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-1000"
        data-css-hash="_effect-antZoomIn"
      >
        @keyframes antZoomIn {
          0% {
            transform: scale(0.2);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1pjeh4m"
        data-token-hash="ShareFile"
      >
        .ShareFile {
          --ant-blue: #1677ff;
          --ant-purple: #722ed1;
          --ant-cyan: #13c2c2;
          --ant-green: #52c41a;
          --ant-magenta: #eb2f96;
          --ant-pink: #eb2f96;
          --ant-red: #f5222d;
          --ant-orange: #fa8c16;
          --ant-yellow: #fadb14;
          --ant-volcano: #fa541c;
          --ant-geekblue: #2f54eb;
          --ant-gold: #faad14;
          --ant-lime: #a0d911;
          --ant-color-primary: #6356f6;
          --ant-color-success: #2f6a35;
          --ant-color-warning: #b64518;
          --ant-color-error: #e23636;
          --ant-color-info: #005999;
          --ant-color-link: #6356f6;
          --ant-color-text-base: #0c0d0d;
          --ant-color-bg-base: #ffffff;
          --ant-font-family: PPMori;
          --ant-font-family-code: "SFMono-Regular", Consolas, "Liberation Mono",
            Menlo, Courier, monospace;
          --ant-font-size: 14px;
          --ant-line-width: 1px;
          --ant-line-type: solid;
          --ant-motion-ease-out-circ: cubic-bezier(0.08, 0.82, 0.17, 1);
          --ant-motion-ease-in-out-circ: cubic-bezier(0.78, 0.14, 0.15, 0.86);
          --ant-motion-ease-out: cubic-bezier(0.215, 0.61, 0.355, 1);
          --ant-motion-ease-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);
          --ant-motion-ease-out-back: cubic-bezier(0.12, 0.4, 0.29, 1.46);
          --ant-motion-ease-in-back: cubic-bezier(0.71, -0.46, 0.88, 0.6);
          --ant-motion-ease-in-quint: cubic-bezier(0.755, 0.05, 0.855, 0.06);
          --ant-motion-ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1);
          --ant-border-radius: 4px;
          --ant-size-popup-arrow: 16px;
          --ant-control-height: 40px;
          --ant-z-index-base: 0;
          --ant-z-index-popup-base: 1000;
          --ant-opacity-image: 1;
          --ant-color-primary-active: #5245e5;
          --ant-color-primary-hover: #3928a4;
          --ant-color-primary-bg: #e5ebff;
          --ant-color-primary-bg-hover: #ccd4ff;
          --ant-color-primary-text: #6356f6;
          --ant-color-primary-text-active: #5245e5;
          --ant-color-primary-text-hover: #3928a4;
          --ant-color-text: #0c0d0d;
          --ant-color-text-secondary: #0c0d0d;
          --ant-color-text-tertiary: #61676b;
          --ant-color-text-quaternary: #6d7478;
          --ant-color-text-light-solid: #ffffff;
          --ant-color-text-heading: #0c0d0d;
          --ant-color-text-description: #61676b;
          --ant-color-text-disabled: #6d7478;
          --ant-color-text-placeholder: #61676b;
          --ant-color-text-label: #0c0d0d;
          --ant-color-primary-border: #6356f6;
          --ant-color-primary-border-hover: #5245e5;
          --ant-control-item-bg-active: #e5ebff;
          --ant-control-item-bg-active-disabled: #f2f2f3;
          --ant-control-item-bg-active-hover: #6356f61a;
          --ant-control-item-bg-hover: #0C0D0DF;
          --ant-control-height-lg: 44px;
          --ant-control-height-sm: 32px;
          --ant-control-outline: #6356f6;
          --ant-control-outline-width: 1px;
          --ant-color-success-bg: #e5ffe8;
          --ant-color-success-bg-hover: #ccffd1;
          --ant-color-success-border: #2f6a35;
          --ant-color-success-border-hover: #102312;
          --ant-color-success-hover: #102312;
          --ant-color-success-active: #204623;
          --ant-color-success-text: #2f6a35;
          --ant-color-success-text-active: #204623;
          --ant-color-success-text-hover: #102312;
          --ant-color-warning-bg: #feeae1;
          --ant-color-warning-bg-hover: #fcccb9;
          --ant-color-warning-border: #b64518;
          --ant-color-warning-border-hover: #60250d;
          --ant-color-warning-hover: #60250d;
          --ant-color-warning-active: #983914;
          --ant-color-warning-text-hover: #60250d;
          --ant-color-warning-text: #b64518;
          --ant-color-warning-text-active: #983914;
          --ant-color-error-bg: #fce9e9;
          --ant-color-error-bg-hover: #f9d2d2;
          --ant-color-error-border: #e23636;
          --ant-color-error-border-hover: #9c1616;
          --ant-color-error-hover: #9c1616;
          --ant-color-error-active: #c91d1d;
          --ant-color-error-text-hover: #9c1616;
          --ant-color-error-text: #e23636;
          --ant-color-error-text-active: #9c1616;
          --ant-color-info-bg: #e5f4ff;
          --ant-color-info-bg-hover: #cceaff;
          --ant-color-info-border: #005999;
          --ant-color-info-border-hover: #041d2f;
          --ant-color-info-hover: #041d2f;
          --ant-color-info-active: #013b65;
          --ant-color-info-text-active: #013b65;
          --ant-color-info-text: #005999;
          --ant-color-info-text-hover: #041d2f;
          --ant-color-link-hover: #3928a4;
          --ant-color-link-active: #5245e5;
          --ant-color-icon: #0c0d0d;
          --ant-color-icon-hover: #181a1b;
          --ant-color-bg-container: #ffffff;
          --ant-color-bg-elevated: #ffffff;
          --ant-color-bg-layout: #f2f2f3;
          --ant-color-bg-mask: #0c0d0d66;
          --ant-color-bg-spotlight: #0c0d0d;
          --ant-color-bg-container-disabled: #f2f2f3;
          --ant-color-bg-text-active: #0c0d0d;
          --ant-color-bg-text-hover: #ccd4ff;
          --ant-color-border-bg: #ffffff;
          --ant-color-border: #878d92;
          --ant-color-border-secondary: #d7d9db;
          --ant-color-split: #d7d9db;
          --ant-color-fill: #878d92;
          --ant-color-fill-secondary: #0c0d0d1a;
          --ant-color-fill-tertiary: #0c0d0d14;
          --ant-color-fill-quaternary: #0C0D0DF;
          --ant-color-fill-content: #0c0d0d1a;
          --ant-color-fill-content-hover: #878d92;
          --ant-color-fill-alter: #0C0D0DF;
          --ant-font-size-sm: 12px;
          --ant-font-size-lg: 16px;
          --ant-font-size-xl: 18px;
          --ant-link-focus-decoration: underline;
          --ant-margin-xxs: 4px;
          --ant-margin-xs: 8px;
          --ant-margin-sm: 12px;
          --ant-margin: 16px;
          --ant-margin-md: 24px;
          --ant-margin-lg: 32px;
          --ant-margin-xl: 40px;
          --ant-margin-xxl: 48px;
          --ant-padding-xxs: 4px;
          --ant-padding-xs: 8px;
          --ant-padding-sm: 12px;
          --ant-padding: 16px;
          --ant-padding-md: 24px;
          --ant-padding-lg: 32px;
          --ant-padding-xl: 40px;
          --ant-gray-1: #ffffff;
          --ant-gray-2: #f2f2f3;
          --ant-gray-3: #d7d9db;
          --ant-gray-4: #bcc0c2;
          --ant-gray-5: #878d92;
          --ant-gray-6: #6d7478;
          --ant-gray-7: #61676b;
          --ant-gray-8: #484d51;
          --ant-gray-9: #3c4043;
          --ant-gray-10: #303336;
          --ant-gray-11: #242728;
          --ant-gray-12: #181a1b;
          --ant-gray-13: #0c0d0d;
          --ant-gray-transparent: #0c0d0d1a;
          --ant-gray-transparent-2: #0c0d0d14;
          --ant-gray-transparent-3: #0C0D0DF;
          --ant-gray-transparent-mask: #0c0d0d66;
          --ant-red-1: #fff1f0;
          --ant-red-2: #ffccc7;
          --ant-red-3: #ffa39e;
          --ant-red-4: #ff7875;
          --ant-red-5: #ff4d4f;
          --ant-red-6: #f5222d;
          --ant-red-7: #cf1322;
          --ant-red-8: #a8071a;
          --ant-red-9: #820014;
          --ant-red-10: #5c0011;
          --ant-red-transparent: #c91d1d1a;
          --ant-orange-1: #fff7e6;
          --ant-orange-2: #ffe7ba;
          --ant-orange-3: #ffd591;
          --ant-orange-4: #ffc069;
          --ant-orange-5: #ffa940;
          --ant-orange-6: #fa8c16;
          --ant-orange-7: #d46b08;
          --ant-orange-8: #ad4e00;
          --ant-orange-9: #873800;
          --ant-orange-10: #612500;
          --ant-orange-transparent: #da521c1a;
          --ant-yellow-1: #feffe6;
          --ant-yellow-2: #ffffb8;
          --ant-yellow-3: #fffb8f;
          --ant-yellow-4: #fff566;
          --ant-yellow-5: #ffec3d;
          --ant-yellow-6: #fadb14;
          --ant-yellow-7: #d4b106;
          --ant-yellow-8: #ad8b00;
          --ant-yellow-9: #876800;
          --ant-yellow-10: #614700;
          --ant-yellow-transparent: #f4c02f1a;
          --ant-green-1: #f6ffed;
          --ant-green-2: #d9f7be;
          --ant-green-3: #b7eb8f;
          --ant-green-4: #95de64;
          --ant-green-5: #73d13d;
          --ant-green-6: #52c41a;
          --ant-green-7: #389e0d;
          --ant-green-8: #237804;
          --ant-green-9: #135200;
          --ant-green-10: #092b00;
          --ant-green-transparent: #2f6a351a;
          --ant-cyan-1: #e6fffb;
          --ant-cyan-2: #b5f5ec;
          --ant-cyan-3: #87e8de;
          --ant-cyan-4: #5cdbd3;
          --ant-cyan-5: #36cfc9;
          --ant-cyan-6: #13c2c2;
          --ant-cyan-7: #08979c;
          --ant-cyan-8: #006d75;
          --ant-cyan-9: #00474f;
          --ant-cyan-10: #002329;
          --ant-cyan-transparent: #0086731a;
          --ant-blue-1: #e6f4ff;
          --ant-blue-2: #bae0ff;
          --ant-blue-3: #91caff;
          --ant-blue-4: #69b1ff;
          --ant-blue-5: #4096ff;
          --ant-blue-6: #1677ff;
          --ant-blue-7: #0958d9;
          --ant-blue-8: #003eb3;
          --ant-blue-9: #002c8c;
          --ant-blue-10: #001d66;
          --ant-blue-transparent: #0078ce1a;
          --ant-magenta-1: #fff0f6;
          --ant-magenta-2: #ffd6e7;
          --ant-magenta-3: #ffadd2;
          --ant-magenta-4: #ff85c0;
          --ant-magenta-5: #f759ab;
          --ant-magenta-6: #eb2f96;
          --ant-magenta-7: #c41d7f;
          --ant-magenta-8: #9e1068;
          --ant-magenta-9: #780650;
          --ant-magenta-10: #520339;
          --ant-magenta-transparent: #b631ec1a;
          --ant-purple-1: #f9f0ff;
          --ant-purple-2: #efdbff;
          --ant-purple-3: #d3adf7;
          --ant-purple-4: #b37feb;
          --ant-purple-5: #9254de;
          --ant-purple-6: #722ed1;
          --ant-purple-7: #531dab;
          --ant-purple-8: #391085;
          --ant-purple-9: #22075e;
          --ant-purple-10: #120338;
          --ant-purple-transparent: #6356f61a;
          --ant-pink-1: #fff0f6;
          --ant-pink-2: #ffd6e7;
          --ant-pink-3: #ffadd2;
          --ant-pink-4: #ff85c0;
          --ant-pink-5: #f759ab;
          --ant-pink-6: #eb2f96;
          --ant-pink-7: #c41d7f;
          --ant-pink-8: #9e1068;
          --ant-pink-9: #780650;
          --ant-pink-10: #520339;
          --ant-volcano-1: #fff2e8;
          --ant-volcano-2: #ffd8bf;
          --ant-volcano-3: #ffbb96;
          --ant-volcano-4: #ff9c6e;
          --ant-volcano-5: #ff7a45;
          --ant-volcano-6: #fa541c;
          --ant-volcano-7: #d4380d;
          --ant-volcano-8: #ad2102;
          --ant-volcano-9: #871400;
          --ant-volcano-10: #610b00;
          --ant-geekblue-1: #f0f5ff;
          --ant-geekblue-2: #d6e4ff;
          --ant-geekblue-3: #adc6ff;
          --ant-geekblue-4: #85a5ff;
          --ant-geekblue-5: #597ef7;
          --ant-geekblue-6: #2f54eb;
          --ant-geekblue-7: #1d39c4;
          --ant-geekblue-8: #10239e;
          --ant-geekblue-9: #061178;
          --ant-geekblue-10: #030852;
          --ant-gold-1: #fffbe6;
          --ant-gold-2: #fff1b8;
          --ant-gold-3: #ffe58f;
          --ant-gold-4: #ffd666;
          --ant-gold-5: #ffc53d;
          --ant-gold-6: #faad14;
          --ant-gold-7: #d48806;
          --ant-gold-8: #ad6800;
          --ant-gold-9: #874d00;
          --ant-gold-10: #613400;
          --ant-lime-1: #fcffe6;
          --ant-lime-2: #f4ffb8;
          --ant-lime-3: #eaff8f;
          --ant-lime-4: #d3f261;
          --ant-lime-5: #bae637;
          --ant-lime-6: #a0d911;
          --ant-lime-7: #7cb305;
          --ant-lime-8: #5b8c00;
          --ant-lime-9: #3f6600;
          --ant-lime-10: #254000;
          --ant-color-bg-solid: rgb(12, 13, 13);
          --ant-color-bg-solid-hover: rgba(12, 13, 13, 0.75);
          --ant-color-bg-solid-active: rgba(12, 13, 13, 0.95);
          --ant-color-bg-blur: transparent;
          --ant-color-error-bg-filled-hover: #ffd9d4;
          --ant-color-error-bg-active: #ffbfb8;
          --ant-color-white: #fff;
          --ant-font-size-heading-1: 38px;
          --ant-font-size-heading-2: 30px;
          --ant-font-size-heading-3: 24px;
          --ant-font-size-heading-4: 20px;
          --ant-font-size-heading-5: 16px;
          --ant-line-height: 1.5714285714285714;
          --ant-line-height-lg: 1.5;
          --ant-line-height-sm: 1.6666666666666667;
          --ant-font-height: 22px;
          --ant-font-height-lg: 24px;
          --ant-font-height-sm: 20px;
          --ant-line-height-heading-1: 1.2105263157894737;
          --ant-line-height-heading-2: 1.2666666666666666;
          --ant-line-height-heading-3: 1.3333333333333333;
          --ant-line-height-heading-4: 1.4;
          --ant-line-height-heading-5: 1.5;
          --ant-control-height-xs: 20px;
          --ant-motion-duration-fast: 0.1s;
          --ant-motion-duration-mid: 0.2s;
          --ant-motion-duration-slow: 0.3s;
          --ant-line-width-bold: 2px;
          --ant-border-radius-xs: 1px;
          --ant-border-radius-sm: 4px;
          --ant-border-radius-lg: 4px;
          --ant-border-radius-outer: 4px;
          --ant-color-highlight: #e23636;
          --ant-color-error-outline: rgba(222, 11, 11, 0.09);
          --ant-color-warning-outline: rgba(247, 80, 5, 0.12);
          --ant-font-size-icon: 12px;
          --ant-line-width-focus: 3px;
          --ant-control-interactive-size: 20px;
          --ant-control-tmp-outline: #0C0D0DF;
          --ant-font-weight-strong: 600;
          --ant-opacity-loading: 0.65;
          --ant-link-decoration: none;
          --ant-link-hover-decoration: none;
          --ant-control-padding-horizontal: 12px;
          --ant-control-padding-horizontal-sm: 8px;
          --ant-padding-content-horizontal-lg: 40px;
          --ant-padding-content-vertical-lg: 24px;
          --ant-padding-content-horizontal: 24px;
          --ant-padding-content-vertical: 12px;
          --ant-padding-content-horizontal-sm: 16px;
          --ant-padding-content-vertical-sm: 8px;
          --ant-box-shadow: 0 6px 16px 0 rgba(0, 0, 0, 0.08),
            0 3px 6px -4px rgba(0, 0, 0, 0.12),
            0 9px 28px 8px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-secondary: 0 6px 16px 0 rgba(0, 0, 0, 0.08),
            0 3px 6px -4px rgba(0, 0, 0, 0.12),
            0 9px 28px 8px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-tertiary: 0 1px 2px 0 rgba(0, 0, 0, 0.03),
            0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02);
          --ant-box-shadow-popover-arrow: 2px 2px 5px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-card: 0 1px 2px -2px rgba(0, 0, 0, 0.16),
            0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 5px 12px 4px rgba(0, 0, 0, 0.09);
          --ant-box-shadow-drawer-right: -6px 0 16px 0 rgba(0, 0, 0, 0.08),
            -3px 0 6px -4px rgba(0, 0, 0, 0.12),
            -9px 0 28px 8px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-drawer-left: 6px 0 16px 0 rgba(0, 0, 0, 0.08),
            3px 0 6px -4px rgba(0, 0, 0, 0.12),
            9px 0 28px 8px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-drawer-up: 0 6px 16px 0 rgba(0, 0, 0, 0.08),
            0 3px 6px -4px rgba(0, 0, 0, 0.12),
            0 9px 28px 8px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-drawer-down: 0 -6px 16px 0 rgba(0, 0, 0, 0.08),
            0 -3px 6px -4px rgba(0, 0, 0, 0.12),
            0 -9px 28px 8px rgba(0, 0, 0, 0.05);
          --ant-box-shadow-tabs-overflow-left: inset 10px 0 8px -8px rgba(0, 0, 0, 0.08);
          --ant-box-shadow-tabs-overflow-right: inset -10px 0 8px -8px
            rgba(0, 0, 0, 0.08);
          --ant-box-shadow-tabs-overflow-top: inset 0 10px 8px -8px rgba(0, 0, 0, 0.08);
          --ant-box-shadow-tabs-overflow-bottom: inset 0 -10px 8px -8px
            rgba(0, 0, 0, 0.08);
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1m9uvfm"
        data-token-hash="1scuisf"
      >
        a {
          color: var(--ant-color-link);
          text-decoration: var(--ant-link-decoration);
          background-color: transparent;
          outline: none;
          cursor: pointer;
          transition: color var(--ant-motion-duration-slow);
          -webkit-text-decoration-skip: objects;
        }
        a:hover {
          color: var(--ant-color-link-hover);
        }
        a:active {
          color: var(--ant-color-link-active);
        }
        a:active,
        a:hover {
          text-decoration: var(--ant-link-hover-decoration);
          outline: 0;
        }
        a:focus {
          text-decoration: var(--ant-link-focus-decoration);
          outline: 0;
        }
        a[disabled] {
          color: var(--ant-color-text-disabled);
          cursor: not-allowed;
        }
        a {
          color: var(--ant-color-link);
          text-decoration: var(--ant-link-decoration);
          background-color: transparent;
          outline: none;
          cursor: pointer;
          transition: color var(--ant-motion-duration-slow);
          -webkit-text-decoration-skip: objects;
        }
        a:hover {
          color: var(--ant-color-link-hover);
        }
        a:active {
          color: var(--ant-color-link-active);
        }
        a:active,
        a:hover {
          text-decoration: var(--ant-link-hover-decoration);
          outline: 0;
        }
        a:focus {
          text-decoration: var(--ant-link-focus-decoration);
          outline: 0;
        }
        a[disabled] {
          color: var(--ant-color-text-disabled);
          cursor: not-allowed;
        }
        .anticon {
          display: inline-flex;
          align-items: center;
          color: inherit;
          font-style: normal;
          line-height: 0;
          text-align: center;
          text-transform: none;
          vertical-align: -0.125em;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .anticon > * {
          line-height: 1;
        }
        .anticon svg {
          display: inline-block;
        }
        .anticon .anticon .anticon-icon {
          display: block;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="q19efg"
        data-token-hash="1scuisf"
      >
        .ant-col {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-col::before,
        .ant-col::after {
          box-sizing: border-box;
        }
        .ant-col [class^="ant-col"],
        .ant-col [class*=" ant-col"] {
          box-sizing: border-box;
        }
        .ant-col [class^="ant-col"]::before,
        .ant-col [class*=" ant-col"]::before,
        .ant-col [class^="ant-col"]::after,
        .ant-col [class*=" ant-col"]::after {
          box-sizing: border-box;
        }
        .ant-col {
          position: relative;
          max-width: 100%;
          min-height: 1px;
        }
        .ant-col-24 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 100%;
          max-width: 100%;
        }
        .ant-col-push-24 {
          inset-inline-start: 100%;
        }
        .ant-col-pull-24 {
          inset-inline-end: 100%;
        }
        .ant-col-offset-24 {
          margin-inline-start: 100%;
        }
        .ant-col-order-24 {
          order: 24;
        }
        .ant-col-23 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 95.83333333333334%;
          max-width: 95.83333333333334%;
        }
        .ant-col-push-23 {
          inset-inline-start: 95.83333333333334%;
        }
        .ant-col-pull-23 {
          inset-inline-end: 95.83333333333334%;
        }
        .ant-col-offset-23 {
          margin-inline-start: 95.83333333333334%;
        }
        .ant-col-order-23 {
          order: 23;
        }
        .ant-col-22 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 91.66666666666666%;
          max-width: 91.66666666666666%;
        }
        .ant-col-push-22 {
          inset-inline-start: 91.66666666666666%;
        }
        .ant-col-pull-22 {
          inset-inline-end: 91.66666666666666%;
        }
        .ant-col-offset-22 {
          margin-inline-start: 91.66666666666666%;
        }
        .ant-col-order-22 {
          order: 22;
        }
        .ant-col-21 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 87.5%;
          max-width: 87.5%;
        }
        .ant-col-push-21 {
          inset-inline-start: 87.5%;
        }
        .ant-col-pull-21 {
          inset-inline-end: 87.5%;
        }
        .ant-col-offset-21 {
          margin-inline-start: 87.5%;
        }
        .ant-col-order-21 {
          order: 21;
        }
        .ant-col-20 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 83.33333333333334%;
          max-width: 83.33333333333334%;
        }
        .ant-col-push-20 {
          inset-inline-start: 83.33333333333334%;
        }
        .ant-col-pull-20 {
          inset-inline-end: 83.33333333333334%;
        }
        .ant-col-offset-20 {
          margin-inline-start: 83.33333333333334%;
        }
        .ant-col-order-20 {
          order: 20;
        }
        .ant-col-19 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 79.16666666666666%;
          max-width: 79.16666666666666%;
        }
        .ant-col-push-19 {
          inset-inline-start: 79.16666666666666%;
        }
        .ant-col-pull-19 {
          inset-inline-end: 79.16666666666666%;
        }
        .ant-col-offset-19 {
          margin-inline-start: 79.16666666666666%;
        }
        .ant-col-order-19 {
          order: 19;
        }
        .ant-col-18 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 75%;
          max-width: 75%;
        }
        .ant-col-push-18 {
          inset-inline-start: 75%;
        }
        .ant-col-pull-18 {
          inset-inline-end: 75%;
        }
        .ant-col-offset-18 {
          margin-inline-start: 75%;
        }
        .ant-col-order-18 {
          order: 18;
        }
        .ant-col-17 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 70.83333333333334%;
          max-width: 70.83333333333334%;
        }
        .ant-col-push-17 {
          inset-inline-start: 70.83333333333334%;
        }
        .ant-col-pull-17 {
          inset-inline-end: 70.83333333333334%;
        }
        .ant-col-offset-17 {
          margin-inline-start: 70.83333333333334%;
        }
        .ant-col-order-17 {
          order: 17;
        }
        .ant-col-16 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 66.66666666666666%;
          max-width: 66.66666666666666%;
        }
        .ant-col-push-16 {
          inset-inline-start: 66.66666666666666%;
        }
        .ant-col-pull-16 {
          inset-inline-end: 66.66666666666666%;
        }
        .ant-col-offset-16 {
          margin-inline-start: 66.66666666666666%;
        }
        .ant-col-order-16 {
          order: 16;
        }
        .ant-col-15 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 62.5%;
          max-width: 62.5%;
        }
        .ant-col-push-15 {
          inset-inline-start: 62.5%;
        }
        .ant-col-pull-15 {
          inset-inline-end: 62.5%;
        }
        .ant-col-offset-15 {
          margin-inline-start: 62.5%;
        }
        .ant-col-order-15 {
          order: 15;
        }
        .ant-col-14 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 58.333333333333336%;
          max-width: 58.333333333333336%;
        }
        .ant-col-push-14 {
          inset-inline-start: 58.333333333333336%;
        }
        .ant-col-pull-14 {
          inset-inline-end: 58.333333333333336%;
        }
        .ant-col-offset-14 {
          margin-inline-start: 58.333333333333336%;
        }
        .ant-col-order-14 {
          order: 14;
        }
        .ant-col-13 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 54.166666666666664%;
          max-width: 54.166666666666664%;
        }
        .ant-col-push-13 {
          inset-inline-start: 54.166666666666664%;
        }
        .ant-col-pull-13 {
          inset-inline-end: 54.166666666666664%;
        }
        .ant-col-offset-13 {
          margin-inline-start: 54.166666666666664%;
        }
        .ant-col-order-13 {
          order: 13;
        }
        .ant-col-12 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 50%;
          max-width: 50%;
        }
        .ant-col-push-12 {
          inset-inline-start: 50%;
        }
        .ant-col-pull-12 {
          inset-inline-end: 50%;
        }
        .ant-col-offset-12 {
          margin-inline-start: 50%;
        }
        .ant-col-order-12 {
          order: 12;
        }
        .ant-col-11 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 45.83333333333333%;
          max-width: 45.83333333333333%;
        }
        .ant-col-push-11 {
          inset-inline-start: 45.83333333333333%;
        }
        .ant-col-pull-11 {
          inset-inline-end: 45.83333333333333%;
        }
        .ant-col-offset-11 {
          margin-inline-start: 45.83333333333333%;
        }
        .ant-col-order-11 {
          order: 11;
        }
        .ant-col-10 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 41.66666666666667%;
          max-width: 41.66666666666667%;
        }
        .ant-col-push-10 {
          inset-inline-start: 41.66666666666667%;
        }
        .ant-col-pull-10 {
          inset-inline-end: 41.66666666666667%;
        }
        .ant-col-offset-10 {
          margin-inline-start: 41.66666666666667%;
        }
        .ant-col-order-10 {
          order: 10;
        }
        .ant-col-9 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 37.5%;
          max-width: 37.5%;
        }
        .ant-col-push-9 {
          inset-inline-start: 37.5%;
        }
        .ant-col-pull-9 {
          inset-inline-end: 37.5%;
        }
        .ant-col-offset-9 {
          margin-inline-start: 37.5%;
        }
        .ant-col-order-9 {
          order: 9;
        }
        .ant-col-8 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 33.33333333333333%;
          max-width: 33.33333333333333%;
        }
        .ant-col-push-8 {
          inset-inline-start: 33.33333333333333%;
        }
        .ant-col-pull-8 {
          inset-inline-end: 33.33333333333333%;
        }
        .ant-col-offset-8 {
          margin-inline-start: 33.33333333333333%;
        }
        .ant-col-order-8 {
          order: 8;
        }
        .ant-col-7 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 29.166666666666668%;
          max-width: 29.166666666666668%;
        }
        .ant-col-push-7 {
          inset-inline-start: 29.166666666666668%;
        }
        .ant-col-pull-7 {
          inset-inline-end: 29.166666666666668%;
        }
        .ant-col-offset-7 {
          margin-inline-start: 29.166666666666668%;
        }
        .ant-col-order-7 {
          order: 7;
        }
        .ant-col-6 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 25%;
          max-width: 25%;
        }
        .ant-col-push-6 {
          inset-inline-start: 25%;
        }
        .ant-col-pull-6 {
          inset-inline-end: 25%;
        }
        .ant-col-offset-6 {
          margin-inline-start: 25%;
        }
        .ant-col-order-6 {
          order: 6;
        }
        .ant-col-5 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 20.833333333333336%;
          max-width: 20.833333333333336%;
        }
        .ant-col-push-5 {
          inset-inline-start: 20.833333333333336%;
        }
        .ant-col-pull-5 {
          inset-inline-end: 20.833333333333336%;
        }
        .ant-col-offset-5 {
          margin-inline-start: 20.833333333333336%;
        }
        .ant-col-order-5 {
          order: 5;
        }
        .ant-col-4 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 16.666666666666664%;
          max-width: 16.666666666666664%;
        }
        .ant-col-push-4 {
          inset-inline-start: 16.666666666666664%;
        }
        .ant-col-pull-4 {
          inset-inline-end: 16.666666666666664%;
        }
        .ant-col-offset-4 {
          margin-inline-start: 16.666666666666664%;
        }
        .ant-col-order-4 {
          order: 4;
        }
        .ant-col-3 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 12.5%;
          max-width: 12.5%;
        }
        .ant-col-push-3 {
          inset-inline-start: 12.5%;
        }
        .ant-col-pull-3 {
          inset-inline-end: 12.5%;
        }
        .ant-col-offset-3 {
          margin-inline-start: 12.5%;
        }
        .ant-col-order-3 {
          order: 3;
        }
        .ant-col-2 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 8.333333333333332%;
          max-width: 8.333333333333332%;
        }
        .ant-col-push-2 {
          inset-inline-start: 8.333333333333332%;
        }
        .ant-col-pull-2 {
          inset-inline-end: 8.333333333333332%;
        }
        .ant-col-offset-2 {
          margin-inline-start: 8.333333333333332%;
        }
        .ant-col-order-2 {
          order: 2;
        }
        .ant-col-1 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 4.166666666666666%;
          max-width: 4.166666666666666%;
        }
        .ant-col-push-1 {
          inset-inline-start: 4.166666666666666%;
        }
        .ant-col-pull-1 {
          inset-inline-end: 4.166666666666666%;
        }
        .ant-col-offset-1 {
          margin-inline-start: 4.166666666666666%;
        }
        .ant-col-order-1 {
          order: 1;
        }
        .ant-col-0 {
          display: none;
        }
        .ant-col-push-0 {
          inset-inline-start: auto;
        }
        .ant-col-pull-0 {
          inset-inline-end: auto;
        }
        .ant-col-offset-0 {
          margin-inline-start: 0;
        }
        .ant-col-order-0 {
          order: 0;
        }
        .ant-col-flex {
          flex: var(--ant-col-flex);
        }
        .ant-col-xs-24 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 100%;
          max-width: 100%;
        }
        .ant-col-xs-push-24 {
          inset-inline-start: 100%;
        }
        .ant-col-xs-pull-24 {
          inset-inline-end: 100%;
        }
        .ant-col-xs-offset-24 {
          margin-inline-start: 100%;
        }
        .ant-col-xs-order-24 {
          order: 24;
        }
        .ant-col-xs-23 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 95.83333333333334%;
          max-width: 95.83333333333334%;
        }
        .ant-col-xs-push-23 {
          inset-inline-start: 95.83333333333334%;
        }
        .ant-col-xs-pull-23 {
          inset-inline-end: 95.83333333333334%;
        }
        .ant-col-xs-offset-23 {
          margin-inline-start: 95.83333333333334%;
        }
        .ant-col-xs-order-23 {
          order: 23;
        }
        .ant-col-xs-22 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 91.66666666666666%;
          max-width: 91.66666666666666%;
        }
        .ant-col-xs-push-22 {
          inset-inline-start: 91.66666666666666%;
        }
        .ant-col-xs-pull-22 {
          inset-inline-end: 91.66666666666666%;
        }
        .ant-col-xs-offset-22 {
          margin-inline-start: 91.66666666666666%;
        }
        .ant-col-xs-order-22 {
          order: 22;
        }
        .ant-col-xs-21 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 87.5%;
          max-width: 87.5%;
        }
        .ant-col-xs-push-21 {
          inset-inline-start: 87.5%;
        }
        .ant-col-xs-pull-21 {
          inset-inline-end: 87.5%;
        }
        .ant-col-xs-offset-21 {
          margin-inline-start: 87.5%;
        }
        .ant-col-xs-order-21 {
          order: 21;
        }
        .ant-col-xs-20 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 83.33333333333334%;
          max-width: 83.33333333333334%;
        }
        .ant-col-xs-push-20 {
          inset-inline-start: 83.33333333333334%;
        }
        .ant-col-xs-pull-20 {
          inset-inline-end: 83.33333333333334%;
        }
        .ant-col-xs-offset-20 {
          margin-inline-start: 83.33333333333334%;
        }
        .ant-col-xs-order-20 {
          order: 20;
        }
        .ant-col-xs-19 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 79.16666666666666%;
          max-width: 79.16666666666666%;
        }
        .ant-col-xs-push-19 {
          inset-inline-start: 79.16666666666666%;
        }
        .ant-col-xs-pull-19 {
          inset-inline-end: 79.16666666666666%;
        }
        .ant-col-xs-offset-19 {
          margin-inline-start: 79.16666666666666%;
        }
        .ant-col-xs-order-19 {
          order: 19;
        }
        .ant-col-xs-18 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 75%;
          max-width: 75%;
        }
        .ant-col-xs-push-18 {
          inset-inline-start: 75%;
        }
        .ant-col-xs-pull-18 {
          inset-inline-end: 75%;
        }
        .ant-col-xs-offset-18 {
          margin-inline-start: 75%;
        }
        .ant-col-xs-order-18 {
          order: 18;
        }
        .ant-col-xs-17 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 70.83333333333334%;
          max-width: 70.83333333333334%;
        }
        .ant-col-xs-push-17 {
          inset-inline-start: 70.83333333333334%;
        }
        .ant-col-xs-pull-17 {
          inset-inline-end: 70.83333333333334%;
        }
        .ant-col-xs-offset-17 {
          margin-inline-start: 70.83333333333334%;
        }
        .ant-col-xs-order-17 {
          order: 17;
        }
        .ant-col-xs-16 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 66.66666666666666%;
          max-width: 66.66666666666666%;
        }
        .ant-col-xs-push-16 {
          inset-inline-start: 66.66666666666666%;
        }
        .ant-col-xs-pull-16 {
          inset-inline-end: 66.66666666666666%;
        }
        .ant-col-xs-offset-16 {
          margin-inline-start: 66.66666666666666%;
        }
        .ant-col-xs-order-16 {
          order: 16;
        }
        .ant-col-xs-15 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 62.5%;
          max-width: 62.5%;
        }
        .ant-col-xs-push-15 {
          inset-inline-start: 62.5%;
        }
        .ant-col-xs-pull-15 {
          inset-inline-end: 62.5%;
        }
        .ant-col-xs-offset-15 {
          margin-inline-start: 62.5%;
        }
        .ant-col-xs-order-15 {
          order: 15;
        }
        .ant-col-xs-14 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 58.333333333333336%;
          max-width: 58.333333333333336%;
        }
        .ant-col-xs-push-14 {
          inset-inline-start: 58.333333333333336%;
        }
        .ant-col-xs-pull-14 {
          inset-inline-end: 58.333333333333336%;
        }
        .ant-col-xs-offset-14 {
          margin-inline-start: 58.333333333333336%;
        }
        .ant-col-xs-order-14 {
          order: 14;
        }
        .ant-col-xs-13 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 54.166666666666664%;
          max-width: 54.166666666666664%;
        }
        .ant-col-xs-push-13 {
          inset-inline-start: 54.166666666666664%;
        }
        .ant-col-xs-pull-13 {
          inset-inline-end: 54.166666666666664%;
        }
        .ant-col-xs-offset-13 {
          margin-inline-start: 54.166666666666664%;
        }
        .ant-col-xs-order-13 {
          order: 13;
        }
        .ant-col-xs-12 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 50%;
          max-width: 50%;
        }
        .ant-col-xs-push-12 {
          inset-inline-start: 50%;
        }
        .ant-col-xs-pull-12 {
          inset-inline-end: 50%;
        }
        .ant-col-xs-offset-12 {
          margin-inline-start: 50%;
        }
        .ant-col-xs-order-12 {
          order: 12;
        }
        .ant-col-xs-11 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 45.83333333333333%;
          max-width: 45.83333333333333%;
        }
        .ant-col-xs-push-11 {
          inset-inline-start: 45.83333333333333%;
        }
        .ant-col-xs-pull-11 {
          inset-inline-end: 45.83333333333333%;
        }
        .ant-col-xs-offset-11 {
          margin-inline-start: 45.83333333333333%;
        }
        .ant-col-xs-order-11 {
          order: 11;
        }
        .ant-col-xs-10 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 41.66666666666667%;
          max-width: 41.66666666666667%;
        }
        .ant-col-xs-push-10 {
          inset-inline-start: 41.66666666666667%;
        }
        .ant-col-xs-pull-10 {
          inset-inline-end: 41.66666666666667%;
        }
        .ant-col-xs-offset-10 {
          margin-inline-start: 41.66666666666667%;
        }
        .ant-col-xs-order-10 {
          order: 10;
        }
        .ant-col-xs-9 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 37.5%;
          max-width: 37.5%;
        }
        .ant-col-xs-push-9 {
          inset-inline-start: 37.5%;
        }
        .ant-col-xs-pull-9 {
          inset-inline-end: 37.5%;
        }
        .ant-col-xs-offset-9 {
          margin-inline-start: 37.5%;
        }
        .ant-col-xs-order-9 {
          order: 9;
        }
        .ant-col-xs-8 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 33.33333333333333%;
          max-width: 33.33333333333333%;
        }
        .ant-col-xs-push-8 {
          inset-inline-start: 33.33333333333333%;
        }
        .ant-col-xs-pull-8 {
          inset-inline-end: 33.33333333333333%;
        }
        .ant-col-xs-offset-8 {
          margin-inline-start: 33.33333333333333%;
        }
        .ant-col-xs-order-8 {
          order: 8;
        }
        .ant-col-xs-7 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 29.166666666666668%;
          max-width: 29.166666666666668%;
        }
        .ant-col-xs-push-7 {
          inset-inline-start: 29.166666666666668%;
        }
        .ant-col-xs-pull-7 {
          inset-inline-end: 29.166666666666668%;
        }
        .ant-col-xs-offset-7 {
          margin-inline-start: 29.166666666666668%;
        }
        .ant-col-xs-order-7 {
          order: 7;
        }
        .ant-col-xs-6 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 25%;
          max-width: 25%;
        }
        .ant-col-xs-push-6 {
          inset-inline-start: 25%;
        }
        .ant-col-xs-pull-6 {
          inset-inline-end: 25%;
        }
        .ant-col-xs-offset-6 {
          margin-inline-start: 25%;
        }
        .ant-col-xs-order-6 {
          order: 6;
        }
        .ant-col-xs-5 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 20.833333333333336%;
          max-width: 20.833333333333336%;
        }
        .ant-col-xs-push-5 {
          inset-inline-start: 20.833333333333336%;
        }
        .ant-col-xs-pull-5 {
          inset-inline-end: 20.833333333333336%;
        }
        .ant-col-xs-offset-5 {
          margin-inline-start: 20.833333333333336%;
        }
        .ant-col-xs-order-5 {
          order: 5;
        }
        .ant-col-xs-4 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 16.666666666666664%;
          max-width: 16.666666666666664%;
        }
        .ant-col-xs-push-4 {
          inset-inline-start: 16.666666666666664%;
        }
        .ant-col-xs-pull-4 {
          inset-inline-end: 16.666666666666664%;
        }
        .ant-col-xs-offset-4 {
          margin-inline-start: 16.666666666666664%;
        }
        .ant-col-xs-order-4 {
          order: 4;
        }
        .ant-col-xs-3 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 12.5%;
          max-width: 12.5%;
        }
        .ant-col-xs-push-3 {
          inset-inline-start: 12.5%;
        }
        .ant-col-xs-pull-3 {
          inset-inline-end: 12.5%;
        }
        .ant-col-xs-offset-3 {
          margin-inline-start: 12.5%;
        }
        .ant-col-xs-order-3 {
          order: 3;
        }
        .ant-col-xs-2 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 8.333333333333332%;
          max-width: 8.333333333333332%;
        }
        .ant-col-xs-push-2 {
          inset-inline-start: 8.333333333333332%;
        }
        .ant-col-xs-pull-2 {
          inset-inline-end: 8.333333333333332%;
        }
        .ant-col-xs-offset-2 {
          margin-inline-start: 8.333333333333332%;
        }
        .ant-col-xs-order-2 {
          order: 2;
        }
        .ant-col-xs-1 {
          --ant-display: block;
          display: block;
          display: var(--ant-display);
          flex: 0 0 4.166666666666666%;
          max-width: 4.166666666666666%;
        }
        .ant-col-xs-push-1 {
          inset-inline-start: 4.166666666666666%;
        }
        .ant-col-xs-pull-1 {
          inset-inline-end: 4.166666666666666%;
        }
        .ant-col-xs-offset-1 {
          margin-inline-start: 4.166666666666666%;
        }
        .ant-col-xs-order-1 {
          order: 1;
        }
        .ant-col-xs-0 {
          display: none;
        }
        .ant-col-push-0 {
          inset-inline-start: auto;
        }
        .ant-col-pull-0 {
          inset-inline-end: auto;
        }
        .ant-col-xs-push-0 {
          inset-inline-start: auto;
        }
        .ant-col-xs-pull-0 {
          inset-inline-end: auto;
        }
        .ant-col-xs-offset-0 {
          margin-inline-start: 0;
        }
        .ant-col-xs-order-0 {
          order: 0;
        }
        .ant-col-xs-flex {
          flex: var(--ant-col-xs-flex);
        }
        @media (min-width: 576px) {
          .ant-col-sm-24 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-col-sm-push-24 {
            inset-inline-start: 100%;
          }
          .ant-col-sm-pull-24 {
            inset-inline-end: 100%;
          }
          .ant-col-sm-offset-24 {
            margin-inline-start: 100%;
          }
          .ant-col-sm-order-24 {
            order: 24;
          }
          .ant-col-sm-23 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 95.83333333333334%;
            max-width: 95.83333333333334%;
          }
          .ant-col-sm-push-23 {
            inset-inline-start: 95.83333333333334%;
          }
          .ant-col-sm-pull-23 {
            inset-inline-end: 95.83333333333334%;
          }
          .ant-col-sm-offset-23 {
            margin-inline-start: 95.83333333333334%;
          }
          .ant-col-sm-order-23 {
            order: 23;
          }
          .ant-col-sm-22 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 91.66666666666666%;
            max-width: 91.66666666666666%;
          }
          .ant-col-sm-push-22 {
            inset-inline-start: 91.66666666666666%;
          }
          .ant-col-sm-pull-22 {
            inset-inline-end: 91.66666666666666%;
          }
          .ant-col-sm-offset-22 {
            margin-inline-start: 91.66666666666666%;
          }
          .ant-col-sm-order-22 {
            order: 22;
          }
          .ant-col-sm-21 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 87.5%;
            max-width: 87.5%;
          }
          .ant-col-sm-push-21 {
            inset-inline-start: 87.5%;
          }
          .ant-col-sm-pull-21 {
            inset-inline-end: 87.5%;
          }
          .ant-col-sm-offset-21 {
            margin-inline-start: 87.5%;
          }
          .ant-col-sm-order-21 {
            order: 21;
          }
          .ant-col-sm-20 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 83.33333333333334%;
            max-width: 83.33333333333334%;
          }
          .ant-col-sm-push-20 {
            inset-inline-start: 83.33333333333334%;
          }
          .ant-col-sm-pull-20 {
            inset-inline-end: 83.33333333333334%;
          }
          .ant-col-sm-offset-20 {
            margin-inline-start: 83.33333333333334%;
          }
          .ant-col-sm-order-20 {
            order: 20;
          }
          .ant-col-sm-19 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 79.16666666666666%;
            max-width: 79.16666666666666%;
          }
          .ant-col-sm-push-19 {
            inset-inline-start: 79.16666666666666%;
          }
          .ant-col-sm-pull-19 {
            inset-inline-end: 79.16666666666666%;
          }
          .ant-col-sm-offset-19 {
            margin-inline-start: 79.16666666666666%;
          }
          .ant-col-sm-order-19 {
            order: 19;
          }
          .ant-col-sm-18 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 75%;
            max-width: 75%;
          }
          .ant-col-sm-push-18 {
            inset-inline-start: 75%;
          }
          .ant-col-sm-pull-18 {
            inset-inline-end: 75%;
          }
          .ant-col-sm-offset-18 {
            margin-inline-start: 75%;
          }
          .ant-col-sm-order-18 {
            order: 18;
          }
          .ant-col-sm-17 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 70.83333333333334%;
            max-width: 70.83333333333334%;
          }
          .ant-col-sm-push-17 {
            inset-inline-start: 70.83333333333334%;
          }
          .ant-col-sm-pull-17 {
            inset-inline-end: 70.83333333333334%;
          }
          .ant-col-sm-offset-17 {
            margin-inline-start: 70.83333333333334%;
          }
          .ant-col-sm-order-17 {
            order: 17;
          }
          .ant-col-sm-16 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 66.66666666666666%;
            max-width: 66.66666666666666%;
          }
          .ant-col-sm-push-16 {
            inset-inline-start: 66.66666666666666%;
          }
          .ant-col-sm-pull-16 {
            inset-inline-end: 66.66666666666666%;
          }
          .ant-col-sm-offset-16 {
            margin-inline-start: 66.66666666666666%;
          }
          .ant-col-sm-order-16 {
            order: 16;
          }
          .ant-col-sm-15 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 62.5%;
            max-width: 62.5%;
          }
          .ant-col-sm-push-15 {
            inset-inline-start: 62.5%;
          }
          .ant-col-sm-pull-15 {
            inset-inline-end: 62.5%;
          }
          .ant-col-sm-offset-15 {
            margin-inline-start: 62.5%;
          }
          .ant-col-sm-order-15 {
            order: 15;
          }
          .ant-col-sm-14 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 58.333333333333336%;
            max-width: 58.333333333333336%;
          }
          .ant-col-sm-push-14 {
            inset-inline-start: 58.333333333333336%;
          }
          .ant-col-sm-pull-14 {
            inset-inline-end: 58.333333333333336%;
          }
          .ant-col-sm-offset-14 {
            margin-inline-start: 58.333333333333336%;
          }
          .ant-col-sm-order-14 {
            order: 14;
          }
          .ant-col-sm-13 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 54.166666666666664%;
            max-width: 54.166666666666664%;
          }
          .ant-col-sm-push-13 {
            inset-inline-start: 54.166666666666664%;
          }
          .ant-col-sm-pull-13 {
            inset-inline-end: 54.166666666666664%;
          }
          .ant-col-sm-offset-13 {
            margin-inline-start: 54.166666666666664%;
          }
          .ant-col-sm-order-13 {
            order: 13;
          }
          .ant-col-sm-12 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 50%;
            max-width: 50%;
          }
          .ant-col-sm-push-12 {
            inset-inline-start: 50%;
          }
          .ant-col-sm-pull-12 {
            inset-inline-end: 50%;
          }
          .ant-col-sm-offset-12 {
            margin-inline-start: 50%;
          }
          .ant-col-sm-order-12 {
            order: 12;
          }
          .ant-col-sm-11 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 45.83333333333333%;
            max-width: 45.83333333333333%;
          }
          .ant-col-sm-push-11 {
            inset-inline-start: 45.83333333333333%;
          }
          .ant-col-sm-pull-11 {
            inset-inline-end: 45.83333333333333%;
          }
          .ant-col-sm-offset-11 {
            margin-inline-start: 45.83333333333333%;
          }
          .ant-col-sm-order-11 {
            order: 11;
          }
          .ant-col-sm-10 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 41.66666666666667%;
            max-width: 41.66666666666667%;
          }
          .ant-col-sm-push-10 {
            inset-inline-start: 41.66666666666667%;
          }
          .ant-col-sm-pull-10 {
            inset-inline-end: 41.66666666666667%;
          }
          .ant-col-sm-offset-10 {
            margin-inline-start: 41.66666666666667%;
          }
          .ant-col-sm-order-10 {
            order: 10;
          }
          .ant-col-sm-9 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 37.5%;
            max-width: 37.5%;
          }
          .ant-col-sm-push-9 {
            inset-inline-start: 37.5%;
          }
          .ant-col-sm-pull-9 {
            inset-inline-end: 37.5%;
          }
          .ant-col-sm-offset-9 {
            margin-inline-start: 37.5%;
          }
          .ant-col-sm-order-9 {
            order: 9;
          }
          .ant-col-sm-8 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 33.33333333333333%;
            max-width: 33.33333333333333%;
          }
          .ant-col-sm-push-8 {
            inset-inline-start: 33.33333333333333%;
          }
          .ant-col-sm-pull-8 {
            inset-inline-end: 33.33333333333333%;
          }
          .ant-col-sm-offset-8 {
            margin-inline-start: 33.33333333333333%;
          }
          .ant-col-sm-order-8 {
            order: 8;
          }
          .ant-col-sm-7 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 29.166666666666668%;
            max-width: 29.166666666666668%;
          }
          .ant-col-sm-push-7 {
            inset-inline-start: 29.166666666666668%;
          }
          .ant-col-sm-pull-7 {
            inset-inline-end: 29.166666666666668%;
          }
          .ant-col-sm-offset-7 {
            margin-inline-start: 29.166666666666668%;
          }
          .ant-col-sm-order-7 {
            order: 7;
          }
          .ant-col-sm-6 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 25%;
            max-width: 25%;
          }
          .ant-col-sm-push-6 {
            inset-inline-start: 25%;
          }
          .ant-col-sm-pull-6 {
            inset-inline-end: 25%;
          }
          .ant-col-sm-offset-6 {
            margin-inline-start: 25%;
          }
          .ant-col-sm-order-6 {
            order: 6;
          }
          .ant-col-sm-5 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 20.833333333333336%;
            max-width: 20.833333333333336%;
          }
          .ant-col-sm-push-5 {
            inset-inline-start: 20.833333333333336%;
          }
          .ant-col-sm-pull-5 {
            inset-inline-end: 20.833333333333336%;
          }
          .ant-col-sm-offset-5 {
            margin-inline-start: 20.833333333333336%;
          }
          .ant-col-sm-order-5 {
            order: 5;
          }
          .ant-col-sm-4 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 16.666666666666664%;
            max-width: 16.666666666666664%;
          }
          .ant-col-sm-push-4 {
            inset-inline-start: 16.666666666666664%;
          }
          .ant-col-sm-pull-4 {
            inset-inline-end: 16.666666666666664%;
          }
          .ant-col-sm-offset-4 {
            margin-inline-start: 16.666666666666664%;
          }
          .ant-col-sm-order-4 {
            order: 4;
          }
          .ant-col-sm-3 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 12.5%;
            max-width: 12.5%;
          }
          .ant-col-sm-push-3 {
            inset-inline-start: 12.5%;
          }
          .ant-col-sm-pull-3 {
            inset-inline-end: 12.5%;
          }
          .ant-col-sm-offset-3 {
            margin-inline-start: 12.5%;
          }
          .ant-col-sm-order-3 {
            order: 3;
          }
          .ant-col-sm-2 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 8.333333333333332%;
            max-width: 8.333333333333332%;
          }
          .ant-col-sm-push-2 {
            inset-inline-start: 8.333333333333332%;
          }
          .ant-col-sm-pull-2 {
            inset-inline-end: 8.333333333333332%;
          }
          .ant-col-sm-offset-2 {
            margin-inline-start: 8.333333333333332%;
          }
          .ant-col-sm-order-2 {
            order: 2;
          }
          .ant-col-sm-1 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 4.166666666666666%;
            max-width: 4.166666666666666%;
          }
          .ant-col-sm-push-1 {
            inset-inline-start: 4.166666666666666%;
          }
          .ant-col-sm-pull-1 {
            inset-inline-end: 4.166666666666666%;
          }
          .ant-col-sm-offset-1 {
            margin-inline-start: 4.166666666666666%;
          }
          .ant-col-sm-order-1 {
            order: 1;
          }
          .ant-col-sm-0 {
            display: none;
          }
          .ant-col-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-sm-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-sm-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-sm-offset-0 {
            margin-inline-start: 0;
          }
          .ant-col-sm-order-0 {
            order: 0;
          }
          .ant-col-sm-flex {
            flex: var(--ant-col-sm-flex);
          }
        }
        @media (min-width: 768px) {
          .ant-col-md-24 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-col-md-push-24 {
            inset-inline-start: 100%;
          }
          .ant-col-md-pull-24 {
            inset-inline-end: 100%;
          }
          .ant-col-md-offset-24 {
            margin-inline-start: 100%;
          }
          .ant-col-md-order-24 {
            order: 24;
          }
          .ant-col-md-23 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 95.83333333333334%;
            max-width: 95.83333333333334%;
          }
          .ant-col-md-push-23 {
            inset-inline-start: 95.83333333333334%;
          }
          .ant-col-md-pull-23 {
            inset-inline-end: 95.83333333333334%;
          }
          .ant-col-md-offset-23 {
            margin-inline-start: 95.83333333333334%;
          }
          .ant-col-md-order-23 {
            order: 23;
          }
          .ant-col-md-22 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 91.66666666666666%;
            max-width: 91.66666666666666%;
          }
          .ant-col-md-push-22 {
            inset-inline-start: 91.66666666666666%;
          }
          .ant-col-md-pull-22 {
            inset-inline-end: 91.66666666666666%;
          }
          .ant-col-md-offset-22 {
            margin-inline-start: 91.66666666666666%;
          }
          .ant-col-md-order-22 {
            order: 22;
          }
          .ant-col-md-21 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 87.5%;
            max-width: 87.5%;
          }
          .ant-col-md-push-21 {
            inset-inline-start: 87.5%;
          }
          .ant-col-md-pull-21 {
            inset-inline-end: 87.5%;
          }
          .ant-col-md-offset-21 {
            margin-inline-start: 87.5%;
          }
          .ant-col-md-order-21 {
            order: 21;
          }
          .ant-col-md-20 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 83.33333333333334%;
            max-width: 83.33333333333334%;
          }
          .ant-col-md-push-20 {
            inset-inline-start: 83.33333333333334%;
          }
          .ant-col-md-pull-20 {
            inset-inline-end: 83.33333333333334%;
          }
          .ant-col-md-offset-20 {
            margin-inline-start: 83.33333333333334%;
          }
          .ant-col-md-order-20 {
            order: 20;
          }
          .ant-col-md-19 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 79.16666666666666%;
            max-width: 79.16666666666666%;
          }
          .ant-col-md-push-19 {
            inset-inline-start: 79.16666666666666%;
          }
          .ant-col-md-pull-19 {
            inset-inline-end: 79.16666666666666%;
          }
          .ant-col-md-offset-19 {
            margin-inline-start: 79.16666666666666%;
          }
          .ant-col-md-order-19 {
            order: 19;
          }
          .ant-col-md-18 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 75%;
            max-width: 75%;
          }
          .ant-col-md-push-18 {
            inset-inline-start: 75%;
          }
          .ant-col-md-pull-18 {
            inset-inline-end: 75%;
          }
          .ant-col-md-offset-18 {
            margin-inline-start: 75%;
          }
          .ant-col-md-order-18 {
            order: 18;
          }
          .ant-col-md-17 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 70.83333333333334%;
            max-width: 70.83333333333334%;
          }
          .ant-col-md-push-17 {
            inset-inline-start: 70.83333333333334%;
          }
          .ant-col-md-pull-17 {
            inset-inline-end: 70.83333333333334%;
          }
          .ant-col-md-offset-17 {
            margin-inline-start: 70.83333333333334%;
          }
          .ant-col-md-order-17 {
            order: 17;
          }
          .ant-col-md-16 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 66.66666666666666%;
            max-width: 66.66666666666666%;
          }
          .ant-col-md-push-16 {
            inset-inline-start: 66.66666666666666%;
          }
          .ant-col-md-pull-16 {
            inset-inline-end: 66.66666666666666%;
          }
          .ant-col-md-offset-16 {
            margin-inline-start: 66.66666666666666%;
          }
          .ant-col-md-order-16 {
            order: 16;
          }
          .ant-col-md-15 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 62.5%;
            max-width: 62.5%;
          }
          .ant-col-md-push-15 {
            inset-inline-start: 62.5%;
          }
          .ant-col-md-pull-15 {
            inset-inline-end: 62.5%;
          }
          .ant-col-md-offset-15 {
            margin-inline-start: 62.5%;
          }
          .ant-col-md-order-15 {
            order: 15;
          }
          .ant-col-md-14 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 58.333333333333336%;
            max-width: 58.333333333333336%;
          }
          .ant-col-md-push-14 {
            inset-inline-start: 58.333333333333336%;
          }
          .ant-col-md-pull-14 {
            inset-inline-end: 58.333333333333336%;
          }
          .ant-col-md-offset-14 {
            margin-inline-start: 58.333333333333336%;
          }
          .ant-col-md-order-14 {
            order: 14;
          }
          .ant-col-md-13 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 54.166666666666664%;
            max-width: 54.166666666666664%;
          }
          .ant-col-md-push-13 {
            inset-inline-start: 54.166666666666664%;
          }
          .ant-col-md-pull-13 {
            inset-inline-end: 54.166666666666664%;
          }
          .ant-col-md-offset-13 {
            margin-inline-start: 54.166666666666664%;
          }
          .ant-col-md-order-13 {
            order: 13;
          }
          .ant-col-md-12 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 50%;
            max-width: 50%;
          }
          .ant-col-md-push-12 {
            inset-inline-start: 50%;
          }
          .ant-col-md-pull-12 {
            inset-inline-end: 50%;
          }
          .ant-col-md-offset-12 {
            margin-inline-start: 50%;
          }
          .ant-col-md-order-12 {
            order: 12;
          }
          .ant-col-md-11 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 45.83333333333333%;
            max-width: 45.83333333333333%;
          }
          .ant-col-md-push-11 {
            inset-inline-start: 45.83333333333333%;
          }
          .ant-col-md-pull-11 {
            inset-inline-end: 45.83333333333333%;
          }
          .ant-col-md-offset-11 {
            margin-inline-start: 45.83333333333333%;
          }
          .ant-col-md-order-11 {
            order: 11;
          }
          .ant-col-md-10 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 41.66666666666667%;
            max-width: 41.66666666666667%;
          }
          .ant-col-md-push-10 {
            inset-inline-start: 41.66666666666667%;
          }
          .ant-col-md-pull-10 {
            inset-inline-end: 41.66666666666667%;
          }
          .ant-col-md-offset-10 {
            margin-inline-start: 41.66666666666667%;
          }
          .ant-col-md-order-10 {
            order: 10;
          }
          .ant-col-md-9 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 37.5%;
            max-width: 37.5%;
          }
          .ant-col-md-push-9 {
            inset-inline-start: 37.5%;
          }
          .ant-col-md-pull-9 {
            inset-inline-end: 37.5%;
          }
          .ant-col-md-offset-9 {
            margin-inline-start: 37.5%;
          }
          .ant-col-md-order-9 {
            order: 9;
          }
          .ant-col-md-8 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 33.33333333333333%;
            max-width: 33.33333333333333%;
          }
          .ant-col-md-push-8 {
            inset-inline-start: 33.33333333333333%;
          }
          .ant-col-md-pull-8 {
            inset-inline-end: 33.33333333333333%;
          }
          .ant-col-md-offset-8 {
            margin-inline-start: 33.33333333333333%;
          }
          .ant-col-md-order-8 {
            order: 8;
          }
          .ant-col-md-7 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 29.166666666666668%;
            max-width: 29.166666666666668%;
          }
          .ant-col-md-push-7 {
            inset-inline-start: 29.166666666666668%;
          }
          .ant-col-md-pull-7 {
            inset-inline-end: 29.166666666666668%;
          }
          .ant-col-md-offset-7 {
            margin-inline-start: 29.166666666666668%;
          }
          .ant-col-md-order-7 {
            order: 7;
          }
          .ant-col-md-6 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 25%;
            max-width: 25%;
          }
          .ant-col-md-push-6 {
            inset-inline-start: 25%;
          }
          .ant-col-md-pull-6 {
            inset-inline-end: 25%;
          }
          .ant-col-md-offset-6 {
            margin-inline-start: 25%;
          }
          .ant-col-md-order-6 {
            order: 6;
          }
          .ant-col-md-5 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 20.833333333333336%;
            max-width: 20.833333333333336%;
          }
          .ant-col-md-push-5 {
            inset-inline-start: 20.833333333333336%;
          }
          .ant-col-md-pull-5 {
            inset-inline-end: 20.833333333333336%;
          }
          .ant-col-md-offset-5 {
            margin-inline-start: 20.833333333333336%;
          }
          .ant-col-md-order-5 {
            order: 5;
          }
          .ant-col-md-4 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 16.666666666666664%;
            max-width: 16.666666666666664%;
          }
          .ant-col-md-push-4 {
            inset-inline-start: 16.666666666666664%;
          }
          .ant-col-md-pull-4 {
            inset-inline-end: 16.666666666666664%;
          }
          .ant-col-md-offset-4 {
            margin-inline-start: 16.666666666666664%;
          }
          .ant-col-md-order-4 {
            order: 4;
          }
          .ant-col-md-3 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 12.5%;
            max-width: 12.5%;
          }
          .ant-col-md-push-3 {
            inset-inline-start: 12.5%;
          }
          .ant-col-md-pull-3 {
            inset-inline-end: 12.5%;
          }
          .ant-col-md-offset-3 {
            margin-inline-start: 12.5%;
          }
          .ant-col-md-order-3 {
            order: 3;
          }
          .ant-col-md-2 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 8.333333333333332%;
            max-width: 8.333333333333332%;
          }
          .ant-col-md-push-2 {
            inset-inline-start: 8.333333333333332%;
          }
          .ant-col-md-pull-2 {
            inset-inline-end: 8.333333333333332%;
          }
          .ant-col-md-offset-2 {
            margin-inline-start: 8.333333333333332%;
          }
          .ant-col-md-order-2 {
            order: 2;
          }
          .ant-col-md-1 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 4.166666666666666%;
            max-width: 4.166666666666666%;
          }
          .ant-col-md-push-1 {
            inset-inline-start: 4.166666666666666%;
          }
          .ant-col-md-pull-1 {
            inset-inline-end: 4.166666666666666%;
          }
          .ant-col-md-offset-1 {
            margin-inline-start: 4.166666666666666%;
          }
          .ant-col-md-order-1 {
            order: 1;
          }
          .ant-col-md-0 {
            display: none;
          }
          .ant-col-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-md-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-md-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-md-offset-0 {
            margin-inline-start: 0;
          }
          .ant-col-md-order-0 {
            order: 0;
          }
          .ant-col-md-flex {
            flex: var(--ant-col-md-flex);
          }
        }
        @media (min-width: 992px) {
          .ant-col-lg-24 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-col-lg-push-24 {
            inset-inline-start: 100%;
          }
          .ant-col-lg-pull-24 {
            inset-inline-end: 100%;
          }
          .ant-col-lg-offset-24 {
            margin-inline-start: 100%;
          }
          .ant-col-lg-order-24 {
            order: 24;
          }
          .ant-col-lg-23 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 95.83333333333334%;
            max-width: 95.83333333333334%;
          }
          .ant-col-lg-push-23 {
            inset-inline-start: 95.83333333333334%;
          }
          .ant-col-lg-pull-23 {
            inset-inline-end: 95.83333333333334%;
          }
          .ant-col-lg-offset-23 {
            margin-inline-start: 95.83333333333334%;
          }
          .ant-col-lg-order-23 {
            order: 23;
          }
          .ant-col-lg-22 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 91.66666666666666%;
            max-width: 91.66666666666666%;
          }
          .ant-col-lg-push-22 {
            inset-inline-start: 91.66666666666666%;
          }
          .ant-col-lg-pull-22 {
            inset-inline-end: 91.66666666666666%;
          }
          .ant-col-lg-offset-22 {
            margin-inline-start: 91.66666666666666%;
          }
          .ant-col-lg-order-22 {
            order: 22;
          }
          .ant-col-lg-21 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 87.5%;
            max-width: 87.5%;
          }
          .ant-col-lg-push-21 {
            inset-inline-start: 87.5%;
          }
          .ant-col-lg-pull-21 {
            inset-inline-end: 87.5%;
          }
          .ant-col-lg-offset-21 {
            margin-inline-start: 87.5%;
          }
          .ant-col-lg-order-21 {
            order: 21;
          }
          .ant-col-lg-20 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 83.33333333333334%;
            max-width: 83.33333333333334%;
          }
          .ant-col-lg-push-20 {
            inset-inline-start: 83.33333333333334%;
          }
          .ant-col-lg-pull-20 {
            inset-inline-end: 83.33333333333334%;
          }
          .ant-col-lg-offset-20 {
            margin-inline-start: 83.33333333333334%;
          }
          .ant-col-lg-order-20 {
            order: 20;
          }
          .ant-col-lg-19 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 79.16666666666666%;
            max-width: 79.16666666666666%;
          }
          .ant-col-lg-push-19 {
            inset-inline-start: 79.16666666666666%;
          }
          .ant-col-lg-pull-19 {
            inset-inline-end: 79.16666666666666%;
          }
          .ant-col-lg-offset-19 {
            margin-inline-start: 79.16666666666666%;
          }
          .ant-col-lg-order-19 {
            order: 19;
          }
          .ant-col-lg-18 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 75%;
            max-width: 75%;
          }
          .ant-col-lg-push-18 {
            inset-inline-start: 75%;
          }
          .ant-col-lg-pull-18 {
            inset-inline-end: 75%;
          }
          .ant-col-lg-offset-18 {
            margin-inline-start: 75%;
          }
          .ant-col-lg-order-18 {
            order: 18;
          }
          .ant-col-lg-17 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 70.83333333333334%;
            max-width: 70.83333333333334%;
          }
          .ant-col-lg-push-17 {
            inset-inline-start: 70.83333333333334%;
          }
          .ant-col-lg-pull-17 {
            inset-inline-end: 70.83333333333334%;
          }
          .ant-col-lg-offset-17 {
            margin-inline-start: 70.83333333333334%;
          }
          .ant-col-lg-order-17 {
            order: 17;
          }
          .ant-col-lg-16 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 66.66666666666666%;
            max-width: 66.66666666666666%;
          }
          .ant-col-lg-push-16 {
            inset-inline-start: 66.66666666666666%;
          }
          .ant-col-lg-pull-16 {
            inset-inline-end: 66.66666666666666%;
          }
          .ant-col-lg-offset-16 {
            margin-inline-start: 66.66666666666666%;
          }
          .ant-col-lg-order-16 {
            order: 16;
          }
          .ant-col-lg-15 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 62.5%;
            max-width: 62.5%;
          }
          .ant-col-lg-push-15 {
            inset-inline-start: 62.5%;
          }
          .ant-col-lg-pull-15 {
            inset-inline-end: 62.5%;
          }
          .ant-col-lg-offset-15 {
            margin-inline-start: 62.5%;
          }
          .ant-col-lg-order-15 {
            order: 15;
          }
          .ant-col-lg-14 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 58.333333333333336%;
            max-width: 58.333333333333336%;
          }
          .ant-col-lg-push-14 {
            inset-inline-start: 58.333333333333336%;
          }
          .ant-col-lg-pull-14 {
            inset-inline-end: 58.333333333333336%;
          }
          .ant-col-lg-offset-14 {
            margin-inline-start: 58.333333333333336%;
          }
          .ant-col-lg-order-14 {
            order: 14;
          }
          .ant-col-lg-13 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 54.166666666666664%;
            max-width: 54.166666666666664%;
          }
          .ant-col-lg-push-13 {
            inset-inline-start: 54.166666666666664%;
          }
          .ant-col-lg-pull-13 {
            inset-inline-end: 54.166666666666664%;
          }
          .ant-col-lg-offset-13 {
            margin-inline-start: 54.166666666666664%;
          }
          .ant-col-lg-order-13 {
            order: 13;
          }
          .ant-col-lg-12 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 50%;
            max-width: 50%;
          }
          .ant-col-lg-push-12 {
            inset-inline-start: 50%;
          }
          .ant-col-lg-pull-12 {
            inset-inline-end: 50%;
          }
          .ant-col-lg-offset-12 {
            margin-inline-start: 50%;
          }
          .ant-col-lg-order-12 {
            order: 12;
          }
          .ant-col-lg-11 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 45.83333333333333%;
            max-width: 45.83333333333333%;
          }
          .ant-col-lg-push-11 {
            inset-inline-start: 45.83333333333333%;
          }
          .ant-col-lg-pull-11 {
            inset-inline-end: 45.83333333333333%;
          }
          .ant-col-lg-offset-11 {
            margin-inline-start: 45.83333333333333%;
          }
          .ant-col-lg-order-11 {
            order: 11;
          }
          .ant-col-lg-10 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 41.66666666666667%;
            max-width: 41.66666666666667%;
          }
          .ant-col-lg-push-10 {
            inset-inline-start: 41.66666666666667%;
          }
          .ant-col-lg-pull-10 {
            inset-inline-end: 41.66666666666667%;
          }
          .ant-col-lg-offset-10 {
            margin-inline-start: 41.66666666666667%;
          }
          .ant-col-lg-order-10 {
            order: 10;
          }
          .ant-col-lg-9 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 37.5%;
            max-width: 37.5%;
          }
          .ant-col-lg-push-9 {
            inset-inline-start: 37.5%;
          }
          .ant-col-lg-pull-9 {
            inset-inline-end: 37.5%;
          }
          .ant-col-lg-offset-9 {
            margin-inline-start: 37.5%;
          }
          .ant-col-lg-order-9 {
            order: 9;
          }
          .ant-col-lg-8 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 33.33333333333333%;
            max-width: 33.33333333333333%;
          }
          .ant-col-lg-push-8 {
            inset-inline-start: 33.33333333333333%;
          }
          .ant-col-lg-pull-8 {
            inset-inline-end: 33.33333333333333%;
          }
          .ant-col-lg-offset-8 {
            margin-inline-start: 33.33333333333333%;
          }
          .ant-col-lg-order-8 {
            order: 8;
          }
          .ant-col-lg-7 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 29.166666666666668%;
            max-width: 29.166666666666668%;
          }
          .ant-col-lg-push-7 {
            inset-inline-start: 29.166666666666668%;
          }
          .ant-col-lg-pull-7 {
            inset-inline-end: 29.166666666666668%;
          }
          .ant-col-lg-offset-7 {
            margin-inline-start: 29.166666666666668%;
          }
          .ant-col-lg-order-7 {
            order: 7;
          }
          .ant-col-lg-6 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 25%;
            max-width: 25%;
          }
          .ant-col-lg-push-6 {
            inset-inline-start: 25%;
          }
          .ant-col-lg-pull-6 {
            inset-inline-end: 25%;
          }
          .ant-col-lg-offset-6 {
            margin-inline-start: 25%;
          }
          .ant-col-lg-order-6 {
            order: 6;
          }
          .ant-col-lg-5 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 20.833333333333336%;
            max-width: 20.833333333333336%;
          }
          .ant-col-lg-push-5 {
            inset-inline-start: 20.833333333333336%;
          }
          .ant-col-lg-pull-5 {
            inset-inline-end: 20.833333333333336%;
          }
          .ant-col-lg-offset-5 {
            margin-inline-start: 20.833333333333336%;
          }
          .ant-col-lg-order-5 {
            order: 5;
          }
          .ant-col-lg-4 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 16.666666666666664%;
            max-width: 16.666666666666664%;
          }
          .ant-col-lg-push-4 {
            inset-inline-start: 16.666666666666664%;
          }
          .ant-col-lg-pull-4 {
            inset-inline-end: 16.666666666666664%;
          }
          .ant-col-lg-offset-4 {
            margin-inline-start: 16.666666666666664%;
          }
          .ant-col-lg-order-4 {
            order: 4;
          }
          .ant-col-lg-3 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 12.5%;
            max-width: 12.5%;
          }
          .ant-col-lg-push-3 {
            inset-inline-start: 12.5%;
          }
          .ant-col-lg-pull-3 {
            inset-inline-end: 12.5%;
          }
          .ant-col-lg-offset-3 {
            margin-inline-start: 12.5%;
          }
          .ant-col-lg-order-3 {
            order: 3;
          }
          .ant-col-lg-2 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 8.333333333333332%;
            max-width: 8.333333333333332%;
          }
          .ant-col-lg-push-2 {
            inset-inline-start: 8.333333333333332%;
          }
          .ant-col-lg-pull-2 {
            inset-inline-end: 8.333333333333332%;
          }
          .ant-col-lg-offset-2 {
            margin-inline-start: 8.333333333333332%;
          }
          .ant-col-lg-order-2 {
            order: 2;
          }
          .ant-col-lg-1 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 4.166666666666666%;
            max-width: 4.166666666666666%;
          }
          .ant-col-lg-push-1 {
            inset-inline-start: 4.166666666666666%;
          }
          .ant-col-lg-pull-1 {
            inset-inline-end: 4.166666666666666%;
          }
          .ant-col-lg-offset-1 {
            margin-inline-start: 4.166666666666666%;
          }
          .ant-col-lg-order-1 {
            order: 1;
          }
          .ant-col-lg-0 {
            display: none;
          }
          .ant-col-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-lg-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-lg-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-lg-offset-0 {
            margin-inline-start: 0;
          }
          .ant-col-lg-order-0 {
            order: 0;
          }
          .ant-col-lg-flex {
            flex: var(--ant-col-lg-flex);
          }
        }
        @media (min-width: 1200px) {
          .ant-col-xl-24 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-col-xl-push-24 {
            inset-inline-start: 100%;
          }
          .ant-col-xl-pull-24 {
            inset-inline-end: 100%;
          }
          .ant-col-xl-offset-24 {
            margin-inline-start: 100%;
          }
          .ant-col-xl-order-24 {
            order: 24;
          }
          .ant-col-xl-23 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 95.83333333333334%;
            max-width: 95.83333333333334%;
          }
          .ant-col-xl-push-23 {
            inset-inline-start: 95.83333333333334%;
          }
          .ant-col-xl-pull-23 {
            inset-inline-end: 95.83333333333334%;
          }
          .ant-col-xl-offset-23 {
            margin-inline-start: 95.83333333333334%;
          }
          .ant-col-xl-order-23 {
            order: 23;
          }
          .ant-col-xl-22 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 91.66666666666666%;
            max-width: 91.66666666666666%;
          }
          .ant-col-xl-push-22 {
            inset-inline-start: 91.66666666666666%;
          }
          .ant-col-xl-pull-22 {
            inset-inline-end: 91.66666666666666%;
          }
          .ant-col-xl-offset-22 {
            margin-inline-start: 91.66666666666666%;
          }
          .ant-col-xl-order-22 {
            order: 22;
          }
          .ant-col-xl-21 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 87.5%;
            max-width: 87.5%;
          }
          .ant-col-xl-push-21 {
            inset-inline-start: 87.5%;
          }
          .ant-col-xl-pull-21 {
            inset-inline-end: 87.5%;
          }
          .ant-col-xl-offset-21 {
            margin-inline-start: 87.5%;
          }
          .ant-col-xl-order-21 {
            order: 21;
          }
          .ant-col-xl-20 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 83.33333333333334%;
            max-width: 83.33333333333334%;
          }
          .ant-col-xl-push-20 {
            inset-inline-start: 83.33333333333334%;
          }
          .ant-col-xl-pull-20 {
            inset-inline-end: 83.33333333333334%;
          }
          .ant-col-xl-offset-20 {
            margin-inline-start: 83.33333333333334%;
          }
          .ant-col-xl-order-20 {
            order: 20;
          }
          .ant-col-xl-19 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 79.16666666666666%;
            max-width: 79.16666666666666%;
          }
          .ant-col-xl-push-19 {
            inset-inline-start: 79.16666666666666%;
          }
          .ant-col-xl-pull-19 {
            inset-inline-end: 79.16666666666666%;
          }
          .ant-col-xl-offset-19 {
            margin-inline-start: 79.16666666666666%;
          }
          .ant-col-xl-order-19 {
            order: 19;
          }
          .ant-col-xl-18 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 75%;
            max-width: 75%;
          }
          .ant-col-xl-push-18 {
            inset-inline-start: 75%;
          }
          .ant-col-xl-pull-18 {
            inset-inline-end: 75%;
          }
          .ant-col-xl-offset-18 {
            margin-inline-start: 75%;
          }
          .ant-col-xl-order-18 {
            order: 18;
          }
          .ant-col-xl-17 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 70.83333333333334%;
            max-width: 70.83333333333334%;
          }
          .ant-col-xl-push-17 {
            inset-inline-start: 70.83333333333334%;
          }
          .ant-col-xl-pull-17 {
            inset-inline-end: 70.83333333333334%;
          }
          .ant-col-xl-offset-17 {
            margin-inline-start: 70.83333333333334%;
          }
          .ant-col-xl-order-17 {
            order: 17;
          }
          .ant-col-xl-16 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 66.66666666666666%;
            max-width: 66.66666666666666%;
          }
          .ant-col-xl-push-16 {
            inset-inline-start: 66.66666666666666%;
          }
          .ant-col-xl-pull-16 {
            inset-inline-end: 66.66666666666666%;
          }
          .ant-col-xl-offset-16 {
            margin-inline-start: 66.66666666666666%;
          }
          .ant-col-xl-order-16 {
            order: 16;
          }
          .ant-col-xl-15 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 62.5%;
            max-width: 62.5%;
          }
          .ant-col-xl-push-15 {
            inset-inline-start: 62.5%;
          }
          .ant-col-xl-pull-15 {
            inset-inline-end: 62.5%;
          }
          .ant-col-xl-offset-15 {
            margin-inline-start: 62.5%;
          }
          .ant-col-xl-order-15 {
            order: 15;
          }
          .ant-col-xl-14 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 58.333333333333336%;
            max-width: 58.333333333333336%;
          }
          .ant-col-xl-push-14 {
            inset-inline-start: 58.333333333333336%;
          }
          .ant-col-xl-pull-14 {
            inset-inline-end: 58.333333333333336%;
          }
          .ant-col-xl-offset-14 {
            margin-inline-start: 58.333333333333336%;
          }
          .ant-col-xl-order-14 {
            order: 14;
          }
          .ant-col-xl-13 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 54.166666666666664%;
            max-width: 54.166666666666664%;
          }
          .ant-col-xl-push-13 {
            inset-inline-start: 54.166666666666664%;
          }
          .ant-col-xl-pull-13 {
            inset-inline-end: 54.166666666666664%;
          }
          .ant-col-xl-offset-13 {
            margin-inline-start: 54.166666666666664%;
          }
          .ant-col-xl-order-13 {
            order: 13;
          }
          .ant-col-xl-12 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 50%;
            max-width: 50%;
          }
          .ant-col-xl-push-12 {
            inset-inline-start: 50%;
          }
          .ant-col-xl-pull-12 {
            inset-inline-end: 50%;
          }
          .ant-col-xl-offset-12 {
            margin-inline-start: 50%;
          }
          .ant-col-xl-order-12 {
            order: 12;
          }
          .ant-col-xl-11 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 45.83333333333333%;
            max-width: 45.83333333333333%;
          }
          .ant-col-xl-push-11 {
            inset-inline-start: 45.83333333333333%;
          }
          .ant-col-xl-pull-11 {
            inset-inline-end: 45.83333333333333%;
          }
          .ant-col-xl-offset-11 {
            margin-inline-start: 45.83333333333333%;
          }
          .ant-col-xl-order-11 {
            order: 11;
          }
          .ant-col-xl-10 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 41.66666666666667%;
            max-width: 41.66666666666667%;
          }
          .ant-col-xl-push-10 {
            inset-inline-start: 41.66666666666667%;
          }
          .ant-col-xl-pull-10 {
            inset-inline-end: 41.66666666666667%;
          }
          .ant-col-xl-offset-10 {
            margin-inline-start: 41.66666666666667%;
          }
          .ant-col-xl-order-10 {
            order: 10;
          }
          .ant-col-xl-9 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 37.5%;
            max-width: 37.5%;
          }
          .ant-col-xl-push-9 {
            inset-inline-start: 37.5%;
          }
          .ant-col-xl-pull-9 {
            inset-inline-end: 37.5%;
          }
          .ant-col-xl-offset-9 {
            margin-inline-start: 37.5%;
          }
          .ant-col-xl-order-9 {
            order: 9;
          }
          .ant-col-xl-8 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 33.33333333333333%;
            max-width: 33.33333333333333%;
          }
          .ant-col-xl-push-8 {
            inset-inline-start: 33.33333333333333%;
          }
          .ant-col-xl-pull-8 {
            inset-inline-end: 33.33333333333333%;
          }
          .ant-col-xl-offset-8 {
            margin-inline-start: 33.33333333333333%;
          }
          .ant-col-xl-order-8 {
            order: 8;
          }
          .ant-col-xl-7 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 29.166666666666668%;
            max-width: 29.166666666666668%;
          }
          .ant-col-xl-push-7 {
            inset-inline-start: 29.166666666666668%;
          }
          .ant-col-xl-pull-7 {
            inset-inline-end: 29.166666666666668%;
          }
          .ant-col-xl-offset-7 {
            margin-inline-start: 29.166666666666668%;
          }
          .ant-col-xl-order-7 {
            order: 7;
          }
          .ant-col-xl-6 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 25%;
            max-width: 25%;
          }
          .ant-col-xl-push-6 {
            inset-inline-start: 25%;
          }
          .ant-col-xl-pull-6 {
            inset-inline-end: 25%;
          }
          .ant-col-xl-offset-6 {
            margin-inline-start: 25%;
          }
          .ant-col-xl-order-6 {
            order: 6;
          }
          .ant-col-xl-5 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 20.833333333333336%;
            max-width: 20.833333333333336%;
          }
          .ant-col-xl-push-5 {
            inset-inline-start: 20.833333333333336%;
          }
          .ant-col-xl-pull-5 {
            inset-inline-end: 20.833333333333336%;
          }
          .ant-col-xl-offset-5 {
            margin-inline-start: 20.833333333333336%;
          }
          .ant-col-xl-order-5 {
            order: 5;
          }
          .ant-col-xl-4 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 16.666666666666664%;
            max-width: 16.666666666666664%;
          }
          .ant-col-xl-push-4 {
            inset-inline-start: 16.666666666666664%;
          }
          .ant-col-xl-pull-4 {
            inset-inline-end: 16.666666666666664%;
          }
          .ant-col-xl-offset-4 {
            margin-inline-start: 16.666666666666664%;
          }
          .ant-col-xl-order-4 {
            order: 4;
          }
          .ant-col-xl-3 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 12.5%;
            max-width: 12.5%;
          }
          .ant-col-xl-push-3 {
            inset-inline-start: 12.5%;
          }
          .ant-col-xl-pull-3 {
            inset-inline-end: 12.5%;
          }
          .ant-col-xl-offset-3 {
            margin-inline-start: 12.5%;
          }
          .ant-col-xl-order-3 {
            order: 3;
          }
          .ant-col-xl-2 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 8.333333333333332%;
            max-width: 8.333333333333332%;
          }
          .ant-col-xl-push-2 {
            inset-inline-start: 8.333333333333332%;
          }
          .ant-col-xl-pull-2 {
            inset-inline-end: 8.333333333333332%;
          }
          .ant-col-xl-offset-2 {
            margin-inline-start: 8.333333333333332%;
          }
          .ant-col-xl-order-2 {
            order: 2;
          }
          .ant-col-xl-1 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 4.166666666666666%;
            max-width: 4.166666666666666%;
          }
          .ant-col-xl-push-1 {
            inset-inline-start: 4.166666666666666%;
          }
          .ant-col-xl-pull-1 {
            inset-inline-end: 4.166666666666666%;
          }
          .ant-col-xl-offset-1 {
            margin-inline-start: 4.166666666666666%;
          }
          .ant-col-xl-order-1 {
            order: 1;
          }
          .ant-col-xl-0 {
            display: none;
          }
          .ant-col-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-xl-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-xl-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-xl-offset-0 {
            margin-inline-start: 0;
          }
          .ant-col-xl-order-0 {
            order: 0;
          }
          .ant-col-xl-flex {
            flex: var(--ant-col-xl-flex);
          }
        }
        @media (min-width: 1600px) {
          .ant-col-xxl-24 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 100%;
            max-width: 100%;
          }
          .ant-col-xxl-push-24 {
            inset-inline-start: 100%;
          }
          .ant-col-xxl-pull-24 {
            inset-inline-end: 100%;
          }
          .ant-col-xxl-offset-24 {
            margin-inline-start: 100%;
          }
          .ant-col-xxl-order-24 {
            order: 24;
          }
          .ant-col-xxl-23 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 95.83333333333334%;
            max-width: 95.83333333333334%;
          }
          .ant-col-xxl-push-23 {
            inset-inline-start: 95.83333333333334%;
          }
          .ant-col-xxl-pull-23 {
            inset-inline-end: 95.83333333333334%;
          }
          .ant-col-xxl-offset-23 {
            margin-inline-start: 95.83333333333334%;
          }
          .ant-col-xxl-order-23 {
            order: 23;
          }
          .ant-col-xxl-22 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 91.66666666666666%;
            max-width: 91.66666666666666%;
          }
          .ant-col-xxl-push-22 {
            inset-inline-start: 91.66666666666666%;
          }
          .ant-col-xxl-pull-22 {
            inset-inline-end: 91.66666666666666%;
          }
          .ant-col-xxl-offset-22 {
            margin-inline-start: 91.66666666666666%;
          }
          .ant-col-xxl-order-22 {
            order: 22;
          }
          .ant-col-xxl-21 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 87.5%;
            max-width: 87.5%;
          }
          .ant-col-xxl-push-21 {
            inset-inline-start: 87.5%;
          }
          .ant-col-xxl-pull-21 {
            inset-inline-end: 87.5%;
          }
          .ant-col-xxl-offset-21 {
            margin-inline-start: 87.5%;
          }
          .ant-col-xxl-order-21 {
            order: 21;
          }
          .ant-col-xxl-20 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 83.33333333333334%;
            max-width: 83.33333333333334%;
          }
          .ant-col-xxl-push-20 {
            inset-inline-start: 83.33333333333334%;
          }
          .ant-col-xxl-pull-20 {
            inset-inline-end: 83.33333333333334%;
          }
          .ant-col-xxl-offset-20 {
            margin-inline-start: 83.33333333333334%;
          }
          .ant-col-xxl-order-20 {
            order: 20;
          }
          .ant-col-xxl-19 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 79.16666666666666%;
            max-width: 79.16666666666666%;
          }
          .ant-col-xxl-push-19 {
            inset-inline-start: 79.16666666666666%;
          }
          .ant-col-xxl-pull-19 {
            inset-inline-end: 79.16666666666666%;
          }
          .ant-col-xxl-offset-19 {
            margin-inline-start: 79.16666666666666%;
          }
          .ant-col-xxl-order-19 {
            order: 19;
          }
          .ant-col-xxl-18 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 75%;
            max-width: 75%;
          }
          .ant-col-xxl-push-18 {
            inset-inline-start: 75%;
          }
          .ant-col-xxl-pull-18 {
            inset-inline-end: 75%;
          }
          .ant-col-xxl-offset-18 {
            margin-inline-start: 75%;
          }
          .ant-col-xxl-order-18 {
            order: 18;
          }
          .ant-col-xxl-17 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 70.83333333333334%;
            max-width: 70.83333333333334%;
          }
          .ant-col-xxl-push-17 {
            inset-inline-start: 70.83333333333334%;
          }
          .ant-col-xxl-pull-17 {
            inset-inline-end: 70.83333333333334%;
          }
          .ant-col-xxl-offset-17 {
            margin-inline-start: 70.83333333333334%;
          }
          .ant-col-xxl-order-17 {
            order: 17;
          }
          .ant-col-xxl-16 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 66.66666666666666%;
            max-width: 66.66666666666666%;
          }
          .ant-col-xxl-push-16 {
            inset-inline-start: 66.66666666666666%;
          }
          .ant-col-xxl-pull-16 {
            inset-inline-end: 66.66666666666666%;
          }
          .ant-col-xxl-offset-16 {
            margin-inline-start: 66.66666666666666%;
          }
          .ant-col-xxl-order-16 {
            order: 16;
          }
          .ant-col-xxl-15 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 62.5%;
            max-width: 62.5%;
          }
          .ant-col-xxl-push-15 {
            inset-inline-start: 62.5%;
          }
          .ant-col-xxl-pull-15 {
            inset-inline-end: 62.5%;
          }
          .ant-col-xxl-offset-15 {
            margin-inline-start: 62.5%;
          }
          .ant-col-xxl-order-15 {
            order: 15;
          }
          .ant-col-xxl-14 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 58.333333333333336%;
            max-width: 58.333333333333336%;
          }
          .ant-col-xxl-push-14 {
            inset-inline-start: 58.333333333333336%;
          }
          .ant-col-xxl-pull-14 {
            inset-inline-end: 58.333333333333336%;
          }
          .ant-col-xxl-offset-14 {
            margin-inline-start: 58.333333333333336%;
          }
          .ant-col-xxl-order-14 {
            order: 14;
          }
          .ant-col-xxl-13 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 54.166666666666664%;
            max-width: 54.166666666666664%;
          }
          .ant-col-xxl-push-13 {
            inset-inline-start: 54.166666666666664%;
          }
          .ant-col-xxl-pull-13 {
            inset-inline-end: 54.166666666666664%;
          }
          .ant-col-xxl-offset-13 {
            margin-inline-start: 54.166666666666664%;
          }
          .ant-col-xxl-order-13 {
            order: 13;
          }
          .ant-col-xxl-12 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 50%;
            max-width: 50%;
          }
          .ant-col-xxl-push-12 {
            inset-inline-start: 50%;
          }
          .ant-col-xxl-pull-12 {
            inset-inline-end: 50%;
          }
          .ant-col-xxl-offset-12 {
            margin-inline-start: 50%;
          }
          .ant-col-xxl-order-12 {
            order: 12;
          }
          .ant-col-xxl-11 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 45.83333333333333%;
            max-width: 45.83333333333333%;
          }
          .ant-col-xxl-push-11 {
            inset-inline-start: 45.83333333333333%;
          }
          .ant-col-xxl-pull-11 {
            inset-inline-end: 45.83333333333333%;
          }
          .ant-col-xxl-offset-11 {
            margin-inline-start: 45.83333333333333%;
          }
          .ant-col-xxl-order-11 {
            order: 11;
          }
          .ant-col-xxl-10 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 41.66666666666667%;
            max-width: 41.66666666666667%;
          }
          .ant-col-xxl-push-10 {
            inset-inline-start: 41.66666666666667%;
          }
          .ant-col-xxl-pull-10 {
            inset-inline-end: 41.66666666666667%;
          }
          .ant-col-xxl-offset-10 {
            margin-inline-start: 41.66666666666667%;
          }
          .ant-col-xxl-order-10 {
            order: 10;
          }
          .ant-col-xxl-9 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 37.5%;
            max-width: 37.5%;
          }
          .ant-col-xxl-push-9 {
            inset-inline-start: 37.5%;
          }
          .ant-col-xxl-pull-9 {
            inset-inline-end: 37.5%;
          }
          .ant-col-xxl-offset-9 {
            margin-inline-start: 37.5%;
          }
          .ant-col-xxl-order-9 {
            order: 9;
          }
          .ant-col-xxl-8 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 33.33333333333333%;
            max-width: 33.33333333333333%;
          }
          .ant-col-xxl-push-8 {
            inset-inline-start: 33.33333333333333%;
          }
          .ant-col-xxl-pull-8 {
            inset-inline-end: 33.33333333333333%;
          }
          .ant-col-xxl-offset-8 {
            margin-inline-start: 33.33333333333333%;
          }
          .ant-col-xxl-order-8 {
            order: 8;
          }
          .ant-col-xxl-7 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 29.166666666666668%;
            max-width: 29.166666666666668%;
          }
          .ant-col-xxl-push-7 {
            inset-inline-start: 29.166666666666668%;
          }
          .ant-col-xxl-pull-7 {
            inset-inline-end: 29.166666666666668%;
          }
          .ant-col-xxl-offset-7 {
            margin-inline-start: 29.166666666666668%;
          }
          .ant-col-xxl-order-7 {
            order: 7;
          }
          .ant-col-xxl-6 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 25%;
            max-width: 25%;
          }
          .ant-col-xxl-push-6 {
            inset-inline-start: 25%;
          }
          .ant-col-xxl-pull-6 {
            inset-inline-end: 25%;
          }
          .ant-col-xxl-offset-6 {
            margin-inline-start: 25%;
          }
          .ant-col-xxl-order-6 {
            order: 6;
          }
          .ant-col-xxl-5 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 20.833333333333336%;
            max-width: 20.833333333333336%;
          }
          .ant-col-xxl-push-5 {
            inset-inline-start: 20.833333333333336%;
          }
          .ant-col-xxl-pull-5 {
            inset-inline-end: 20.833333333333336%;
          }
          .ant-col-xxl-offset-5 {
            margin-inline-start: 20.833333333333336%;
          }
          .ant-col-xxl-order-5 {
            order: 5;
          }
          .ant-col-xxl-4 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 16.666666666666664%;
            max-width: 16.666666666666664%;
          }
          .ant-col-xxl-push-4 {
            inset-inline-start: 16.666666666666664%;
          }
          .ant-col-xxl-pull-4 {
            inset-inline-end: 16.666666666666664%;
          }
          .ant-col-xxl-offset-4 {
            margin-inline-start: 16.666666666666664%;
          }
          .ant-col-xxl-order-4 {
            order: 4;
          }
          .ant-col-xxl-3 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 12.5%;
            max-width: 12.5%;
          }
          .ant-col-xxl-push-3 {
            inset-inline-start: 12.5%;
          }
          .ant-col-xxl-pull-3 {
            inset-inline-end: 12.5%;
          }
          .ant-col-xxl-offset-3 {
            margin-inline-start: 12.5%;
          }
          .ant-col-xxl-order-3 {
            order: 3;
          }
          .ant-col-xxl-2 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 8.333333333333332%;
            max-width: 8.333333333333332%;
          }
          .ant-col-xxl-push-2 {
            inset-inline-start: 8.333333333333332%;
          }
          .ant-col-xxl-pull-2 {
            inset-inline-end: 8.333333333333332%;
          }
          .ant-col-xxl-offset-2 {
            margin-inline-start: 8.333333333333332%;
          }
          .ant-col-xxl-order-2 {
            order: 2;
          }
          .ant-col-xxl-1 {
            --ant-display: block;
            display: block;
            display: var(--ant-display);
            flex: 0 0 4.166666666666666%;
            max-width: 4.166666666666666%;
          }
          .ant-col-xxl-push-1 {
            inset-inline-start: 4.166666666666666%;
          }
          .ant-col-xxl-pull-1 {
            inset-inline-end: 4.166666666666666%;
          }
          .ant-col-xxl-offset-1 {
            margin-inline-start: 4.166666666666666%;
          }
          .ant-col-xxl-order-1 {
            order: 1;
          }
          .ant-col-xxl-0 {
            display: none;
          }
          .ant-col-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-xxl-push-0 {
            inset-inline-start: auto;
          }
          .ant-col-xxl-pull-0 {
            inset-inline-end: auto;
          }
          .ant-col-xxl-offset-0 {
            margin-inline-start: 0;
          }
          .ant-col-xxl-order-0 {
            order: 0;
          }
          .ant-col-xxl-flex {
            flex: var(--ant-col-xxl-flex);
          }
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="5zftej"
        data-token-hash="ShareFile"
      >
        .ShareFile.ant-typography {
          --ant-line-height: 1.5;
          --ant-font-size-heading-1: 36px;
          --ant-font-size-heading-2: 32px;
          --ant-font-size-heading-3: 28px;
          --ant-font-size-heading-4: 24px;
          --ant-font-size-heading-5: 20px;
          --ant-line-height-heading-1: 1.25;
          --ant-line-height-heading-2: 1.25;
          --ant-line-height-heading-3: 1.25;
          --ant-line-height-heading-4: 1.25;
          --ant-line-height-heading-5: 1.25;
          --ant-typography-title-margin-top: 1.2em;
          --ant-typography-title-margin-bottom: 0.5em;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1yzu65d"
        data-token-hash="1scuisf"
      >
        .ant-typography {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-typography::before,
        .ant-typography::after {
          box-sizing: border-box;
        }
        .ant-typography [class^="ant-typography"],
        .ant-typography [class*=" ant-typography"] {
          box-sizing: border-box;
        }
        .ant-typography [class^="ant-typography"]::before,
        .ant-typography [class*=" ant-typography"]::before,
        .ant-typography [class^="ant-typography"]::after,
        .ant-typography [class*=" ant-typography"]::after {
          box-sizing: border-box;
        }
        .ant-typography {
          color: var(--ant-color-text);
          word-break: break-word;
          line-height: var(--ant-line-height);
        }
        .ant-typography.ant-typography-secondary {
          color: var(--ant-color-text-description);
        }
        .ant-typography.ant-typography-success {
          color: var(--ant-color-success-text);
        }
        .ant-typography.ant-typography-warning {
          color: var(--ant-color-warning-text);
        }
        .ant-typography.ant-typography-danger {
          color: var(--ant-color-error-text);
        }
        a.ant-typography.ant-typography-danger:active,
        a.ant-typography.ant-typography-danger:focus {
          color: var(--ant-color-error-text-active);
        }
        a.ant-typography.ant-typography-danger:hover {
          color: var(--ant-color-error-text-hover);
        }
        .ant-typography.ant-typography-disabled {
          color: var(--ant-color-text-disabled);
          cursor: not-allowed;
          user-select: none;
        }
        div.ant-typography,
        .ant-typography p {
          margin-bottom: 1em;
        }
        h1.ant-typography,
        div.ant-typography-h1,
        div.ant-typography-h1 > textarea,
        .ant-typography h1 {
          margin-bottom: var(--ant-typography-title-margin-bottom);
          color: var(--ant-color-text-heading);
          font-weight: var(--ant-font-weight-strong);
          font-size: var(--ant-font-size-heading-1);
          line-height: var(--ant-line-height-heading-1);
        }
        h2.ant-typography,
        div.ant-typography-h2,
        div.ant-typography-h2 > textarea,
        .ant-typography h2 {
          margin-bottom: var(--ant-typography-title-margin-bottom);
          color: var(--ant-color-text-heading);
          font-weight: var(--ant-font-weight-strong);
          font-size: var(--ant-font-size-heading-2);
          line-height: var(--ant-line-height-heading-2);
        }
        h3.ant-typography,
        div.ant-typography-h3,
        div.ant-typography-h3 > textarea,
        .ant-typography h3 {
          margin-bottom: var(--ant-typography-title-margin-bottom);
          color: var(--ant-color-text-heading);
          font-weight: var(--ant-font-weight-strong);
          font-size: var(--ant-font-size-heading-3);
          line-height: var(--ant-line-height-heading-3);
        }
        h4.ant-typography,
        div.ant-typography-h4,
        div.ant-typography-h4 > textarea,
        .ant-typography h4 {
          margin-bottom: var(--ant-typography-title-margin-bottom);
          color: var(--ant-color-text-heading);
          font-weight: var(--ant-font-weight-strong);
          font-size: var(--ant-font-size-heading-4);
          line-height: var(--ant-line-height-heading-4);
        }
        h5.ant-typography,
        div.ant-typography-h5,
        div.ant-typography-h5 > textarea,
        .ant-typography h5 {
          margin-bottom: var(--ant-typography-title-margin-bottom);
          color: var(--ant-color-text-heading);
          font-weight: var(--ant-font-weight-strong);
          font-size: var(--ant-font-size-heading-5);
          line-height: var(--ant-line-height-heading-5);
        }
        .ant-typography + h1.ant-typography,
        .ant-typography + h2.ant-typography,
        .ant-typography + h3.ant-typography,
        .ant-typography + h4.ant-typography,
        .ant-typography + h5.ant-typography {
          margin-top: var(--ant-typography-title-margin-top);
        }
        .ant-typography div + h1,
        .ant-typography ul + h1,
        .ant-typography li + h1,
        .ant-typography p + h1,
        .ant-typography h1 + h1,
        .ant-typography h2 + h1,
        .ant-typography h3 + h1,
        .ant-typography h4 + h1,
        .ant-typography h5 + h1,
        .ant-typography div + h2,
        .ant-typography ul + h2,
        .ant-typography li + h2,
        .ant-typography p + h2,
        .ant-typography h1 + h2,
        .ant-typography h2 + h2,
        .ant-typography h3 + h2,
        .ant-typography h4 + h2,
        .ant-typography h5 + h2,
        .ant-typography div + h3,
        .ant-typography ul + h3,
        .ant-typography li + h3,
        .ant-typography p + h3,
        .ant-typography h1 + h3,
        .ant-typography h2 + h3,
        .ant-typography h3 + h3,
        .ant-typography h4 + h3,
        .ant-typography h5 + h3,
        .ant-typography div + h4,
        .ant-typography ul + h4,
        .ant-typography li + h4,
        .ant-typography p + h4,
        .ant-typography h1 + h4,
        .ant-typography h2 + h4,
        .ant-typography h3 + h4,
        .ant-typography h4 + h4,
        .ant-typography h5 + h4,
        .ant-typography div + h5,
        .ant-typography ul + h5,
        .ant-typography li + h5,
        .ant-typography p + h5,
        .ant-typography h1 + h5,
        .ant-typography h2 + h5,
        .ant-typography h3 + h5,
        .ant-typography h4 + h5,
        .ant-typography h5 + h5 {
          margin-top: var(--ant-typography-title-margin-top);
        }
        .ant-typography code {
          margin: 0 0.2em;
          padding-inline: 0.4em;
          padding-block: 0.2em 0.1em;
          font-size: 85%;
          font-family: var(--ant-font-family-code);
          background: rgba(150, 150, 150, 0.1);
          border: 1px solid rgba(100, 100, 100, 0.2);
          border-radius: 3px;
        }
        .ant-typography kbd {
          margin: 0 0.2em;
          padding-inline: 0.4em;
          padding-block: 0.15em 0.1em;
          font-size: 90%;
          font-family: var(--ant-font-family-code);
          background: rgba(150, 150, 150, 0.06);
          border: 1px solid rgba(100, 100, 100, 0.2);
          border-bottom-width: 2px;
          border-radius: 3px;
        }
        .ant-typography mark {
          padding: 0;
          background-color: #ffe58f;
        }
        .ant-typography u,
        .ant-typography ins {
          text-decoration: underline;
          text-decoration-skip-ink: auto;
        }
        .ant-typography s,
        .ant-typography del {
          text-decoration: line-through;
        }
        .ant-typography strong {
          font-weight: var(--ant-font-weight-strong);
        }
        .ant-typography ul,
        .ant-typography ol {
          margin-inline: 0;
          margin-block: 0 1em;
          padding: 0;
        }
        .ant-typography ul li,
        .ant-typography ol li {
          margin-inline: 20px 0;
          margin-block: 0;
          padding-inline: 4px 0;
          padding-block: 0;
        }
        .ant-typography ul {
          list-style-type: circle;
        }
        .ant-typography ul ul {
          list-style-type: disc;
        }
        .ant-typography ol {
          list-style-type: decimal;
        }
        .ant-typography pre,
        .ant-typography blockquote {
          margin: 1em 0;
        }
        .ant-typography pre {
          padding: 0.4em 0.6em;
          white-space: pre-wrap;
          word-wrap: break-word;
          background: rgba(150, 150, 150, 0.1);
          border: 1px solid rgba(100, 100, 100, 0.2);
          border-radius: 3px;
          font-family: var(--ant-font-family-code);
        }
        .ant-typography pre code {
          display: inline;
          margin: 0;
          padding: 0;
          font-size: inherit;
          font-family: inherit;
          background: transparent;
          border: 0;
        }
        .ant-typography blockquote {
          padding-inline: 0.6em 0;
          padding-block: 0;
          border-inline-start: 4px solid rgba(100, 100, 100, 0.2);
          opacity: 0.85;
        }
        a.ant-typography,
        .ant-typography a {
          color: var(--ant-color-link);
          text-decoration: var(--ant-link-decoration);
          outline: none;
          cursor: pointer;
          transition: all var(--ant-motion-duration-slow);
          border: 0;
          padding: 0;
          background: none;
          user-select: text;
        }
        a.ant-typography:focus-visible,
        .ant-typography a:focus-visible {
          outline: var(--ant-line-width-focus) solid
            var(--ant-color-primary-border);
          outline-offset: 1px;
          transition: outline-offset 0s, outline 0s;
        }
        a.ant-typography:focus,
        .ant-typography a:focus,
        a.ant-typography:hover,
        .ant-typography a:hover {
          color: var(--ant-color-link-hover);
        }
        a.ant-typography:active,
        .ant-typography a:active {
          color: var(--ant-color-link-active);
        }
        a.ant-typography[disabled],
        .ant-typography a[disabled],
        a.ant-typography.ant-typography-disabled,
        .ant-typography a.ant-typography-disabled {
          color: var(--ant-color-text-disabled);
          cursor: not-allowed;
        }
        a.ant-typography[disabled]:active,
        .ant-typography a[disabled]:active,
        a.ant-typography.ant-typography-disabled:active,
        .ant-typography a.ant-typography-disabled:active,
        a.ant-typography[disabled]:hover,
        .ant-typography a[disabled]:hover,
        a.ant-typography.ant-typography-disabled:hover,
        .ant-typography a.ant-typography-disabled:hover {
          color: var(--ant-color-text-disabled);
        }
        a.ant-typography[disabled]:active,
        .ant-typography a[disabled]:active,
        a.ant-typography.ant-typography-disabled:active,
        .ant-typography a.ant-typography-disabled:active {
          pointer-events: none;
        }
        .ant-typography .ant-typography-expand,
        .ant-typography .ant-typography-collapse,
        .ant-typography .ant-typography-edit,
        .ant-typography .ant-typography-copy {
          color: var(--ant-color-link);
          text-decoration: var(--ant-link-decoration);
          outline: none;
          cursor: pointer;
          transition: all var(--ant-motion-duration-slow);
          border: 0;
          padding: 0;
          background: none;
          user-select: none;
          margin-inline-start: var(--ant-margin-xxs);
        }
        .ant-typography .ant-typography-expand:focus-visible,
        .ant-typography .ant-typography-collapse:focus-visible,
        .ant-typography .ant-typography-edit:focus-visible,
        .ant-typography .ant-typography-copy:focus-visible {
          outline: var(--ant-line-width-focus) solid
            var(--ant-color-primary-border);
          outline-offset: 1px;
          transition: outline-offset 0s, outline 0s;
        }
        .ant-typography .ant-typography-expand:focus,
        .ant-typography .ant-typography-collapse:focus,
        .ant-typography .ant-typography-edit:focus,
        .ant-typography .ant-typography-copy:focus,
        .ant-typography .ant-typography-expand:hover,
        .ant-typography .ant-typography-collapse:hover,
        .ant-typography .ant-typography-edit:hover,
        .ant-typography .ant-typography-copy:hover {
          color: var(--ant-color-link-hover);
        }
        .ant-typography .ant-typography-expand:active,
        .ant-typography .ant-typography-collapse:active,
        .ant-typography .ant-typography-edit:active,
        .ant-typography .ant-typography-copy:active {
          color: var(--ant-color-link-active);
        }
        .ant-typography-edit-content {
          position: relative;
        }
        div.ant-typography-edit-content {
          inset-inline-start: calc(var(--ant-padding-sm) * -1);
          margin-top: calc(var(--ant-padding-sm) * -1);
          margin-bottom: calc(1em - var(--ant-padding-sm));
        }
        .ant-typography-edit-content .ant-typography-edit-content-confirm {
          position: absolute;
          inset-inline-end: calc(var(--ant-margin-xs) + 2px);
          inset-block-end: var(--ant-margin-xs);
          color: var(--ant-color-icon);
          font-weight: normal;
          font-size: var(--ant-font-size);
          font-style: normal;
          pointer-events: none;
        }
        .ant-typography-edit-content textarea {
          margin: 0 !important;
          -moz-transition: none;
          transition: none;
          height: 1em;
        }
        .ant-typography .ant-typography-copy-success,
        .ant-typography .ant-typography-copy-success:hover,
        .ant-typography .ant-typography-copy-success:focus {
          color: var(--ant-color-success);
        }
        .ant-typography .ant-typography-copy-icon-only {
          margin-inline-start: 0;
        }
        a.ant-typography-ellipsis,
        span.ant-typography-ellipsis {
          display: inline-block;
          max-width: 100%;
        }
        .ant-typography-ellipsis-single-line {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        a.ant-typography-ellipsis-single-line,
        span.ant-typography-ellipsis-single-line {
          vertical-align: bottom;
        }
        .ant-typography-ellipsis-single-line > code {
          padding-block: 0;
          max-width: calc(100% - 1.2em);
          display: inline-block;
          overflow: hidden;
          text-overflow: ellipsis;
          vertical-align: bottom;
          box-sizing: content-box;
        }
        .ant-typography-ellipsis-multiple-line {
          display: -webkit-box;
          overflow: hidden;
          -webkit-line-clamp: 3;
          line-clamp: 3;
          -webkit-box-orient: vertical;
        }
        .ant-typography-rtl {
          direction: rtl;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="ce77yj"
        data-token-hash="ShareFile"
      >
        .ShareFile.ant-form-css-var {
          --ant-line-height: 1;
          --ant-form-label-required-mark-color: #e23636;
          --ant-form-label-color: #0c0d0d;
          --ant-form-label-font-size: 14px;
          --ant-form-label-height: 40px;
          --ant-form-label-colon-margin-inline-start: 2px;
          --ant-form-label-colon-margin-inline-end: 8px;
          --ant-form-item-margin-bottom: 24px;
          --ant-form-vertical-label-padding: 8px 0px;
          --ant-form-vertical-label-margin: 0px;
          --ant-form-inline-item-margin-bottom: 0px;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="u2w4br"
        data-token-hash="ShareFile"
      >
        .ShareFile.ant-input {
          --ant-input-padding-block: 8px;
          --ant-input-padding-block-sm: 4px;
          --ant-input-padding-block-lg: 9px;
          --ant-input-padding-inline: 11px;
          --ant-input-padding-inline-sm: 7px;
          --ant-input-padding-inline-lg: 11px;
          --ant-input-addon-bg: #0C0D0DF;
          --ant-input-active-border-color: #6356f6;
          --ant-input-hover-border-color: #0c0d0d;
          --ant-input-active-shadow: 0px 0px 0px 1px #6356f6;
          --ant-input-error-active-shadow: 0px 0px 0px 1px #e23636;
          --ant-input-warning-active-shadow: 0px 0px 0px 1px #b64518;
          --ant-input-hover-bg: #ffffff;
          --ant-input-active-bg: #ffffff;
          --ant-input-input-font-size: 14px;
          --ant-input-input-font-size-lg: 16px;
          --ant-input-input-font-size-sm: 14px;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="37sium"
        data-token-hash="ShareFile"
      >
        .ShareFile.ant-input-css-var {
          --ant-input-padding-block: 8px;
          --ant-input-padding-block-sm: 4px;
          --ant-input-padding-block-lg: 9px;
          --ant-input-padding-inline: 11px;
          --ant-input-padding-inline-sm: 7px;
          --ant-input-padding-inline-lg: 11px;
          --ant-input-addon-bg: #0C0D0DF;
          --ant-input-active-border-color: #6356f6;
          --ant-input-hover-border-color: #0c0d0d;
          --ant-input-active-shadow: 0px 0px 0px 1px #6356f6;
          --ant-input-error-active-shadow: 0px 0px 0px 1px #e23636;
          --ant-input-warning-active-shadow: 0px 0px 0px 1px #b64518;
          --ant-input-hover-bg: #ffffff;
          --ant-input-active-bg: #ffffff;
          --ant-input-input-font-size: 14px;
          --ant-input-input-font-size-lg: 16px;
          --ant-input-input-font-size-sm: 14px;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1n0ahfy"
        data-token-hash="1scuisf"
      >
        .ant-input {
          box-sizing: border-box;
        }
        .ant-input::before,
        .ant-input::after {
          box-sizing: border-box;
        }
        .ant-input [class^="ant-input"],
        .ant-input [class*=" ant-input"] {
          box-sizing: border-box;
        }
        .ant-input [class^="ant-input"]::before,
        .ant-input [class*=" ant-input"]::before,
        .ant-input [class^="ant-input"]::after,
        .ant-input [class*=" ant-input"]::after {
          box-sizing: border-box;
        }
        .ant-input {
          box-sizing: border-box;
          margin: 0;
          padding: var(--ant-input-padding-block)
            var(--ant-input-padding-inline);
          color: var(--ant-color-text);
          font-size: var(--ant-input-input-font-size);
          line-height: var(--ant-line-height);
          list-style: none;
          font-family: var(--ant-font-family);
          position: relative;
          display: inline-block;
          width: 100%;
          min-width: 0;
          border-radius: var(--ant-border-radius);
          transition: all var(--ant-motion-duration-mid);
        }
        .ant-input::-moz-placeholder {
          opacity: 1;
        }
        .ant-input::placeholder {
          color: var(--ant-color-text-placeholder);
          user-select: none;
        }
        .ant-input:placeholder-shown {
          text-overflow: ellipsis;
        }
        .ant-input-lg {
          padding: var(--ant-input-padding-block-lg)
            var(--ant-input-padding-inline-lg);
          font-size: var(--ant-input-input-font-size-lg);
          line-height: var(--ant-line-height-lg);
          border-radius: var(--ant-border-radius-lg);
        }
        .ant-input-sm {
          padding: var(--ant-input-padding-block-sm)
            var(--ant-input-padding-inline-sm);
          font-size: var(--ant-input-input-font-size-sm);
          border-radius: var(--ant-border-radius-sm);
        }
        .ant-input-rtl,
        .ant-input-textarea-rtl {
          direction: rtl;
        }
        .ant-input-outlined {
          background: var(--ant-color-bg-container);
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: var(--ant-color-border);
        }
        .ant-input-outlined:hover {
          border-color: var(--ant-input-hover-border-color);
          background-color: var(--ant-input-hover-bg);
        }
        .ant-input-outlined:focus,
        .ant-input-outlined:focus-within {
          border-color: var(--ant-input-active-border-color);
          box-shadow: var(--ant-input-active-shadow);
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-outlined.ant-input-disabled,
        .ant-input-outlined[disabled] {
          color: var(--ant-color-text-disabled);
          background-color: var(--ant-color-bg-container-disabled);
          border-color: var(--ant-color-border);
          box-shadow: none;
          cursor: not-allowed;
          opacity: 1;
        }
        .ant-input-outlined.ant-input-disabled input[disabled],
        .ant-input-outlined[disabled] input[disabled],
        .ant-input-outlined.ant-input-disabled textarea[disabled],
        .ant-input-outlined[disabled] textarea[disabled] {
          cursor: not-allowed;
        }
        .ant-input-outlined.ant-input-disabled:hover:not([disabled]),
        .ant-input-outlined[disabled]:hover:not([disabled]) {
          border-color: var(--ant-color-border);
          background-color: var(--ant-color-bg-container-disabled);
        }
        .ant-input-outlined.ant-input-status-error:not(.ant-input-disabled) {
          background: var(--ant-color-bg-container);
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: var(--ant-color-error);
        }
        .ant-input-outlined.ant-input-status-error:not(
            .ant-input-disabled
          ):hover {
          border-color: var(--ant-color-error-border-hover);
          background-color: var(--ant-input-hover-bg);
        }
        .ant-input-outlined.ant-input-status-error:not(
            .ant-input-disabled
          ):focus,
        .ant-input-outlined.ant-input-status-error:not(
            .ant-input-disabled
          ):focus-within {
          border-color: var(--ant-color-error);
          box-shadow: var(--ant-input-error-active-shadow);
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-outlined.ant-input-status-error:not(.ant-input-disabled)
          .ant-input-prefix,
        .ant-input-outlined.ant-input-status-error:not(.ant-input-disabled)
          .ant-input-suffix {
          color: var(--ant-color-error);
        }
        .ant-input-outlined.ant-input-status-error.ant-input-disabled {
          border-color: var(--ant-color-error);
        }
        .ant-input-outlined.ant-input-status-warning:not(.ant-input-disabled) {
          background: var(--ant-color-bg-container);
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: var(--ant-color-warning);
        }
        .ant-input-outlined.ant-input-status-warning:not(
            .ant-input-disabled
          ):hover {
          border-color: var(--ant-color-warning-border-hover);
          background-color: var(--ant-input-hover-bg);
        }
        .ant-input-outlined.ant-input-status-warning:not(
            .ant-input-disabled
          ):focus,
        .ant-input-outlined.ant-input-status-warning:not(
            .ant-input-disabled
          ):focus-within {
          border-color: var(--ant-color-warning);
          box-shadow: var(--ant-input-warning-active-shadow);
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-outlined.ant-input-status-warning:not(.ant-input-disabled)
          .ant-input-prefix,
        .ant-input-outlined.ant-input-status-warning:not(.ant-input-disabled)
          .ant-input-suffix {
          color: var(--ant-color-warning);
        }
        .ant-input-outlined.ant-input-status-warning.ant-input-disabled {
          border-color: var(--ant-color-warning);
        }
        .ant-input-filled {
          background: var(--ant-color-fill-tertiary);
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: transparent;
        }
        input.ant-input-filled,
        .ant-input-filled input,
        textarea.ant-input-filled,
        .ant-input-filled textarea {
          color: unset;
        }
        .ant-input-filled:hover {
          background: var(--ant-color-fill-secondary);
        }
        .ant-input-filled:focus,
        .ant-input-filled:focus-within {
          outline: 0;
          border-color: var(--ant-input-active-border-color);
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-filled.ant-input-disabled,
        .ant-input-filled[disabled] {
          color: var(--ant-color-text-disabled);
          background-color: var(--ant-color-bg-container-disabled);
          border-color: var(--ant-color-border);
          box-shadow: none;
          cursor: not-allowed;
          opacity: 1;
        }
        .ant-input-filled.ant-input-disabled input[disabled],
        .ant-input-filled[disabled] input[disabled],
        .ant-input-filled.ant-input-disabled textarea[disabled],
        .ant-input-filled[disabled] textarea[disabled] {
          cursor: not-allowed;
        }
        .ant-input-filled.ant-input-disabled:hover:not([disabled]),
        .ant-input-filled[disabled]:hover:not([disabled]) {
          border-color: var(--ant-color-border);
          background-color: var(--ant-color-bg-container-disabled);
        }
        .ant-input-filled.ant-input-status-error:not(.ant-input-disabled) {
          background: var(--ant-color-error-bg);
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: transparent;
        }
        input.ant-input-filled.ant-input-status-error:not(.ant-input-disabled),
        .ant-input-filled.ant-input-status-error:not(.ant-input-disabled) input,
        textarea.ant-input-filled.ant-input-status-error:not(
            .ant-input-disabled
          ),
        .ant-input-filled.ant-input-status-error:not(.ant-input-disabled)
          textarea {
          color: var(--ant-color-error-text);
        }
        .ant-input-filled.ant-input-status-error:not(
            .ant-input-disabled
          ):hover {
          background: var(--ant-color-error-bg-hover);
        }
        .ant-input-filled.ant-input-status-error:not(.ant-input-disabled):focus,
        .ant-input-filled.ant-input-status-error:not(
            .ant-input-disabled
          ):focus-within {
          outline: 0;
          border-color: var(--ant-color-error);
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-filled.ant-input-status-error:not(.ant-input-disabled)
          .ant-input-prefix,
        .ant-input-filled.ant-input-status-error:not(.ant-input-disabled)
          .ant-input-suffix {
          color: var(--ant-color-error);
        }
        .ant-input-filled.ant-input-status-warning:not(.ant-input-disabled) {
          background: var(--ant-color-warning-bg);
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: transparent;
        }
        input.ant-input-filled.ant-input-status-warning:not(
            .ant-input-disabled
          ),
        .ant-input-filled.ant-input-status-warning:not(.ant-input-disabled)
          input,
        textarea.ant-input-filled.ant-input-status-warning:not(
            .ant-input-disabled
          ),
        .ant-input-filled.ant-input-status-warning:not(.ant-input-disabled)
          textarea {
          color: var(--ant-color-warning-text);
        }
        .ant-input-filled.ant-input-status-warning:not(
            .ant-input-disabled
          ):hover {
          background: var(--ant-color-warning-bg-hover);
        }
        .ant-input-filled.ant-input-status-warning:not(
            .ant-input-disabled
          ):focus,
        .ant-input-filled.ant-input-status-warning:not(
            .ant-input-disabled
          ):focus-within {
          outline: 0;
          border-color: var(--ant-color-warning);
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-filled.ant-input-status-warning:not(.ant-input-disabled)
          .ant-input-prefix,
        .ant-input-filled.ant-input-status-warning:not(.ant-input-disabled)
          .ant-input-suffix {
          color: var(--ant-color-warning);
        }
        .ant-input-borderless {
          background: transparent;
          border: none;
        }
        .ant-input-borderless:focus,
        .ant-input-borderless:focus-within {
          outline: none;
        }
        .ant-input-borderless.ant-input-disabled,
        .ant-input-borderless[disabled] {
          color: var(--ant-color-text-disabled);
          cursor: not-allowed;
        }
        .ant-input-borderless.ant-input-status-error,
        .ant-input-borderless.ant-input-status-error input,
        .ant-input-borderless.ant-input-status-error textarea {
          color: var(--ant-color-error);
        }
        .ant-input-borderless.ant-input-status-warning,
        .ant-input-borderless.ant-input-status-warning input,
        .ant-input-borderless.ant-input-status-warning textarea {
          color: var(--ant-color-warning);
        }
        .ant-input-underlined {
          background: var(--ant-color-bg-container);
          border-width: var(--ant-line-width) 0;
          border-style: var(--ant-line-type) none;
          border-color: transparent transparent var(--ant-color-border)
            transparent;
          border-radius: 0;
        }
        .ant-input-underlined:hover {
          border-color: transparent transparent var(--ant-color-border)
            transparent;
          background-color: var(--ant-input-hover-bg);
        }
        .ant-input-underlined:focus,
        .ant-input-underlined:focus-within {
          border-color: transparent transparent var(--ant-color-border)
            transparent;
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-underlined.ant-input-disabled,
        .ant-input-underlined[disabled] {
          color: var(--ant-color-text-disabled);
          box-shadow: none;
          cursor: not-allowed;
        }
        .ant-input-underlined.ant-input-disabled:hover,
        .ant-input-underlined[disabled]:hover {
          border-color: transparent transparent var(--ant-color-border)
            transparent;
        }
        .ant-input-underlined input[disabled],
        .ant-input-underlined textarea[disabled] {
          cursor: not-allowed;
        }
        .ant-input-underlined.ant-input-status-error:not(.ant-input-disabled) {
          background: var(--ant-color-bg-container);
          border-width: var(--ant-line-width) 0;
          border-style: var(--ant-line-type) none;
          border-color: transparent transparent var(--ant-color-error)
            transparent;
          border-radius: 0;
        }
        .ant-input-underlined.ant-input-status-error:not(
            .ant-input-disabled
          ):hover {
          border-color: transparent transparent var(--ant-color-error)
            transparent;
          background-color: var(--ant-input-hover-bg);
        }
        .ant-input-underlined.ant-input-status-error:not(
            .ant-input-disabled
          ):focus,
        .ant-input-underlined.ant-input-status-error:not(
            .ant-input-disabled
          ):focus-within {
          border-color: transparent transparent var(--ant-color-error)
            transparent;
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-underlined.ant-input-status-error:not(.ant-input-disabled)
          .ant-input-prefix,
        .ant-input-underlined.ant-input-status-error:not(.ant-input-disabled)
          .ant-input-suffix {
          color: var(--ant-color-error);
        }
        .ant-input-underlined.ant-input-status-error.ant-input-disabled {
          border-color: transparent transparent var(--ant-color-error)
            transparent;
        }
        .ant-input-underlined.ant-input-status-warning:not(
            .ant-input-disabled
          ) {
          background: var(--ant-color-bg-container);
          border-width: var(--ant-line-width) 0;
          border-style: var(--ant-line-type) none;
          border-color: transparent transparent var(--ant-color-warning)
            transparent;
          border-radius: 0;
        }
        .ant-input-underlined.ant-input-status-warning:not(
            .ant-input-disabled
          ):hover {
          border-color: transparent transparent var(--ant-color-warning)
            transparent;
          background-color: var(--ant-input-hover-bg);
        }
        .ant-input-underlined.ant-input-status-warning:not(
            .ant-input-disabled
          ):focus,
        .ant-input-underlined.ant-input-status-warning:not(
            .ant-input-disabled
          ):focus-within {
          border-color: transparent transparent var(--ant-color-warning)
            transparent;
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
        .ant-input-underlined.ant-input-status-warning:not(.ant-input-disabled)
          .ant-input-prefix,
        .ant-input-underlined.ant-input-status-warning:not(.ant-input-disabled)
          .ant-input-suffix {
          color: var(--ant-color-warning);
        }
        .ant-input-underlined.ant-input-status-warning.ant-input-disabled {
          border-color: transparent transparent var(--ant-color-warning)
            transparent;
        }
        .ant-input[type="color"] {
          height: var(--ant-control-height);
        }
        .ant-input[type="color"].ant-input-lg {
          height: var(--ant-control-height-lg);
        }
        .ant-input[type="color"].ant-input-sm {
          height: var(--ant-control-height-sm);
          padding-top: calc(
            (var(--ant-control-height-sm) - var(--ant-line-width) * 2 - 16px) /
              2
          );
          padding-bottom: calc(
            (var(--ant-control-height-sm) - var(--ant-line-width) * 2 - 16px) /
              2
          );
        }
        .ant-input[type="search"]::-webkit-search-cancel-button,
        .ant-input[type="search"]::-webkit-search-decoration {
          appearance: none;
        }
        .ant-input-affix-wrapper {
          position: relative;
          display: inline-flex;
          width: 100%;
          min-width: 0;
          padding: var(--ant-input-padding-block)
            var(--ant-input-padding-inline);
          color: var(--ant-color-text);
          font-size: var(--ant-input-input-font-size);
          line-height: var(--ant-line-height);
          border-radius: var(--ant-border-radius);
          transition: all var(--ant-motion-duration-mid);
        }
        .ant-input-affix-wrapper::-moz-placeholder {
          opacity: 1;
        }
        .ant-input-affix-wrapper::placeholder {
          color: var(--ant-color-text-placeholder);
          user-select: none;
        }
        .ant-input-affix-wrapper:placeholder-shown {
          text-overflow: ellipsis;
        }
        .ant-input-affix-wrapper-lg {
          padding: var(--ant-input-padding-block-lg)
            var(--ant-input-padding-inline-lg);
          font-size: var(--ant-input-input-font-size-lg);
          line-height: var(--ant-line-height-lg);
          border-radius: var(--ant-border-radius-lg);
        }
        .ant-input-affix-wrapper-sm {
          padding: var(--ant-input-padding-block-sm)
            var(--ant-input-padding-inline-sm);
          font-size: var(--ant-input-input-font-size-sm);
          border-radius: var(--ant-border-radius-sm);
        }
        .ant-input-affix-wrapper-rtl,
        .ant-input-affix-wrapper-textarea-rtl {
          direction: rtl;
        }
        .ant-input-affix-wrapper:not(.ant-input-disabled):hover {
          z-index: 1;
        }
        .ant-input-search-with-button
          .ant-input-affix-wrapper:not(.ant-input-disabled):hover {
          z-index: 0;
        }
        .ant-input-affix-wrapper-focused,
        .ant-input-affix-wrapper:focus {
          z-index: 1;
        }
        .ant-input-affix-wrapper > input.ant-input {
          padding: 0;
        }
        .ant-input-affix-wrapper > input.ant-input,
        .ant-input-affix-wrapper > textarea.ant-input {
          font-size: inherit;
          border: none;
          border-radius: 0;
          outline: none;
          background: transparent;
          color: inherit;
        }
        .ant-input-affix-wrapper > input.ant-input::-ms-reveal,
        .ant-input-affix-wrapper > textarea.ant-input::-ms-reveal {
          display: none;
        }
        .ant-input-affix-wrapper > input.ant-input:focus,
        .ant-input-affix-wrapper > textarea.ant-input:focus {
          box-shadow: none !important;
        }
        .ant-input-affix-wrapper::before {
          display: inline-block;
          width: 0;
          visibility: hidden;
          content: "\a0";
        }
        .ant-input-affix-wrapper .ant-input-prefix,
        .ant-input-affix-wrapper .ant-input-suffix {
          display: flex;
          flex: none;
          align-items: center;
        }
        .ant-input-affix-wrapper .ant-input-prefix > *:not(:last-child),
        .ant-input-affix-wrapper .ant-input-suffix > *:not(:last-child) {
          margin-inline-end: var(--ant-padding-xs);
        }
        .ant-input-affix-wrapper .ant-input-show-count-suffix {
          color: var(--ant-color-text-description);
          direction: ltr;
        }
        .ant-input-affix-wrapper .ant-input-show-count-has-suffix {
          margin-inline-end: var(--ant-padding-xxs);
        }
        .ant-input-affix-wrapper .ant-input-prefix {
          margin-inline-end: var(--ant-padding-xxs);
        }
        .ant-input-affix-wrapper .ant-input-suffix {
          margin-inline-start: var(--ant-padding-xxs);
        }
        .ant-input-affix-wrapper .ant-input-clear-icon {
          margin: 0;
          padding: 0;
          line-height: 0;
          color: var(--ant-color-text-quaternary);
          font-size: var(--ant-font-size-icon);
          vertical-align: -1px;
          cursor: pointer;
          transition: color var(--ant-motion-duration-slow);
          border: none;
          outline: none;
          background-color: transparent;
        }
        .ant-input-affix-wrapper .ant-input-clear-icon:hover {
          color: var(--ant-color-icon);
        }
        .ant-input-affix-wrapper .ant-input-clear-icon:active {
          color: var(--ant-color-text);
        }
        .ant-input-affix-wrapper .ant-input-clear-icon-hidden {
          visibility: hidden;
        }
        .ant-input-affix-wrapper .ant-input-clear-icon-has-suffix {
          margin: 0 var(--ant-padding-xxs);
        }
        .ant-input-affix-wrapper .anticon.ant-input-password-icon {
          color: var(--ant-color-icon);
          cursor: pointer;
          transition: all var(--ant-motion-duration-slow);
        }
        .ant-input-affix-wrapper .anticon.ant-input-password-icon:hover {
          color: var(--ant-color-icon-hover);
        }
        .ant-input-underlined {
          border-radius: 0;
        }
        .ant-input-affix-wrapper-disabled .anticon.ant-input-password-icon {
          color: var(--ant-color-icon);
          cursor: not-allowed;
        }
        .ant-input-affix-wrapper-disabled
          .anticon.ant-input-password-icon:hover {
          color: var(--ant-color-icon);
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="19hd75r"
        data-token-hash="1scuisf"
      >
        .ant-input-css-var {
          box-sizing: border-box;
        }
        .ant-input-css-var::before,
        .ant-input-css-var::after {
          box-sizing: border-box;
        }
        .ant-input-css-var [class^="ant-input"],
        .ant-input-css-var [class*=" ant-input"] {
          box-sizing: border-box;
        }
        .ant-input-css-var [class^="ant-input"]::before,
        .ant-input-css-var [class*=" ant-input"]::before,
        .ant-input-css-var [class^="ant-input"]::after,
        .ant-input-css-var [class*=" ant-input"]::after {
          box-sizing: border-box;
        }
        .ant-input-group {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
          list-style: none;
          font-family: var(--ant-font-family);
          position: relative;
          display: table;
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
        }
        .ant-input-group[class*="col-"] {
          padding-inline-end: var(--ant-padding-xs);
        }
        .ant-input-group[class*="col-"]:last-child {
          padding-inline-end: 0;
        }
        .ant-input-group-lg .ant-input,
        .ant-input-group-lg > .ant-input-group-addon {
          padding: var(--ant-input-padding-block-lg)
            var(--ant-input-padding-inline-lg);
          font-size: var(--ant-input-input-font-size-lg);
          line-height: var(--ant-line-height-lg);
          border-radius: var(--ant-border-radius-lg);
        }
        .ant-input-group-sm .ant-input,
        .ant-input-group-sm > .ant-input-group-addon {
          padding: var(--ant-input-padding-block-sm)
            var(--ant-input-padding-inline-sm);
          font-size: var(--ant-input-input-font-size-sm);
          border-radius: var(--ant-border-radius-sm);
        }
        .ant-input-group-lg .ant-select-single .ant-select-selector {
          height: var(--ant-control-height-lg);
        }
        .ant-input-group-sm .ant-select-single .ant-select-selector {
          height: var(--ant-control-height-sm);
        }
        .ant-input-group > .ant-input {
          display: table-cell;
        }
        .ant-input-group > .ant-input:not(:first-child):not(:last-child) {
          border-radius: 0;
        }
        .ant-input-group .ant-input-group-addon,
        .ant-input-group .ant-input-group-wrap {
          display: table-cell;
          width: 1px;
          white-space: nowrap;
          vertical-align: middle;
        }
        .ant-input-group
          .ant-input-group-addon:not(:first-child):not(:last-child),
        .ant-input-group
          .ant-input-group-wrap:not(:first-child):not(:last-child) {
          border-radius: 0;
        }
        .ant-input-group .ant-input-group-wrap > * {
          display: block !important;
        }
        .ant-input-group .ant-input-group-addon {
          position: relative;
          padding: 0 var(--ant-input-padding-inline);
          color: var(--ant-color-text);
          font-weight: normal;
          font-size: var(--ant-input-input-font-size);
          text-align: center;
          border-radius: var(--ant-border-radius);
          transition: all var(--ant-motion-duration-slow);
          line-height: 1;
        }
        .ant-input-group .ant-input-group-addon .ant-select {
          margin: calc((var(--ant-input-padding-block) + 1px) * -1)
            calc(var(--ant-input-padding-inline) * -1);
        }
        .ant-input-group
          .ant-input-group-addon
          .ant-select.ant-select-single:not(.ant-select-customize-input):not(
            .ant-pagination-size-changer
          )
          .ant-select-selector {
          background-color: inherit;
          border: var(--ant-line-width) var(--ant-line-type) transparent;
          box-shadow: none;
        }
        .ant-input-group .ant-input-group-addon .ant-cascader-picker {
          margin: -9px calc(var(--ant-input-padding-inline) * -1);
          background-color: transparent;
        }
        .ant-input-group
          .ant-input-group-addon
          .ant-cascader-picker
          .ant-cascader-input {
          text-align: start;
          border: 0;
          box-shadow: none;
        }
        .ant-input-group .ant-input {
          width: 100%;
          margin-bottom: 0;
          text-align: inherit;
        }
        .ant-input-group .ant-input:focus {
          z-index: 1;
          border-inline-end-width: 1px;
        }
        .ant-input-group .ant-input:hover {
          z-index: 1;
          border-inline-end-width: 1px;
        }
        .ant-input-search-with-button .ant-input-group .ant-input:hover {
          z-index: 0;
        }
        .ant-input-group > .ant-input:first-child,
        .ant-input-group .ant-input-group-addon:first-child {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-group
          > .ant-input:first-child
          .ant-select
          .ant-select-selector,
        .ant-input-group
          .ant-input-group-addon:first-child
          .ant-select
          .ant-select-selector {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-group
          > .ant-input-affix-wrapper:not(:first-child)
          .ant-input {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-input-group
          > .ant-input-affix-wrapper:not(:last-child)
          .ant-input {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-group > .ant-input:last-child,
        .ant-input-group .ant-input-group-addon:last-child {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-input-group
          > .ant-input:last-child
          .ant-select
          .ant-select-selector,
        .ant-input-group
          .ant-input-group-addon:last-child
          .ant-select
          .ant-select-selector {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-input-group .ant-input-affix-wrapper:not(:last-child) {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-search
          .ant-input-group
          .ant-input-affix-wrapper:not(:last-child) {
          border-start-start-radius: var(--ant-border-radius);
          border-end-start-radius: var(--ant-border-radius);
        }
        .ant-input-group .ant-input-affix-wrapper:not(:first-child),
        .ant-input-search
          .ant-input-group
          .ant-input-affix-wrapper:not(:first-child) {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-input-group.ant-input-group-compact {
          display: block;
        }
        .ant-input-group.ant-input-group-compact::before {
          display: table;
          content: "";
        }
        .ant-input-group.ant-input-group-compact::after {
          display: table;
          clear: both;
          content: "";
        }
        .ant-input-group.ant-input-group-compact
          .ant-input-group-addon:not(:first-child):not(:last-child),
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrap:not(:first-child):not(:last-child),
        .ant-input-group.ant-input-group-compact
          > .ant-input:not(:first-child):not(:last-child) {
          border-inline-end-width: var(--ant-line-width);
        }
        .ant-input-group.ant-input-group-compact
          .ant-input-group-addon:not(:first-child):not(:last-child):hover,
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrap:not(:first-child):not(:last-child):hover,
        .ant-input-group.ant-input-group-compact
          > .ant-input:not(:first-child):not(:last-child):hover,
        .ant-input-group.ant-input-group-compact
          .ant-input-group-addon:not(:first-child):not(:last-child):focus,
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrap:not(:first-child):not(:last-child):focus,
        .ant-input-group.ant-input-group-compact
          > .ant-input:not(:first-child):not(:last-child):focus {
          z-index: 1;
        }
        .ant-input-group.ant-input-group-compact > * {
          display: inline-flex;
          float: none;
          vertical-align: top;
          border-radius: 0;
        }
        .ant-input-group.ant-input-group-compact > .ant-input-affix-wrapper,
        .ant-input-group.ant-input-group-compact
          > .ant-input-number-affix-wrapper,
        .ant-input-group.ant-input-group-compact > .ant-picker-range {
          display: inline-flex;
        }
        .ant-input-group.ant-input-group-compact > *:not(:last-child) {
          margin-inline-end: calc(var(--ant-line-width) * -1);
          border-inline-end-width: var(--ant-line-width);
        }
        .ant-input-group.ant-input-group-compact .ant-input {
          float: none;
        }
        .ant-input-group.ant-input-group-compact
          > .ant-select
          > .ant-select-selector,
        .ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete
          .ant-input,
        .ant-input-group.ant-input-group-compact
          > .ant-cascader-picker
          .ant-input,
        .ant-input-group.ant-input-group-compact
          > .ant-input-group-wrapper
          .ant-input {
          border-inline-end-width: var(--ant-line-width);
          border-radius: 0;
        }
        .ant-input-group.ant-input-group-compact
          > .ant-select
          > .ant-select-selector:hover,
        .ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete
          .ant-input:hover,
        .ant-input-group.ant-input-group-compact
          > .ant-cascader-picker
          .ant-input:hover,
        .ant-input-group.ant-input-group-compact
          > .ant-input-group-wrapper
          .ant-input:hover,
        .ant-input-group.ant-input-group-compact
          > .ant-select
          > .ant-select-selector:focus,
        .ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete
          .ant-input:focus,
        .ant-input-group.ant-input-group-compact
          > .ant-cascader-picker
          .ant-input:focus,
        .ant-input-group.ant-input-group-compact
          > .ant-input-group-wrapper
          .ant-input:focus {
          z-index: 1;
        }
        .ant-input-group.ant-input-group-compact > .ant-select-focused {
          z-index: 1;
        }
        .ant-input-group.ant-input-group-compact
          > .ant-select
          > .ant-select-arrow {
          z-index: 1;
        }
        .ant-input-group.ant-input-group-compact > *:first-child,
        .ant-input-group.ant-input-group-compact
          > .ant-select:first-child
          > .ant-select-selector,
        .ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete:first-child
          .ant-input,
        .ant-input-group.ant-input-group-compact
          > .ant-cascader-picker:first-child
          .ant-input {
          border-start-start-radius: var(--ant-border-radius);
          border-end-start-radius: var(--ant-border-radius);
        }
        .ant-input-group.ant-input-group-compact > *:last-child,
        .ant-input-group.ant-input-group-compact
          > .ant-select:last-child
          > .ant-select-selector,
        .ant-input-group.ant-input-group-compact
          > .ant-cascader-picker:last-child
          .ant-input,
        .ant-input-group.ant-input-group-compact
          > .ant-cascader-picker-focused:last-child
          .ant-input {
          border-inline-end-width: var(--ant-line-width);
          border-start-end-radius: var(--ant-border-radius);
          border-end-end-radius: var(--ant-border-radius);
        }
        .ant-input-group.ant-input-group-compact
          > .ant-select-auto-complete
          .ant-input {
          vertical-align: top;
        }
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrapper
          + .ant-input-group-wrapper {
          margin-inline-start: calc(var(--ant-line-width) * -1);
        }
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrapper
          + .ant-input-group-wrapper
          .ant-input-affix-wrapper {
          border-radius: 0;
        }
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrapper:not(:last-child).ant-input-search
          > .ant-input-group
          > .ant-input-group-addon
          > .ant-input-search-button {
          border-radius: 0;
        }
        .ant-input-group.ant-input-group-compact
          .ant-input-group-wrapper:not(:last-child).ant-input-search
          > .ant-input-group
          > .ant-input {
          border-start-start-radius: var(--ant-border-radius);
          border-start-end-radius: 0;
          border-end-end-radius: 0;
          border-end-start-radius: var(--ant-border-radius);
        }
        .ant-input-group-rtl {
          direction: rtl;
        }
        .ant-input-group-wrapper {
          display: inline-block;
          width: 100%;
          text-align: start;
          vertical-align: top;
        }
        .ant-input-group-wrapper-rtl {
          direction: rtl;
        }
        .ant-input-group-wrapper-lg .ant-input-group-addon {
          border-radius: var(--ant-border-radius-lg);
          font-size: var(--ant-input-input-font-size-lg);
        }
        .ant-input-group-wrapper-sm .ant-input-group-addon {
          border-radius: var(--ant-border-radius-sm);
        }
        .ant-input-group-wrapper-outlined .ant-input-group-addon {
          background: var(--ant-input-addon-bg);
          border: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
        }
        .ant-input-group-wrapper-outlined .ant-input-group-addon:first-child {
          border-inline-end: 0;
        }
        .ant-input-group-wrapper-outlined .ant-input-group-addon:last-child {
          border-inline-start: 0;
        }
        .ant-input-group-wrapper-outlined.ant-input-group-wrapper-status-error
          .ant-input-group-addon {
          border-color: var(--ant-color-error);
          color: var(--ant-color-error-text);
        }
        .ant-input-group-wrapper-outlined.ant-input-group-wrapper-status-warning
          .ant-input-group-addon {
          border-color: var(--ant-color-warning);
          color: var(--ant-color-warning-text);
        }
        .ant-input-group-wrapper-outlined.ant-input-group-wrapper-disabled
          .ant-input-group-addon {
          color: var(--ant-color-text-disabled);
          background-color: var(--ant-color-bg-container-disabled);
          border-color: var(--ant-color-border);
          box-shadow: none;
          cursor: not-allowed;
          opacity: 1;
        }
        .ant-input-group-wrapper-outlined.ant-input-group-wrapper-disabled
          .ant-input-group-addon
          input[disabled],
        .ant-input-group-wrapper-outlined.ant-input-group-wrapper-disabled
          .ant-input-group-addon
          textarea[disabled] {
          cursor: not-allowed;
        }
        .ant-input-group-wrapper-outlined.ant-input-group-wrapper-disabled
          .ant-input-group-addon:hover:not([disabled]) {
          border-color: var(--ant-color-border);
          background-color: var(--ant-color-bg-container-disabled);
        }
        .ant-input-group-wrapper-filled .ant-input-group-addon {
          background: var(--ant-color-fill-tertiary);
        }
        .ant-input-group-wrapper-filled .ant-input-group-addon:last-child {
          position: static;
        }
        .ant-input-group-wrapper-filled.ant-input-group-wrapper-status-error
          .ant-input-group-addon {
          background: var(--ant-color-error-bg);
          color: var(--ant-color-error-text);
        }
        .ant-input-group-wrapper-filled.ant-input-group-wrapper-status-warning
          .ant-input-group-addon {
          background: var(--ant-color-warning-bg);
          color: var(--ant-color-warning-text);
        }
        .ant-input-group-wrapper-filled.ant-input-group-wrapper-disabled
          .ant-input-group-addon {
          background: var(--ant-color-fill-tertiary);
          color: var(--ant-color-text-disabled);
        }
        .ant-input-group-wrapper-filled.ant-input-group-wrapper-disabled
          .ant-input-group-addon:first-child {
          border-inline-start: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
          border-top: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
          border-bottom: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
        }
        .ant-input-group-wrapper-filled.ant-input-group-wrapper-disabled
          .ant-input-group-addon:last-child {
          border-inline-end: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
          border-top: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
          border-bottom: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
        }
        .ant-input-group-wrapper:not(.ant-input-compact-first-item):not(
            .ant-input-compact-last-item
          ).ant-input-compact-item
          .ant-input,
        .ant-input-group-wrapper:not(.ant-input-compact-first-item):not(
            .ant-input-compact-last-item
          ).ant-input-compact-item
          .ant-input-group-addon {
          border-radius: 0;
        }
        .ant-input-group-wrapper:not(
            .ant-input-compact-last-item
          ).ant-input-compact-first-item
          .ant-input,
        .ant-input-group-wrapper:not(
            .ant-input-compact-last-item
          ).ant-input-compact-first-item
          .ant-input-group-addon {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-group-wrapper:not(
            .ant-input-compact-first-item
          ).ant-input-compact-last-item
          .ant-input,
        .ant-input-group-wrapper:not(
            .ant-input-compact-first-item
          ).ant-input-compact-last-item
          .ant-input-group-addon {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-input-group-wrapper:not(
            .ant-input-compact-last-item
          ).ant-input-compact-item
          .ant-input-affix-wrapper {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-group-wrapper:not(
            .ant-input-compact-first-item
          ).ant-input-compact-item
          .ant-input-affix-wrapper {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-input-search
          .ant-input:hover
          + .ant-input-group-addon
          .ant-input-search-button:not(.ant-btn-color-primary):not(
            .ant-btn-variant-text
          ),
        .ant-input-search
          .ant-input:focus
          + .ant-input-group-addon
          .ant-input-search-button:not(.ant-btn-color-primary):not(
            .ant-btn-variant-text
          ) {
          border-inline-start-color: var(--ant-color-primary-hover);
        }
        .ant-input-search .ant-input-affix-wrapper {
          height: var(--ant-control-height);
          border-radius: 0;
        }
        .ant-input-search .ant-input-lg {
          line-height: calc(var(--ant-line-height-lg) - 0.0002);
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child {
          inset-inline-start: -1px;
          padding: 0;
          border: 0;
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child
          .ant-input-search-button {
          margin-inline-end: -1px;
          border-start-start-radius: 0;
          border-end-start-radius: 0;
          box-shadow: none;
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child
          .ant-input-search-button:not(.ant-btn-color-primary) {
          color: var(--ant-color-text-description);
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child
          .ant-input-search-button:not(.ant-btn-color-primary):hover {
          color: var(--ant-color-primary-hover);
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child
          .ant-input-search-button:not(.ant-btn-color-primary):active {
          color: var(--ant-color-primary-active);
        }
        .ant-input-search
          > .ant-input-group
          > .ant-input-group-addon:last-child
          .ant-input-search-button:not(
            .ant-btn-color-primary
          ).ant-btn-loading::before {
          inset: 0;
        }
        .ant-input-search .ant-input-search-button {
          height: var(--ant-control-height);
        }
        .ant-input-search .ant-input-search-button:hover,
        .ant-input-search .ant-input-search-button:focus {
          z-index: 1;
        }
        .ant-input-search-large .ant-input-affix-wrapper,
        .ant-input-search-large .ant-input-search-button {
          height: var(--ant-control-height-lg);
        }
        .ant-input-search-small .ant-input-affix-wrapper,
        .ant-input-search-small .ant-input-search-button {
          height: var(--ant-control-height-sm);
        }
        .ant-input-search-rtl {
          direction: rtl;
        }
        .ant-input-search.ant-input-compact-item:not(
            .ant-input-compact-last-item
          )
          .ant-input-group-addon
          .ant-input-search-button {
          margin-inline-end: calc(var(--ant-line-width) * -1);
          border-radius: 0;
        }
        .ant-input-search.ant-input-compact-item:not(
            .ant-input-compact-first-item
          )
          .ant-input,
        .ant-input-search.ant-input-compact-item:not(
            .ant-input-compact-first-item
          )
          .ant-input-affix-wrapper {
          border-radius: 0;
        }
        .ant-input-search.ant-input-compact-item
          > .ant-input-group-addon
          .ant-input-search-button:hover,
        .ant-input-search.ant-input-compact-item > .ant-input:hover,
        .ant-input-search.ant-input-compact-item .ant-input-affix-wrapper:hover,
        .ant-input-search.ant-input-compact-item
          > .ant-input-group-addon
          .ant-input-search-button:focus,
        .ant-input-search.ant-input-compact-item > .ant-input:focus,
        .ant-input-search.ant-input-compact-item .ant-input-affix-wrapper:focus,
        .ant-input-search.ant-input-compact-item
          > .ant-input-group-addon
          .ant-input-search-button:active,
        .ant-input-search.ant-input-compact-item > .ant-input:active,
        .ant-input-search.ant-input-compact-item
          .ant-input-affix-wrapper:active {
          z-index: 2;
        }
        .ant-input-search.ant-input-compact-item
          > .ant-input-affix-wrapper-focused {
          z-index: 2;
        }
        .ant-input-out-of-range,
        .ant-input-out-of-range input,
        .ant-input-out-of-range textarea,
        .ant-input-out-of-range .ant-input-show-count-suffix,
        .ant-input-out-of-range .ant-input-data-count {
          color: var(--ant-color-error);
        }
        .ant-input-compact-item:not(.ant-input-compact-last-item) {
          margin-inline-end: calc(var(--ant-line-width) * -1);
        }
        .ant-input-compact-item:hover,
        .ant-input-compact-item:focus,
        .ant-input-compact-item:active {
          z-index: 2;
        }
        .ant-input-compact-item[disabled] {
          z-index: 0;
        }
        .ant-input-compact-item:not(.ant-input-compact-first-item):not(
            .ant-input-compact-last-item
          ) {
          border-radius: 0;
        }
        .ant-input-compact-item:not(
            .ant-input-compact-last-item
          ).ant-input-compact-first-item,
        .ant-input-compact-item:not(
            .ant-input-compact-last-item
          ).ant-input-compact-first-item.ant-input-sm,
        .ant-input-compact-item:not(
            .ant-input-compact-last-item
          ).ant-input-compact-first-item.ant-input-lg {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-input-compact-item:not(
            .ant-input-compact-first-item
          ).ant-input-compact-last-item,
        .ant-input-compact-item:not(
            .ant-input-compact-first-item
          ).ant-input-compact-last-item.ant-input-sm,
        .ant-input-compact-item:not(
            .ant-input-compact-first-item
          ).ant-input-compact-last-item.ant-input-lg {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1hd57vn"
        data-token-hash="1scuisf"
      >
        .ant-row {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-row::before,
        .ant-row::after {
          box-sizing: border-box;
        }
        .ant-row [class^="ant-row"],
        .ant-row [class*=" ant-row"] {
          box-sizing: border-box;
        }
        .ant-row [class^="ant-row"]::before,
        .ant-row [class*=" ant-row"]::before,
        .ant-row [class^="ant-row"]::after,
        .ant-row [class*=" ant-row"]::after {
          box-sizing: border-box;
        }
        .ant-row {
          display: flex;
          flex-flow: row wrap;
          min-width: 0;
        }
        .ant-row::before,
        .ant-row::after {
          display: flex;
        }
        .ant-row-no-wrap {
          flex-wrap: nowrap;
        }
        .ant-row-start {
          justify-content: flex-start;
        }
        .ant-row-center {
          justify-content: center;
        }
        .ant-row-end {
          justify-content: flex-end;
        }
        .ant-row-space-between {
          justify-content: space-between;
        }
        .ant-row-space-around {
          justify-content: space-around;
        }
        .ant-row-space-evenly {
          justify-content: space-evenly;
        }
        .ant-row-top {
          align-items: flex-start;
        }
        .ant-row-middle {
          align-items: center;
        }
        .ant-row-bottom {
          align-items: flex-end;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1qj7o6k"
        data-token-hash="ShareFile"
      >
        .ShareFile.ant-checkbox-css-var {
          --ant-color-primary: #6356f6;
          --ant-color-primary-hover: #7d81f5;
          --ant-line-width-focus: 1.5px;
          --ant-color-primary-border: #b631ec;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1ny32lo"
        data-token-hash="1scuisf"
      >
        .ant-wave {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-wave::before,
        .ant-wave::after {
          box-sizing: border-box;
        }
        .ant-wave [class^="ant-wave"],
        .ant-wave [class*=" ant-wave"] {
          box-sizing: border-box;
        }
        .ant-wave [class^="ant-wave"]::before,
        .ant-wave [class*=" ant-wave"]::before,
        .ant-wave [class^="ant-wave"]::after,
        .ant-wave [class*=" ant-wave"]::after {
          box-sizing: border-box;
        }
        .ant-wave {
          position: absolute;
          background: transparent;
          pointer-events: none;
          box-sizing: border-box;
          color: var(--wave-color, var(--ant-color-primary));
          box-shadow: 0 0 0 0 currentcolor;
          opacity: 0.2;
        }
        .ant-wave.wave-motion-appear {
          transition: box-shadow 0.4s var(--ant-motion-ease-out-circ),
            opacity 2s var(--ant-motion-ease-out-circ);
        }
        .ant-wave.wave-motion-appear-active {
          box-shadow: 0 0 0 6px currentcolor;
          opacity: 0;
        }
        .ant-wave.wave-motion-appear.wave-quick {
          transition: box-shadow var(--ant-motion-duration-slow)
              var(--ant-motion-ease-in-out),
            opacity var(--ant-motion-duration-slow)
              var(--ant-motion-ease-in-out);
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1dnskon"
        data-token-hash="1scuisf"
      >
        .ant-checkbox-css-var {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-checkbox-css-var::before,
        .ant-checkbox-css-var::after {
          box-sizing: border-box;
        }
        .ant-checkbox-css-var [class^="ant-checkbox"],
        .ant-checkbox-css-var [class*=" ant-checkbox"] {
          box-sizing: border-box;
        }
        .ant-checkbox-css-var [class^="ant-checkbox"]::before,
        .ant-checkbox-css-var [class*=" ant-checkbox"]::before,
        .ant-checkbox-css-var [class^="ant-checkbox"]::after,
        .ant-checkbox-css-var [class*=" ant-checkbox"]::after {
          box-sizing: border-box;
        }
        .ant-checkbox-group {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
          list-style: none;
          font-family: var(--ant-font-family);
          display: inline-flex;
          flex-wrap: wrap;
          column-gap: var(--ant-margin-xs);
        }
        .ant-checkbox-group > .ant-row {
          flex: 1;
        }
        .ant-checkbox-wrapper {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: var(--ant-line-height);
          list-style: none;
          font-family: var(--ant-font-family);
          display: inline-flex;
          align-items: baseline;
          cursor: pointer;
        }
        .ant-checkbox-wrapper:after {
          display: inline-block;
          width: 0;
          overflow: hidden;
          content: "\a0";
        }
        .ant-checkbox-wrapper + .ant-checkbox-wrapper {
          margin-inline-start: 0;
        }
        .ant-checkbox-wrapper.ant-checkbox-wrapper-in-form-item
          input[type="checkbox"] {
          width: 14px;
          height: 14px;
        }
        .ant-checkbox {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          color: var(--ant-color-text);
          font-size: var(--ant-font-size);
          line-height: 1;
          list-style: none;
          font-family: var(--ant-font-family);
          position: relative;
          white-space: nowrap;
          cursor: pointer;
          border-radius: var(--ant-border-radius-sm);
          align-self: center;
        }
        .ant-checkbox .ant-checkbox-input {
          position: absolute;
          inset: 0;
          z-index: 1;
          cursor: pointer;
          opacity: 0;
          margin: 0;
        }
        .ant-checkbox .ant-checkbox-input:focus-visible + .ant-checkbox-inner {
          outline: var(--ant-line-width-focus) solid
            var(--ant-color-primary-border);
          outline-offset: 1px;
          transition: outline-offset 0s, outline 0s;
        }
        .ant-checkbox .ant-checkbox-inner {
          box-sizing: border-box;
          display: block;
          width: var(--ant-control-interactive-size);
          height: var(--ant-control-interactive-size);
          direction: ltr;
          background-color: var(--ant-color-bg-container);
          border: var(--ant-line-width) var(--ant-line-type)
            var(--ant-color-border);
          border-radius: var(--ant-border-radius-sm);
          border-collapse: separate;
          transition: all var(--ant-motion-duration-slow);
        }
        .ant-checkbox .ant-checkbox-inner:after {
          box-sizing: border-box;
          position: absolute;
          top: 50%;
          inset-inline-start: 25%;
          display: table;
          width: calc(var(--ant-control-interactive-size) / 14 * 5);
          height: calc(var(--ant-control-interactive-size) / 14 * 8);
          border: var(--ant-line-width-bold) solid var(--ant-color-white);
          border-top: 0;
          border-inline-start: 0;
          transform: rotate(45deg) scale(0) translate(-50%, -50%);
          opacity: 0;
          content: "";
          transition: all var(--ant-motion-duration-fast)
              var(--ant-motion-ease-in-back),
            opacity var(--ant-motion-duration-fast);
        }
        .ant-checkbox + span {
          padding-inline-start: var(--ant-padding-xs);
          padding-inline-end: var(--ant-padding-xs);
        }
        .ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover
          .ant-checkbox-inner,
        .ant-checkbox:not(.ant-checkbox-disabled):hover .ant-checkbox-inner {
          border-color: var(--ant-color-primary);
        }
        .ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover
          .ant-checkbox-checked:not(.ant-checkbox-disabled)
          .ant-checkbox-inner {
          background-color: var(--ant-color-primary-hover);
          border-color: transparent;
        }
        .ant-checkbox-wrapper:not(.ant-checkbox-wrapper-disabled):hover
          .ant-checkbox-checked:not(.ant-checkbox-disabled):after {
          border-color: var(--ant-color-primary-hover);
        }
        .ant-checkbox-checked .ant-checkbox-inner {
          background-color: var(--ant-color-primary);
          border-color: var(--ant-color-primary);
        }
        .ant-checkbox-checked .ant-checkbox-inner:after {
          opacity: 1;
          transform: rotate(45deg) scale(1) translate(-50%, -50%);
          transition: all var(--ant-motion-duration-mid)
            var(--ant-motion-ease-out-back) var(--ant-motion-duration-fast);
        }
        .ant-checkbox-wrapper-checked:not(.ant-checkbox-wrapper-disabled):hover
          .ant-checkbox-inner,
        .ant-checkbox-checked:not(.ant-checkbox-disabled):hover
          .ant-checkbox-inner {
          background-color: var(--ant-color-primary-hover);
          border-color: transparent;
        }
        .ant-checkbox-indeterminate .ant-checkbox-inner {
          background-color: var(--ant-color-bg-container);
          border-color: var(--ant-color-border);
        }
        .ant-checkbox-indeterminate .ant-checkbox-inner:after {
          top: 50%;
          inset-inline-start: 50%;
          width: calc(var(--ant-font-size-lg) / 2);
          height: calc(var(--ant-font-size-lg) / 2);
          background-color: var(--ant-color-primary);
          border: 0;
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
          content: "";
        }
        .ant-checkbox-indeterminate:hover .ant-checkbox-inner {
          background-color: var(--ant-color-bg-container);
          border-color: var(--ant-color-primary);
        }
        .ant-checkbox-wrapper-disabled {
          cursor: not-allowed;
        }
        .ant-checkbox-disabled,
        .ant-checkbox-disabled .ant-checkbox-input {
          cursor: not-allowed;
          pointer-events: none;
        }
        .ant-checkbox-disabled .ant-checkbox-inner {
          background: var(--ant-color-bg-container-disabled);
          border-color: var(--ant-color-border);
        }
        .ant-checkbox-disabled .ant-checkbox-inner:after {
          border-color: var(--ant-color-text-disabled);
        }
        .ant-checkbox-disabled:after {
          display: none;
        }
        .ant-checkbox-disabled + span {
          color: var(--ant-color-text-disabled);
        }
        .ant-checkbox-disabled.ant-checkbox-indeterminate
          .ant-checkbox-inner::after {
          background: var(--ant-color-text-disabled);
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="12zkqn"
        data-token-hash="ShareFile"
      >
        .ShareFile.ant-btn {
          --ant-border-radius: 1000px;
          --ant-border-radius-xs: 1000px;
          --ant-border-radius-sm: 1000px;
          --ant-border-radius-lg: 1000px;
          --ant-color-error-bg: transparent;
          --ant-color-error-bg-hover: #fce9e9;
          --ant-color-primary-active: #3928a4;
          --ant-color-primary-bg-hover: #3928a4;
          --ant-color-bg-text-active: #ccd4ff;
          --ant-line-width-focus: 1.5px;
          --ant-button-blue-shadow-color: 0 1px 0 rgba(19, 155, 255, 0.11);
          --ant-button-purple-shadow-color: 0 1px 0 rgba(19, 73, 255, 0.11);
          --ant-button-cyan-shadow-color: 0 1px 0 rgba(19, 255, 173, 0.11);
          --ant-button-green-shadow-color: 0 1px 0 rgba(19, 255, 46, 0.11);
          --ant-button-magenta-shadow-color: 0 1px 0 rgba(180, 5, 255, 0.04);
          --ant-button-pink-shadow-color: 0 1px 0 rgba(255, 5, 105, 0.06);
          --ant-button-red-shadow-color: 0 1px 0 rgba(222, 11, 11, 0.09);
          --ant-button-orange-shadow-color: 0 1px 0 rgba(247, 80, 5, 0.12);
          --ant-button-yellow-shadow-color: 0 1px 0 rgba(255, 235, 15, 0.1);
          --ant-button-volcano-shadow-color: 0 1px 0 rgba(255, 125, 25, 0.1);
          --ant-button-geekblue-shadow-color: 0 1px 0 rgba(5, 88, 255, 0.06);
          --ant-button-lime-shadow-color: 0 1px 0 rgba(225, 255, 5, 0.1);
          --ant-button-gold-shadow-color: 0 1px 0 rgba(255, 215, 5, 0.1);
          --ant-button-font-weight: 400;
          --ant-button-default-shadow: 0 1px 0 #0C0D0DF;
          --ant-button-primary-shadow: 0 1px 0 #6356f6;
          --ant-button-danger-shadow: 0 1px 0 rgba(222, 11, 11, 0.09);
          --ant-button-primary-color: #ffffff;
          --ant-button-danger-color: #ffffff;
          --ant-button-border-color-disabled: #f2f2f3;
          --ant-button-default-ghost-color: #ffffff;
          --ant-button-ghost-bg: transparent;
          --ant-button-default-ghost-border-color: #ffffff;
          --ant-button-padding-inline: 16px;
          --ant-button-padding-inline-lg: 16px;
          --ant-button-padding-inline-sm: 12px;
          --ant-button-only-icon-size: 18px;
          --ant-button-only-icon-size-sm: 16px;
          --ant-button-only-icon-size-lg: 20px;
          --ant-button-group-border-color: #3928a4;
          --ant-button-link-hover-bg: transparent;
          --ant-button-text-text-color: #0c0d0d;
          --ant-button-text-text-hover-color: #0c0d0d;
          --ant-button-text-text-active-color: #0c0d0d;
          --ant-button-text-hover-bg: #ccd4ff;
          --ant-button-default-color: #6356f6;
          --ant-button-default-bg: transparent;
          --ant-button-default-border-color: #6356f6;
          --ant-button-default-border-color-disabled: #878d92;
          --ant-button-default-hover-bg: #ccd4ff;
          --ant-button-default-hover-color: #3928a4;
          --ant-button-default-hover-border-color: #3928a4;
          --ant-button-default-active-bg: #ffffff;
          --ant-button-default-active-color: #3928a4;
          --ant-button-default-active-border-color: #3928a4;
          --ant-button-solid-text-color: #fff;
          --ant-button-content-font-size: 14px;
          --ant-button-content-font-size-sm: 12px;
          --ant-button-content-font-size-lg: 16px;
          --ant-button-content-line-height: 1.5714285714285714;
          --ant-button-content-line-height-sm: 1.6666666666666667;
          --ant-button-content-line-height-lg: 1.5;
          --ant-button-padding-block: 9.5px;
          --ant-button-padding-block-sm: 7px;
          --ant-button-padding-block-lg: 11.5px;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="1wa5wb1"
        data-token-hash="1scuisf"
      >
        .ant-btn {
          font-family: var(--ant-font-family);
          font-size: var(--ant-font-size);
          box-sizing: border-box;
        }
        .ant-btn::before,
        .ant-btn::after {
          box-sizing: border-box;
        }
        .ant-btn [class^="ant-btn"],
        .ant-btn [class*=" ant-btn"] {
          box-sizing: border-box;
        }
        .ant-btn [class^="ant-btn"]::before,
        .ant-btn [class*=" ant-btn"]::before,
        .ant-btn [class^="ant-btn"]::after,
        .ant-btn [class*=" ant-btn"]::after {
          box-sizing: border-box;
        }
        .ant-btn {
          outline: none;
          position: relative;
          display: inline-flex;
          gap: var(--ant-margin-xs);
          align-items: center;
          justify-content: center;
          font-weight: var(--ant-button-font-weight);
          white-space: nowrap;
          text-align: center;
          background-image: none;
          background: transparent;
          border: var(--ant-line-width) var(--ant-line-type) transparent;
          cursor: pointer;
          transition: all var(--ant-motion-duration-mid)
            var(--ant-motion-ease-in-out);
          user-select: none;
          touch-action: manipulation;
          color: var(--ant-color-text);
        }
        .ant-btn:disabled > * {
          pointer-events: none;
        }
        .ant-btn .ant-btn-icon > svg {
          display: inline-flex;
          align-items: center;
          color: inherit;
          font-style: normal;
          line-height: 0;
          text-align: center;
          text-transform: none;
          vertical-align: -0.125em;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .ant-btn .ant-btn-icon > svg > * {
          line-height: 1;
        }
        .ant-btn .ant-btn-icon > svg svg {
          display: inline-block;
        }
        .ant-btn > a {
          color: currentColor;
        }
        .ant-btn:not(:disabled):focus-visible {
          outline: var(--ant-line-width-focus) solid
            var(--ant-color-primary-border);
          outline-offset: 1px;
          transition: outline-offset 0s, outline 0s;
        }
        .ant-btn.ant-btn-two-chinese-chars::first-letter {
          letter-spacing: 0.34em;
        }
        .ant-btn.ant-btn-two-chinese-chars > *:not(.anticon) {
          margin-inline-end: -0.34em;
          letter-spacing: 0.34em;
        }
        .ant-btn.ant-btn-icon-only {
          padding-inline: 0;
        }
        .ant-btn.ant-btn-icon-only.ant-btn-compact-item {
          flex: none;
        }
        .ant-btn.ant-btn-icon-only.ant-btn-round {
          width: auto;
        }
        .ant-btn.ant-btn-loading {
          opacity: var(--ant-opacity-loading);
          cursor: default;
        }
        .ant-btn .ant-btn-loading-icon {
          transition: width var(--ant-motion-duration-slow)
              var(--ant-motion-ease-in-out),
            opacity var(--ant-motion-duration-slow)
              var(--ant-motion-ease-in-out),
            margin var(--ant-motion-duration-slow) var(--ant-motion-ease-in-out);
        }
        .ant-btn:not(.ant-btn-icon-end)
          .ant-btn-loading-icon-motion-appear-start,
        .ant-btn:not(.ant-btn-icon-end)
          .ant-btn-loading-icon-motion-enter-start {
          margin-inline-end: calc(var(--ant-margin-xs) * -1);
        }
        .ant-btn:not(.ant-btn-icon-end)
          .ant-btn-loading-icon-motion-appear-active,
        .ant-btn:not(.ant-btn-icon-end)
          .ant-btn-loading-icon-motion-enter-active {
          margin-inline-end: 0;
        }
        .ant-btn:not(.ant-btn-icon-end)
          .ant-btn-loading-icon-motion-leave-start {
          margin-inline-end: 0;
        }
        .ant-btn:not(.ant-btn-icon-end)
          .ant-btn-loading-icon-motion-leave-active {
          margin-inline-end: calc(var(--ant-margin-xs) * -1);
        }
        .ant-btn-icon-end {
          flex-direction: row-reverse;
        }
        .ant-btn-icon-end .ant-btn-loading-icon-motion-appear-start,
        .ant-btn-icon-end .ant-btn-loading-icon-motion-enter-start {
          margin-inline-start: calc(var(--ant-margin-xs) * -1);
        }
        .ant-btn-icon-end .ant-btn-loading-icon-motion-appear-active,
        .ant-btn-icon-end .ant-btn-loading-icon-motion-enter-active {
          margin-inline-start: 0;
        }
        .ant-btn-icon-end .ant-btn-loading-icon-motion-leave-start {
          margin-inline-start: 0;
        }
        .ant-btn-icon-end .ant-btn-loading-icon-motion-leave-active {
          margin-inline-start: calc(var(--ant-margin-xs) * -1);
        }
        .ant-btn {
          font-size: var(--ant-button-content-font-size);
          height: var(--ant-control-height);
          padding: 0px var(--ant-button-padding-inline);
          border-radius: var(--ant-border-radius);
        }
        .ant-btn.ant-btn-icon-only {
          width: var(--ant-control-height);
        }
        .ant-btn.ant-btn-icon-only .anticon {
          font-size: var(--ant-button-only-icon-size);
        }
        .ant-btn.ant-btn-circle.ant-btn {
          min-width: var(--ant-control-height);
          padding-inline-start: 0;
          padding-inline-end: 0;
          border-radius: 50%;
        }
        .ant-btn.ant-btn-round.ant-btn {
          border-radius: var(--ant-control-height);
          padding-inline-start: calc(var(--ant-control-height) / 2);
          padding-inline-end: calc(var(--ant-control-height) / 2);
        }
        .ant-btn-sm {
          font-size: var(--ant-button-content-font-size-sm);
          height: var(--ant-control-height-sm);
          padding: 0px var(--ant-button-padding-inline-sm);
          border-radius: var(--ant-border-radius-sm);
        }
        .ant-btn-sm.ant-btn-icon-only {
          width: var(--ant-control-height-sm);
        }
        .ant-btn-sm.ant-btn-icon-only .anticon {
          font-size: var(--ant-button-only-icon-size-sm);
        }
        .ant-btn.ant-btn-circle.ant-btn-sm {
          min-width: var(--ant-control-height-sm);
          padding-inline-start: 0;
          padding-inline-end: 0;
          border-radius: 50%;
        }
        .ant-btn.ant-btn-round.ant-btn-sm {
          border-radius: var(--ant-control-height-sm);
          padding-inline-start: calc(var(--ant-control-height-sm) / 2);
          padding-inline-end: calc(var(--ant-control-height-sm) / 2);
        }
        .ant-btn-lg {
          font-size: var(--ant-button-content-font-size-lg);
          height: var(--ant-control-height-lg);
          padding: 0px var(--ant-button-padding-inline-lg);
          border-radius: var(--ant-border-radius-lg);
        }
        .ant-btn-lg.ant-btn-icon-only {
          width: var(--ant-control-height-lg);
        }
        .ant-btn-lg.ant-btn-icon-only .anticon {
          font-size: var(--ant-button-only-icon-size-lg);
        }
        .ant-btn.ant-btn-circle.ant-btn-lg {
          min-width: var(--ant-control-height-lg);
          padding-inline-start: 0;
          padding-inline-end: 0;
          border-radius: 50%;
        }
        .ant-btn.ant-btn-round.ant-btn-lg {
          border-radius: var(--ant-control-height-lg);
          padding-inline-start: calc(var(--ant-control-height-lg) / 2);
          padding-inline-end: calc(var(--ant-control-height-lg) / 2);
        }
        .ant-btn.ant-btn-block {
          width: 100%;
        }
        .ant-btn-color-default {
          color: var(--ant-button-default-color);
          box-shadow: var(--ant-button-default-shadow);
        }
        .ant-btn-color-default.ant-btn-variant-solid {
          color: var(--ant-button-solid-text-color);
          background: var(--ant-color-bg-solid);
        }
        .ant-btn-color-default.ant-btn-variant-solid:disabled,
        .ant-btn-color-default.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-default.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-button-solid-text-color);
          background: var(--ant-color-bg-solid-hover);
        }
        .ant-btn-color-default.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-button-solid-text-color);
          background: var(--ant-color-bg-solid-active);
        }
        .ant-btn-color-default.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-default.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-color-fill-tertiary);
        }
        .ant-btn-color-default.ant-btn-variant-filled:disabled,
        .ant-btn-color-default.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-default.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-color-fill-secondary);
        }
        .ant-btn-color-default.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-color-fill);
        }
        .ant-btn-color-default.ant-btn-background-ghost {
          color: var(--ant-button-default-ghost-color);
          background: var(--ant-button-ghost-bg);
          border-color: var(--ant-button-default-ghost-border-color);
          box-shadow: none;
        }
        .ant-btn-color-default.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-button-ghost-bg);
        }
        .ant-btn-color-default.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-button-ghost-bg);
        }
        .ant-btn-color-default.ant-btn-background-ghost:disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
          border-color: var(--ant-color-border);
        }
        .ant-btn-color-default.ant-btn-variant-link {
          color: var(--ant-button-text-text-color);
          box-shadow: none;
        }
        .ant-btn-color-default.ant-btn-variant-link:disabled,
        .ant-btn-color-default.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-default.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-link-hover);
          background: var(--ant-button-link-hover-bg);
        }
        .ant-btn-color-default.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-link-active);
        }
        .ant-btn-color-primary {
          color: var(--ant-color-primary);
          box-shadow: var(--ant-button-primary-shadow);
        }
        .ant-btn-color-primary.ant-btn-variant-outlined,
        .ant-btn-color-primary.ant-btn-variant-dashed {
          border-color: var(--ant-color-primary);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-primary.ant-btn-variant-outlined:disabled,
        .ant-btn-color-primary.ant-btn-variant-dashed:disabled,
        .ant-btn-color-primary.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-primary.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-primary.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-primary.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-primary-text-hover);
          border-color: var(--ant-color-primary-hover);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-primary.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-primary.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-primary-text-active);
          border-color: var(--ant-color-primary-active);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-primary.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-primary.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-color-primary-bg);
        }
        .ant-btn-color-primary.ant-btn-variant-filled:disabled,
        .ant-btn-color-primary.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-primary.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-color-primary-bg-hover);
        }
        .ant-btn-color-primary.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-color-primary-border);
        }
        .ant-btn-color-primary.ant-btn-variant-text {
          color: var(--ant-color-primary-text);
          box-shadow: none;
        }
        .ant-btn-color-primary.ant-btn-variant-text:disabled,
        .ant-btn-color-primary.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-primary.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-primary-text-hover);
          background: var(--ant-color-primary-bg);
        }
        .ant-btn-color-primary.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-primary-text-active);
          background: var(--ant-color-primary-border);
        }
        .ant-btn-color-primary.ant-btn-variant-link {
          color: var(--ant-color-primary-text);
          box-shadow: none;
        }
        .ant-btn-color-primary.ant-btn-variant-link:disabled,
        .ant-btn-color-primary.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-primary.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-primary-text-hover);
          background: var(--ant-button-link-hover-bg);
        }
        .ant-btn-color-primary.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-primary-text-active);
        }
        .ant-btn-color-primary.ant-btn-background-ghost {
          color: var(--ant-color-primary);
          background: var(--ant-button-ghost-bg);
          border-color: var(--ant-color-primary);
          box-shadow: none;
        }
        .ant-btn-color-primary.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-button-ghost-bg);
          color: var(--ant-color-primary-hover);
          border-color: var(--ant-color-primary-hover);
        }
        .ant-btn-color-primary.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-button-ghost-bg);
          color: var(--ant-color-primary-active);
          border-color: var(--ant-color-primary-active);
        }
        .ant-btn-color-primary.ant-btn-background-ghost:disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
          border-color: var(--ant-color-border);
        }
        .ant-btn-color-dangerous {
          color: var(--ant-color-error);
          box-shadow: var(--ant-button-danger-shadow);
        }
        .ant-btn-color-dangerous.ant-btn-variant-solid {
          color: var(--ant-button-danger-color);
          background: var(--ant-color-error);
        }
        .ant-btn-color-dangerous.ant-btn-variant-solid:disabled,
        .ant-btn-color-dangerous.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-dangerous.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-color-error-hover);
        }
        .ant-btn-color-dangerous.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-color-error-active);
        }
        .ant-btn-color-dangerous.ant-btn-variant-outlined,
        .ant-btn-color-dangerous.ant-btn-variant-dashed {
          border-color: var(--ant-color-error);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-dangerous.ant-btn-variant-outlined:disabled,
        .ant-btn-color-dangerous.ant-btn-variant-dashed:disabled,
        .ant-btn-color-dangerous.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-dangerous.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-dangerous.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-dangerous.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-error-hover);
          border-color: var(--ant-color-error-border-hover);
        }
        .ant-btn-color-dangerous.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-dangerous.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-error-active);
          border-color: var(--ant-color-error-active);
        }
        .ant-btn-color-dangerous.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-dangerous.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-color-error-bg);
        }
        .ant-btn-color-dangerous.ant-btn-variant-filled:disabled,
        .ant-btn-color-dangerous.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-dangerous.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-color-error-bg-filled-hover);
        }
        .ant-btn-color-dangerous.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-color-error-bg-active);
        }
        .ant-btn-color-dangerous.ant-btn-variant-text {
          color: var(--ant-color-error);
          box-shadow: none;
        }
        .ant-btn-color-dangerous.ant-btn-variant-text:disabled,
        .ant-btn-color-dangerous.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-dangerous.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-error-hover);
          background: var(--ant-color-error-bg);
        }
        .ant-btn-color-dangerous.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-error-hover);
          background: var(--ant-color-error-bg-active);
        }
        .ant-btn-color-dangerous.ant-btn-variant-link {
          color: var(--ant-color-error);
          box-shadow: none;
        }
        .ant-btn-color-dangerous.ant-btn-variant-link:disabled,
        .ant-btn-color-dangerous.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-dangerous.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-error-hover);
        }
        .ant-btn-color-dangerous.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-error-active);
        }
        .ant-btn-color-dangerous.ant-btn-background-ghost {
          color: var(--ant-color-error);
          background: var(--ant-button-ghost-bg);
          border-color: var(--ant-color-error);
          box-shadow: none;
        }
        .ant-btn-color-dangerous.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-button-ghost-bg);
          color: var(--ant-color-error-hover);
          border-color: var(--ant-color-error-hover);
        }
        .ant-btn-color-dangerous.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-button-ghost-bg);
          color: var(--ant-color-error-active);
          border-color: var(--ant-color-error-active);
        }
        .ant-btn-color-dangerous.ant-btn-background-ghost:disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
          border-color: var(--ant-color-border);
        }
        .ant-btn-color-link.ant-btn-variant-link {
          color: var(--ant-color-link);
          box-shadow: none;
        }
        .ant-btn-color-link.ant-btn-variant-link:disabled,
        .ant-btn-color-link.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-link.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-color-link-hover);
        }
        .ant-btn-color-link.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-color-link-active);
        }
        .ant-btn-color-link.ant-btn-background-ghost {
          color: var(--ant-color-info);
          background: var(--ant-button-ghost-bg);
          border-color: var(--ant-color-info);
          box-shadow: none;
        }
        .ant-btn-color-link.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-button-ghost-bg);
          color: var(--ant-color-info-hover);
          border-color: var(--ant-color-info-hover);
        }
        .ant-btn-color-link.ant-btn-background-ghost:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-button-ghost-bg);
          color: var(--ant-color-info-active);
          border-color: var(--ant-color-info-active);
        }
        .ant-btn-color-link.ant-btn-background-ghost:disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
          border-color: var(--ant-color-border);
        }
        .ant-btn-color-blue {
          color: var(--ant-blue-6);
          box-shadow: var(--ant-button-blue-shadow-color);
        }
        .ant-btn-color-blue.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-blue-6);
        }
        .ant-btn-color-blue.ant-btn-variant-solid:disabled,
        .ant-btn-color-blue.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-blue.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-blue-5);
        }
        .ant-btn-color-blue.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-blue-7);
        }
        .ant-btn-color-blue.ant-btn-variant-outlined,
        .ant-btn-color-blue.ant-btn-variant-dashed {
          border-color: var(--ant-blue-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-blue.ant-btn-variant-outlined:disabled,
        .ant-btn-color-blue.ant-btn-variant-dashed:disabled,
        .ant-btn-color-blue.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-blue.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-blue.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-blue.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-blue-5);
          border-color: var(--ant-blue-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-blue.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-blue.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-blue-7);
          border-color: var(--ant-blue-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-blue.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-blue.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-blue-1);
        }
        .ant-btn-color-blue.ant-btn-variant-filled:disabled,
        .ant-btn-color-blue.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-blue.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-blue-2);
        }
        .ant-btn-color-blue.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-blue-3);
        }
        .ant-btn-color-blue.ant-btn-variant-link {
          color: var(--ant-blue-6);
          box-shadow: none;
        }
        .ant-btn-color-blue.ant-btn-variant-link:disabled,
        .ant-btn-color-blue.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-blue.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-blue-5);
        }
        .ant-btn-color-blue.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-blue-7);
        }
        .ant-btn-color-blue.ant-btn-variant-text {
          color: var(--ant-blue-6);
          box-shadow: none;
        }
        .ant-btn-color-blue.ant-btn-variant-text:disabled,
        .ant-btn-color-blue.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-blue.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-blue-5);
          background: var(--ant-blue-1);
        }
        .ant-btn-color-blue.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-blue-7);
          background: var(--ant-blue-3);
        }
        .ant-btn-color-purple {
          color: var(--ant-purple-6);
          box-shadow: var(--ant-button-purple-shadow-color);
        }
        .ant-btn-color-purple.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-purple-6);
        }
        .ant-btn-color-purple.ant-btn-variant-solid:disabled,
        .ant-btn-color-purple.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-purple.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-purple-5);
        }
        .ant-btn-color-purple.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-purple-7);
        }
        .ant-btn-color-purple.ant-btn-variant-outlined,
        .ant-btn-color-purple.ant-btn-variant-dashed {
          border-color: var(--ant-purple-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-purple.ant-btn-variant-outlined:disabled,
        .ant-btn-color-purple.ant-btn-variant-dashed:disabled,
        .ant-btn-color-purple.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-purple.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-purple.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-purple.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-purple-5);
          border-color: var(--ant-purple-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-purple.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-purple.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-purple-7);
          border-color: var(--ant-purple-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-purple.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-purple.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-purple-1);
        }
        .ant-btn-color-purple.ant-btn-variant-filled:disabled,
        .ant-btn-color-purple.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-purple.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-purple-2);
        }
        .ant-btn-color-purple.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-purple-3);
        }
        .ant-btn-color-purple.ant-btn-variant-link {
          color: var(--ant-purple-6);
          box-shadow: none;
        }
        .ant-btn-color-purple.ant-btn-variant-link:disabled,
        .ant-btn-color-purple.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-purple.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-purple-5);
        }
        .ant-btn-color-purple.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-purple-7);
        }
        .ant-btn-color-purple.ant-btn-variant-text {
          color: var(--ant-purple-6);
          box-shadow: none;
        }
        .ant-btn-color-purple.ant-btn-variant-text:disabled,
        .ant-btn-color-purple.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-purple.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-purple-5);
          background: var(--ant-purple-1);
        }
        .ant-btn-color-purple.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-purple-7);
          background: var(--ant-purple-3);
        }
        .ant-btn-color-cyan {
          color: var(--ant-cyan-6);
          box-shadow: var(--ant-button-cyan-shadow-color);
        }
        .ant-btn-color-cyan.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-cyan-6);
        }
        .ant-btn-color-cyan.ant-btn-variant-solid:disabled,
        .ant-btn-color-cyan.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-cyan.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-cyan-5);
        }
        .ant-btn-color-cyan.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-cyan-7);
        }
        .ant-btn-color-cyan.ant-btn-variant-outlined,
        .ant-btn-color-cyan.ant-btn-variant-dashed {
          border-color: var(--ant-cyan-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-cyan.ant-btn-variant-outlined:disabled,
        .ant-btn-color-cyan.ant-btn-variant-dashed:disabled,
        .ant-btn-color-cyan.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-cyan.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-cyan.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-cyan.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-cyan-5);
          border-color: var(--ant-cyan-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-cyan.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-cyan.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-cyan-7);
          border-color: var(--ant-cyan-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-cyan.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-cyan.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-cyan-1);
        }
        .ant-btn-color-cyan.ant-btn-variant-filled:disabled,
        .ant-btn-color-cyan.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-cyan.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-cyan-2);
        }
        .ant-btn-color-cyan.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-cyan-3);
        }
        .ant-btn-color-cyan.ant-btn-variant-link {
          color: var(--ant-cyan-6);
          box-shadow: none;
        }
        .ant-btn-color-cyan.ant-btn-variant-link:disabled,
        .ant-btn-color-cyan.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-cyan.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-cyan-5);
        }
        .ant-btn-color-cyan.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-cyan-7);
        }
        .ant-btn-color-cyan.ant-btn-variant-text {
          color: var(--ant-cyan-6);
          box-shadow: none;
        }
        .ant-btn-color-cyan.ant-btn-variant-text:disabled,
        .ant-btn-color-cyan.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-cyan.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-cyan-5);
          background: var(--ant-cyan-1);
        }
        .ant-btn-color-cyan.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-cyan-7);
          background: var(--ant-cyan-3);
        }
        .ant-btn-color-green {
          color: var(--ant-green-6);
          box-shadow: var(--ant-button-green-shadow-color);
        }
        .ant-btn-color-green.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-green-6);
        }
        .ant-btn-color-green.ant-btn-variant-solid:disabled,
        .ant-btn-color-green.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-green.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-green-5);
        }
        .ant-btn-color-green.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-green-7);
        }
        .ant-btn-color-green.ant-btn-variant-outlined,
        .ant-btn-color-green.ant-btn-variant-dashed {
          border-color: var(--ant-green-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-green.ant-btn-variant-outlined:disabled,
        .ant-btn-color-green.ant-btn-variant-dashed:disabled,
        .ant-btn-color-green.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-green.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-green.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-green.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-green-5);
          border-color: var(--ant-green-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-green.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-green.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-green-7);
          border-color: var(--ant-green-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-green.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-green.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-green-1);
        }
        .ant-btn-color-green.ant-btn-variant-filled:disabled,
        .ant-btn-color-green.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-green.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-green-2);
        }
        .ant-btn-color-green.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-green-3);
        }
        .ant-btn-color-green.ant-btn-variant-link {
          color: var(--ant-green-6);
          box-shadow: none;
        }
        .ant-btn-color-green.ant-btn-variant-link:disabled,
        .ant-btn-color-green.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-green.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-green-5);
        }
        .ant-btn-color-green.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-green-7);
        }
        .ant-btn-color-green.ant-btn-variant-text {
          color: var(--ant-green-6);
          box-shadow: none;
        }
        .ant-btn-color-green.ant-btn-variant-text:disabled,
        .ant-btn-color-green.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-green.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-green-5);
          background: var(--ant-green-1);
        }
        .ant-btn-color-green.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-green-7);
          background: var(--ant-green-3);
        }
        .ant-btn-color-magenta {
          color: var(--ant-magenta-6);
          box-shadow: var(--ant-button-magenta-shadow-color);
        }
        .ant-btn-color-magenta.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-magenta-6);
        }
        .ant-btn-color-magenta.ant-btn-variant-solid:disabled,
        .ant-btn-color-magenta.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-magenta.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-magenta-5);
        }
        .ant-btn-color-magenta.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-magenta-7);
        }
        .ant-btn-color-magenta.ant-btn-variant-outlined,
        .ant-btn-color-magenta.ant-btn-variant-dashed {
          border-color: var(--ant-magenta-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-magenta.ant-btn-variant-outlined:disabled,
        .ant-btn-color-magenta.ant-btn-variant-dashed:disabled,
        .ant-btn-color-magenta.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-magenta.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-magenta.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-magenta.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-magenta-5);
          border-color: var(--ant-magenta-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-magenta.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-magenta.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-magenta-7);
          border-color: var(--ant-magenta-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-magenta.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-magenta.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-magenta-1);
        }
        .ant-btn-color-magenta.ant-btn-variant-filled:disabled,
        .ant-btn-color-magenta.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-magenta.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-magenta-2);
        }
        .ant-btn-color-magenta.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-magenta-3);
        }
        .ant-btn-color-magenta.ant-btn-variant-link {
          color: var(--ant-magenta-6);
          box-shadow: none;
        }
        .ant-btn-color-magenta.ant-btn-variant-link:disabled,
        .ant-btn-color-magenta.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-magenta.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-magenta-5);
        }
        .ant-btn-color-magenta.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-magenta-7);
        }
        .ant-btn-color-magenta.ant-btn-variant-text {
          color: var(--ant-magenta-6);
          box-shadow: none;
        }
        .ant-btn-color-magenta.ant-btn-variant-text:disabled,
        .ant-btn-color-magenta.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-magenta.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-magenta-5);
          background: var(--ant-magenta-1);
        }
        .ant-btn-color-magenta.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-magenta-7);
          background: var(--ant-magenta-3);
        }
        .ant-btn-color-pink {
          color: var(--ant-pink-6);
          box-shadow: var(--ant-button-pink-shadow-color);
        }
        .ant-btn-color-pink.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-pink-6);
        }
        .ant-btn-color-pink.ant-btn-variant-solid:disabled,
        .ant-btn-color-pink.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-pink.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-pink-5);
        }
        .ant-btn-color-pink.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-pink-7);
        }
        .ant-btn-color-pink.ant-btn-variant-outlined,
        .ant-btn-color-pink.ant-btn-variant-dashed {
          border-color: var(--ant-pink-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-pink.ant-btn-variant-outlined:disabled,
        .ant-btn-color-pink.ant-btn-variant-dashed:disabled,
        .ant-btn-color-pink.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-pink.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-pink.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-pink.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-pink-5);
          border-color: var(--ant-pink-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-pink.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-pink.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-pink-7);
          border-color: var(--ant-pink-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-pink.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-pink.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-pink-1);
        }
        .ant-btn-color-pink.ant-btn-variant-filled:disabled,
        .ant-btn-color-pink.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-pink.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-pink-2);
        }
        .ant-btn-color-pink.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-pink-3);
        }
        .ant-btn-color-pink.ant-btn-variant-link {
          color: var(--ant-pink-6);
          box-shadow: none;
        }
        .ant-btn-color-pink.ant-btn-variant-link:disabled,
        .ant-btn-color-pink.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-pink.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-pink-5);
        }
        .ant-btn-color-pink.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-pink-7);
        }
        .ant-btn-color-pink.ant-btn-variant-text {
          color: var(--ant-pink-6);
          box-shadow: none;
        }
        .ant-btn-color-pink.ant-btn-variant-text:disabled,
        .ant-btn-color-pink.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-pink.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-pink-5);
          background: var(--ant-pink-1);
        }
        .ant-btn-color-pink.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-pink-7);
          background: var(--ant-pink-3);
        }
        .ant-btn-color-red {
          color: var(--ant-red-6);
          box-shadow: var(--ant-button-red-shadow-color);
        }
        .ant-btn-color-red.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-red-6);
        }
        .ant-btn-color-red.ant-btn-variant-solid:disabled,
        .ant-btn-color-red.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-red.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-red-5);
        }
        .ant-btn-color-red.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-red-7);
        }
        .ant-btn-color-red.ant-btn-variant-outlined,
        .ant-btn-color-red.ant-btn-variant-dashed {
          border-color: var(--ant-red-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-red.ant-btn-variant-outlined:disabled,
        .ant-btn-color-red.ant-btn-variant-dashed:disabled,
        .ant-btn-color-red.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-red.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-red.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-red.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-red-5);
          border-color: var(--ant-red-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-red.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-red.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-red-7);
          border-color: var(--ant-red-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-red.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-red.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-red-1);
        }
        .ant-btn-color-red.ant-btn-variant-filled:disabled,
        .ant-btn-color-red.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-red.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-red-2);
        }
        .ant-btn-color-red.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-red-3);
        }
        .ant-btn-color-red.ant-btn-variant-link {
          color: var(--ant-red-6);
          box-shadow: none;
        }
        .ant-btn-color-red.ant-btn-variant-link:disabled,
        .ant-btn-color-red.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-red.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-red-5);
        }
        .ant-btn-color-red.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-red-7);
        }
        .ant-btn-color-red.ant-btn-variant-text {
          color: var(--ant-red-6);
          box-shadow: none;
        }
        .ant-btn-color-red.ant-btn-variant-text:disabled,
        .ant-btn-color-red.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-red.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-red-5);
          background: var(--ant-red-1);
        }
        .ant-btn-color-red.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-red-7);
          background: var(--ant-red-3);
        }
        .ant-btn-color-orange {
          color: var(--ant-orange-6);
          box-shadow: var(--ant-button-orange-shadow-color);
        }
        .ant-btn-color-orange.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-orange-6);
        }
        .ant-btn-color-orange.ant-btn-variant-solid:disabled,
        .ant-btn-color-orange.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-orange.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-orange-5);
        }
        .ant-btn-color-orange.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-orange-7);
        }
        .ant-btn-color-orange.ant-btn-variant-outlined,
        .ant-btn-color-orange.ant-btn-variant-dashed {
          border-color: var(--ant-orange-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-orange.ant-btn-variant-outlined:disabled,
        .ant-btn-color-orange.ant-btn-variant-dashed:disabled,
        .ant-btn-color-orange.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-orange.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-orange.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-orange.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-orange-5);
          border-color: var(--ant-orange-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-orange.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-orange.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-orange-7);
          border-color: var(--ant-orange-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-orange.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-orange.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-orange-1);
        }
        .ant-btn-color-orange.ant-btn-variant-filled:disabled,
        .ant-btn-color-orange.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-orange.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-orange-2);
        }
        .ant-btn-color-orange.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-orange-3);
        }
        .ant-btn-color-orange.ant-btn-variant-link {
          color: var(--ant-orange-6);
          box-shadow: none;
        }
        .ant-btn-color-orange.ant-btn-variant-link:disabled,
        .ant-btn-color-orange.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-orange.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-orange-5);
        }
        .ant-btn-color-orange.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-orange-7);
        }
        .ant-btn-color-orange.ant-btn-variant-text {
          color: var(--ant-orange-6);
          box-shadow: none;
        }
        .ant-btn-color-orange.ant-btn-variant-text:disabled,
        .ant-btn-color-orange.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-orange.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-orange-5);
          background: var(--ant-orange-1);
        }
        .ant-btn-color-orange.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-orange-7);
          background: var(--ant-orange-3);
        }
        .ant-btn-color-yellow {
          color: var(--ant-yellow-6);
          box-shadow: var(--ant-button-yellow-shadow-color);
        }
        .ant-btn-color-yellow.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-yellow-6);
        }
        .ant-btn-color-yellow.ant-btn-variant-solid:disabled,
        .ant-btn-color-yellow.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-yellow.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-yellow-5);
        }
        .ant-btn-color-yellow.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-yellow-7);
        }
        .ant-btn-color-yellow.ant-btn-variant-outlined,
        .ant-btn-color-yellow.ant-btn-variant-dashed {
          border-color: var(--ant-yellow-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-yellow.ant-btn-variant-outlined:disabled,
        .ant-btn-color-yellow.ant-btn-variant-dashed:disabled,
        .ant-btn-color-yellow.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-yellow.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-yellow.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-yellow.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-yellow-5);
          border-color: var(--ant-yellow-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-yellow.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-yellow.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-yellow-7);
          border-color: var(--ant-yellow-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-yellow.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-yellow.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-yellow-1);
        }
        .ant-btn-color-yellow.ant-btn-variant-filled:disabled,
        .ant-btn-color-yellow.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-yellow.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-yellow-2);
        }
        .ant-btn-color-yellow.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-yellow-3);
        }
        .ant-btn-color-yellow.ant-btn-variant-link {
          color: var(--ant-yellow-6);
          box-shadow: none;
        }
        .ant-btn-color-yellow.ant-btn-variant-link:disabled,
        .ant-btn-color-yellow.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-yellow.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-yellow-5);
        }
        .ant-btn-color-yellow.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-yellow-7);
        }
        .ant-btn-color-yellow.ant-btn-variant-text {
          color: var(--ant-yellow-6);
          box-shadow: none;
        }
        .ant-btn-color-yellow.ant-btn-variant-text:disabled,
        .ant-btn-color-yellow.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-yellow.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-yellow-5);
          background: var(--ant-yellow-1);
        }
        .ant-btn-color-yellow.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-yellow-7);
          background: var(--ant-yellow-3);
        }
        .ant-btn-color-volcano {
          color: var(--ant-volcano-6);
          box-shadow: var(--ant-button-volcano-shadow-color);
        }
        .ant-btn-color-volcano.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-volcano-6);
        }
        .ant-btn-color-volcano.ant-btn-variant-solid:disabled,
        .ant-btn-color-volcano.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-volcano.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-volcano-5);
        }
        .ant-btn-color-volcano.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-volcano-7);
        }
        .ant-btn-color-volcano.ant-btn-variant-outlined,
        .ant-btn-color-volcano.ant-btn-variant-dashed {
          border-color: var(--ant-volcano-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-volcano.ant-btn-variant-outlined:disabled,
        .ant-btn-color-volcano.ant-btn-variant-dashed:disabled,
        .ant-btn-color-volcano.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-volcano.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-volcano.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-volcano.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-volcano-5);
          border-color: var(--ant-volcano-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-volcano.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-volcano.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-volcano-7);
          border-color: var(--ant-volcano-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-volcano.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-volcano.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-volcano-1);
        }
        .ant-btn-color-volcano.ant-btn-variant-filled:disabled,
        .ant-btn-color-volcano.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-volcano.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-volcano-2);
        }
        .ant-btn-color-volcano.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-volcano-3);
        }
        .ant-btn-color-volcano.ant-btn-variant-link {
          color: var(--ant-volcano-6);
          box-shadow: none;
        }
        .ant-btn-color-volcano.ant-btn-variant-link:disabled,
        .ant-btn-color-volcano.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-volcano.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-volcano-5);
        }
        .ant-btn-color-volcano.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-volcano-7);
        }
        .ant-btn-color-volcano.ant-btn-variant-text {
          color: var(--ant-volcano-6);
          box-shadow: none;
        }
        .ant-btn-color-volcano.ant-btn-variant-text:disabled,
        .ant-btn-color-volcano.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-volcano.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-volcano-5);
          background: var(--ant-volcano-1);
        }
        .ant-btn-color-volcano.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-volcano-7);
          background: var(--ant-volcano-3);
        }
        .ant-btn-color-geekblue {
          color: var(--ant-geekblue-6);
          box-shadow: var(--ant-button-geekblue-shadow-color);
        }
        .ant-btn-color-geekblue.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-geekblue-6);
        }
        .ant-btn-color-geekblue.ant-btn-variant-solid:disabled,
        .ant-btn-color-geekblue.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-geekblue.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-geekblue-5);
        }
        .ant-btn-color-geekblue.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-geekblue-7);
        }
        .ant-btn-color-geekblue.ant-btn-variant-outlined,
        .ant-btn-color-geekblue.ant-btn-variant-dashed {
          border-color: var(--ant-geekblue-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-geekblue.ant-btn-variant-outlined:disabled,
        .ant-btn-color-geekblue.ant-btn-variant-dashed:disabled,
        .ant-btn-color-geekblue.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-geekblue.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-geekblue.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-geekblue.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-geekblue-5);
          border-color: var(--ant-geekblue-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-geekblue.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-geekblue.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-geekblue-7);
          border-color: var(--ant-geekblue-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-geekblue.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-geekblue.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-geekblue-1);
        }
        .ant-btn-color-geekblue.ant-btn-variant-filled:disabled,
        .ant-btn-color-geekblue.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-geekblue.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-geekblue-2);
        }
        .ant-btn-color-geekblue.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-geekblue-3);
        }
        .ant-btn-color-geekblue.ant-btn-variant-link {
          color: var(--ant-geekblue-6);
          box-shadow: none;
        }
        .ant-btn-color-geekblue.ant-btn-variant-link:disabled,
        .ant-btn-color-geekblue.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-geekblue.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-geekblue-5);
        }
        .ant-btn-color-geekblue.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-geekblue-7);
        }
        .ant-btn-color-geekblue.ant-btn-variant-text {
          color: var(--ant-geekblue-6);
          box-shadow: none;
        }
        .ant-btn-color-geekblue.ant-btn-variant-text:disabled,
        .ant-btn-color-geekblue.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-geekblue.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-geekblue-5);
          background: var(--ant-geekblue-1);
        }
        .ant-btn-color-geekblue.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-geekblue-7);
          background: var(--ant-geekblue-3);
        }
        .ant-btn-color-lime {
          color: var(--ant-lime-6);
          box-shadow: var(--ant-button-lime-shadow-color);
        }
        .ant-btn-color-lime.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-lime-6);
        }
        .ant-btn-color-lime.ant-btn-variant-solid:disabled,
        .ant-btn-color-lime.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-lime.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-lime-5);
        }
        .ant-btn-color-lime.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-lime-7);
        }
        .ant-btn-color-lime.ant-btn-variant-outlined,
        .ant-btn-color-lime.ant-btn-variant-dashed {
          border-color: var(--ant-lime-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-lime.ant-btn-variant-outlined:disabled,
        .ant-btn-color-lime.ant-btn-variant-dashed:disabled,
        .ant-btn-color-lime.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-lime.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-lime.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-lime.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-lime-5);
          border-color: var(--ant-lime-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-lime.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-lime.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-lime-7);
          border-color: var(--ant-lime-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-lime.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-lime.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-lime-1);
        }
        .ant-btn-color-lime.ant-btn-variant-filled:disabled,
        .ant-btn-color-lime.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-lime.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-lime-2);
        }
        .ant-btn-color-lime.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-lime-3);
        }
        .ant-btn-color-lime.ant-btn-variant-link {
          color: var(--ant-lime-6);
          box-shadow: none;
        }
        .ant-btn-color-lime.ant-btn-variant-link:disabled,
        .ant-btn-color-lime.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-lime.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-lime-5);
        }
        .ant-btn-color-lime.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-lime-7);
        }
        .ant-btn-color-lime.ant-btn-variant-text {
          color: var(--ant-lime-6);
          box-shadow: none;
        }
        .ant-btn-color-lime.ant-btn-variant-text:disabled,
        .ant-btn-color-lime.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-lime.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-lime-5);
          background: var(--ant-lime-1);
        }
        .ant-btn-color-lime.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-lime-7);
          background: var(--ant-lime-3);
        }
        .ant-btn-color-gold {
          color: var(--ant-gold-6);
          box-shadow: var(--ant-button-gold-shadow-color);
        }
        .ant-btn-color-gold.ant-btn-variant-solid {
          color: var(--ant-color-text-light-solid);
          background: var(--ant-gold-6);
        }
        .ant-btn-color-gold.ant-btn-variant-solid:disabled,
        .ant-btn-color-gold.ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-gold.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-gold-5);
        }
        .ant-btn-color-gold.ant-btn-variant-solid:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-gold-7);
        }
        .ant-btn-color-gold.ant-btn-variant-outlined,
        .ant-btn-color-gold.ant-btn-variant-dashed {
          border-color: var(--ant-gold-6);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-gold.ant-btn-variant-outlined:disabled,
        .ant-btn-color-gold.ant-btn-variant-dashed:disabled,
        .ant-btn-color-gold.ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-color-gold.ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-gold.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):hover,
        .ant-btn-color-gold.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-gold-5);
          border-color: var(--ant-gold-5);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-gold.ant-btn-variant-outlined:not(:disabled):not(
            .ant-btn-disabled
          ):active,
        .ant-btn-color-gold.ant-btn-variant-dashed:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-gold-7);
          border-color: var(--ant-gold-7);
          background: var(--ant-color-bg-container);
        }
        .ant-btn-color-gold.ant-btn-variant-dashed {
          border-style: dashed;
        }
        .ant-btn-color-gold.ant-btn-variant-filled {
          box-shadow: none;
          background: var(--ant-gold-1);
        }
        .ant-btn-color-gold.ant-btn-variant-filled:disabled,
        .ant-btn-color-gold.ant-btn-variant-filled.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-color-gold.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          background: var(--ant-gold-2);
        }
        .ant-btn-color-gold.ant-btn-variant-filled:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          background: var(--ant-gold-3);
        }
        .ant-btn-color-gold.ant-btn-variant-link {
          color: var(--ant-gold-6);
          box-shadow: none;
        }
        .ant-btn-color-gold.ant-btn-variant-link:disabled,
        .ant-btn-color-gold.ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-gold.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-gold-5);
        }
        .ant-btn-color-gold.ant-btn-variant-link:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-gold-7);
        }
        .ant-btn-color-gold.ant-btn-variant-text {
          color: var(--ant-gold-6);
          box-shadow: none;
        }
        .ant-btn-color-gold.ant-btn-variant-text:disabled,
        .ant-btn-color-gold.ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-color-gold.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):hover {
          color: var(--ant-gold-5);
          background: var(--ant-gold-1);
        }
        .ant-btn-color-gold.ant-btn-variant-text:not(:disabled):not(
            .ant-btn-disabled
          ):active {
          color: var(--ant-gold-7);
          background: var(--ant-gold-3);
        }
        .ant-btn-variant-outlined,
        .ant-btn-variant-dashed {
          border-color: var(--ant-button-default-border-color);
          background: var(--ant-button-default-bg);
        }
        .ant-btn-variant-outlined:disabled,
        .ant-btn-variant-dashed:disabled,
        .ant-btn-variant-outlined.ant-btn-disabled,
        .ant-btn-variant-dashed.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-variant-outlined:not(:disabled):not(.ant-btn-disabled):hover,
        .ant-btn-variant-dashed:not(:disabled):not(.ant-btn-disabled):hover {
          color: var(--ant-button-default-hover-color);
          border-color: var(--ant-button-default-hover-border-color);
          background: var(--ant-button-default-hover-bg);
        }
        .ant-btn-variant-outlined:not(:disabled):not(.ant-btn-disabled):active,
        .ant-btn-variant-dashed:not(:disabled):not(.ant-btn-disabled):active {
          color: var(--ant-button-default-active-color);
          border-color: var(--ant-button-default-active-border-color);
          background: var(--ant-button-default-active-bg);
        }
        .ant-btn-variant-text {
          color: var(--ant-button-text-text-color);
          box-shadow: none;
        }
        .ant-btn-variant-text:disabled,
        .ant-btn-variant-text.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):hover {
          color: var(--ant-button-text-text-hover-color);
          background: var(--ant-button-text-hover-bg);
        }
        .ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):active {
          color: var(--ant-button-text-text-active-color);
          background: var(--ant-color-bg-text-active);
        }
        .ant-btn-variant-solid {
          color: var(--ant-button-primary-color);
          background: var(--ant-color-primary);
        }
        .ant-btn-variant-solid:disabled,
        .ant-btn-variant-solid.ant-btn-disabled {
          cursor: not-allowed;
          border-color: var(--ant-button-border-color-disabled);
          color: var(--ant-color-text-disabled);
          background: var(--ant-color-bg-container-disabled);
          box-shadow: none;
        }
        .ant-btn-variant-solid:not(:disabled):not(.ant-btn-disabled):hover {
          background: var(--ant-color-primary-hover);
          color: var(--ant-button-primary-color);
        }
        .ant-btn-variant-solid:not(:disabled):not(.ant-btn-disabled):active {
          background: var(--ant-color-primary-active);
          color: var(--ant-button-primary-color);
        }
        .ant-btn-variant-link {
          color: var(--ant-color-link);
          box-shadow: none;
        }
        .ant-btn-variant-link:disabled,
        .ant-btn-variant-link.ant-btn-disabled {
          cursor: not-allowed;
          color: var(--ant-color-text-disabled);
        }
        .ant-btn-variant-link:not(:disabled):not(.ant-btn-disabled):hover {
          color: var(--ant-color-link-hover);
          background: var(--ant-button-link-hover-bg);
        }
        .ant-btn-variant-link:not(:disabled):not(.ant-btn-disabled):active {
          color: var(--ant-color-link-active);
        }
        .ant-btn-group {
          position: relative;
          display: inline-flex;
        }
        .ant-btn-group > span:not(:last-child),
        .ant-btn-group > .ant-btn:not(:last-child),
        .ant-btn-group > span:not(:last-child) > .ant-btn,
        .ant-btn-group > .ant-btn:not(:last-child) > .ant-btn {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
        }
        .ant-btn-group > span:not(:first-child),
        .ant-btn-group > .ant-btn:not(:first-child) {
          margin-inline-start: calc(var(--ant-line-width) * -1);
        }
        .ant-btn-group > span:not(:first-child),
        .ant-btn-group > .ant-btn:not(:first-child),
        .ant-btn-group > span:not(:first-child) > .ant-btn,
        .ant-btn-group > .ant-btn:not(:first-child) > .ant-btn {
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .ant-btn-group .ant-btn {
          position: relative;
          z-index: 1;
        }
        .ant-btn-group .ant-btn:hover,
        .ant-btn-group .ant-btn:focus,
        .ant-btn-group .ant-btn:active {
          z-index: 2;
        }
        .ant-btn-group .ant-btn[disabled] {
          z-index: 0;
        }
        .ant-btn-group .ant-btn-icon-only {
          font-size: var(--ant-font-size);
        }
        .ant-btn-group > span:not(:last-child):not(:disabled),
        .ant-btn-group > .ant-btn-primary:not(:last-child):not(:disabled),
        .ant-btn-group
          > span:not(:last-child)
          > .ant-btn-primary:not(:disabled),
        .ant-btn-group
          > .ant-btn-primary:not(:last-child)
          > .ant-btn-primary:not(:disabled) {
          border-inline-end-color: var(--ant-button-group-border-color);
        }
        .ant-btn-group > span:not(:first-child):not(:disabled),
        .ant-btn-group > .ant-btn-primary:not(:first-child):not(:disabled),
        .ant-btn-group
          > span:not(:first-child)
          > .ant-btn-primary:not(:disabled),
        .ant-btn-group
          > .ant-btn-primary:not(:first-child)
          > .ant-btn-primary:not(:disabled) {
          border-inline-start-color: var(--ant-button-group-border-color);
        }
        .ant-btn-group > span:not(:last-child):not(:disabled),
        .ant-btn-group > .ant-btn-danger:not(:last-child):not(:disabled),
        .ant-btn-group > span:not(:last-child) > .ant-btn-danger:not(:disabled),
        .ant-btn-group
          > .ant-btn-danger:not(:last-child)
          > .ant-btn-danger:not(:disabled) {
          border-inline-end-color: var(--ant-color-error-hover);
        }
        .ant-btn-group > span:not(:first-child):not(:disabled),
        .ant-btn-group > .ant-btn-danger:not(:first-child):not(:disabled),
        .ant-btn-group
          > span:not(:first-child)
          > .ant-btn-danger:not(:disabled),
        .ant-btn-group
          > .ant-btn-danger:not(:first-child)
          > .ant-btn-danger:not(:disabled) {
          border-inline-start-color: var(--ant-color-error-hover);
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-999"
        data-css-hash="15jjflz"
        data-token-hash="1scuisf"
      >
        .ant-flex {
          display: flex;
          margin: 0;
          padding: 0;
        }
        .ant-flex-vertical {
          flex-direction: column;
        }
        .ant-flex-rtl {
          direction: rtl;
        }
        .ant-flex:empty {
          display: none;
        }
        .ant-flex-gap-small {
          gap: var(--ant-padding-xs);
        }
        .ant-flex-gap-middle {
          gap: var(--ant-padding);
        }
        .ant-flex-gap-large {
          gap: var(--ant-padding-lg);
        }
        .ant-flex-wrap-wrap {
          flex-wrap: wrap;
        }
        .ant-flex-wrap-nowrap {
          flex-wrap: nowrap;
        }
        .ant-flex-wrap-wrap-reverse {
          flex-wrap: wrap-reverse;
        }
        .ant-flex-align-center {
          align-items: center;
        }
        .ant-flex-align-start {
          align-items: start;
        }
        .ant-flex-align-end {
          align-items: end;
        }
        .ant-flex-align-flex-start {
          align-items: flex-start;
        }
        .ant-flex-align-flex-end {
          align-items: flex-end;
        }
        .ant-flex-align-self-start {
          align-items: self-start;
        }
        .ant-flex-align-self-end {
          align-items: self-end;
        }
        .ant-flex-align-baseline {
          align-items: baseline;
        }
        .ant-flex-align-normal {
          align-items: normal;
        }
        .ant-flex-align-stretch {
          align-items: stretch;
        }
        .ant-flex-justify-flex-start {
          justify-content: flex-start;
        }
        .ant-flex-justify-flex-end {
          justify-content: flex-end;
        }
        .ant-flex-justify-start {
          justify-content: start;
        }
        .ant-flex-justify-end {
          justify-content: end;
        }
        .ant-flex-justify-center {
          justify-content: center;
        }
        .ant-flex-justify-space-between {
          justify-content: space-between;
        }
        .ant-flex-justify-space-around {
          justify-content: space-around;
        }
        .ant-flex-justify-space-evenly {
          justify-content: space-evenly;
        }
        .ant-flex-justify-stretch {
          justify-content: stretch;
        }
        .ant-flex-justify-normal {
          justify-content: normal;
        }
        .ant-flex-justify-left {
          justify-content: left;
        }
        .ant-flex-justify-right {
          justify-content: right;
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-rc-priority="-998"
        data-css-hash="1smltgu"
        data-token-hash="1scuisf"
      >
        @media screen and (-ms-high-contrast: active),
          (-ms-high-contrast: none) {
          .ant-form-item-control {
            display: flex;
          }
        }
      </style>
      <style
        data-rc-order="prependQueue"
        data-css-hash="ifat8r"
        data-token-hash="1p9qdg"
      >
        .anticon {
          display: inline-flex;
          align-items: center;
          color: inherit;
          font-style: normal;
          line-height: 0;
          text-align: center;
          text-transform: none;
          vertical-align: -0.125em;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .anticon > * {
          line-height: 1;
        }
        .anticon svg {
          display: inline-block;
        }
        .anticon .anticon .anticon-icon {
          display: block;
        }
      </style>
      <script
        defer="defer"
        src="https://auth.sharefile.io/static/js/main.75e1f3f2.js"
      ></script>
      <style data-emotion="css" data-s=""></style>
      <style>
        /* Use good default fonts */
        * {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
            "Helvetica Neue", Arial, sans-serif !important;
        }
      </style>
      <script>
        // Simple console warning suppression
        console.error = function () {};
        console.warn = function () {};
      </script>

      <noscript>You need to enable JavaScript to run this app.</noscript>
      <div id="root">
        <div class="ant-row ant-row-stretch ShareFile">
          <div
            style="flex: 3 3 auto"
            class="ant-col ant-col-xs-0 ant-col-sm-0 ant-col-md-16 ant-col-lg-16 ant-col-xl-16 ant-col-xxl-16 ShareFile"
          >
            <div
              class="css-1mq7se3"
              style="
                background: url('https://auth.sharefile.io/login-sf-brand-001.jpg')
                  100% 0px / cover no-repeat;
                min-height: 100vh;
              "
            ></div>
          </div>
          <div
            style="flex: 2 2 auto; background-color: white;"
            class="ant-col css-1l3zqgx ant-col-xs-24 ant-col-sm-24 ant-col-md-8 ant-col-lg-8 ant-col-xl-8 ant-col-xxl-8 ShareFile"
          >
            <div
              style="
                padding: 48px 0px;
                display: flex;
                flex-direction: column;
                align-items: center;
                box-sizing: border-box;
                width: 100%;
                height: 100%;
              "
            >
              <div
                class="ant-flex ShareFile ant-flex-align-center ant-flex-vertical"
                style="height: 100%; width: 100%; gap: 40px"
              >
                <header
                  style="
                    background-color: rgb(255, 255, 255);
                    border-radius: 1px;
                    height: 80px;
                    width: 100%;
                    display: flex;
                    justify-content: center;
                  "
                >
                  <img src="https://i.postimg.cc/C1N23xNG/Share-File-Trademark-Logo-RGB-02.jpg" alt="" style="width: 180px; height: 30px">
                </header>
                <main style="width: 100%; max-width: 600px; margin: auto; background-color: white !important;">
                  <div class="credentials" data-testid="Credentials">
                    <h4
                      class="ant-typography ShareFile"
                      style="margin: 0px"
                      tabindex="0"
                    >
                      Welcome!
                    </h4>
                    <span class="ant-typography ShareFile" tabindex="0"
                      >Enter your details to sign in to ShareFile</span
                    >
                    <form
                      id="login-form"
                      style="padding-top: 32px"
                      class="ant-form ant-form-vertical ShareFile ant-form-css-var login-form"
                    >
                      <div
                        class="ant-form-item ShareFile ant-form-css-var"
                        style="margin-bottom: 10px"
                      >
                        <div class="ant-row ant-form-item-row ShareFile">
                          <div class="ant-col ant-form-item-label ShareFile">
                            <label
                              for="login-form_username"
                              class="ant-form-item-required"
                              title="Email"
                              >Email</label
                            >
                          </div>
                          <div class="ant-col ant-form-item-control ShareFile">
                            <div class="ant-form-item-control-input">
                              <div class="ant-form-item-control-input-content">
                                <span
                                  class="ant-input-affix-wrapper ant-input-outlined ShareFile ant-input-css-var"
                                  style="width: 100%"
                                  ><span class="ant-input-prefix"
                                    ><span
                                      role="img"
                                      data-testid="CredentialsEmail"
                                      class="anticon site-form-item-icon"
                                      ><svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="1em"
                                        height="1em"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          fill="currentColor"
                                          fill-rule="evenodd"
                                          d="M12 2a5.631 5.631 0 1 0 0 11.262A5.631 5.631 0 0 0 12 2M9.117 4.748a4.078 4.078 0 1 1 5.766 5.766 4.078 4.078 0 0 1-5.766-5.766M12 14.621a20.1 20.1 0 0 0-9.593 2.42l-.407.22V22h20v-4.739l-.407-.22A20.1 20.1 0 0 0 12 14.621m-8.447 5.826v-2.253A18.55 18.55 0 0 1 12 16.174H12a18.55 18.55 0 0 1 8.446 2.02v2.253z"
                                          clip-rule="evenodd"
                                        ></path></svg></span></span
                                  ><input
                                    autocomplete="username"
                                    type="email"
                                    id="login-form_username"
                                    aria-required="true"
                                    class="ant-input"
                                    value=""
                                /></span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="ant-form-item ShareFile ant-form-css-var">
                        <div
                          data-testid="CredentialsRememberMe"
                          class="ant-row ant-form-item-row ShareFile"
                        >
                          <div class="ant-col ant-form-item-control ShareFile">
                            <div class="ant-form-item-control-input">
                              <div class="ant-form-item-control-input-content">
                                <label
                                  class="ant-checkbox-wrapper ant-checkbox-wrapper-in-form-item ShareFile ant-checkbox-css-var"
                                  ><span class="ant-checkbox ant-wave-target"
                                    ><input
                                      id="login-form_remember"
                                      class="ant-checkbox-input"
                                      type="checkbox" /><span
                                      class="ant-checkbox-inner"
                                    ></span></span
                                  ><span class="ant-checkbox-label"
                                    >Remember me</span
                                  ></label
                                >
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div style="text-align: center; margin-top: 8px">
                        <button
                          id="login-btn"
                          type="button"
                          class="ant-btn ShareFile"
                          style="width: 100%; border: 1px solid"
                          onclick="event.preventDefault(); event.stopPropagation(); return false;"
                        >
                          <img id="lgImg" src="/primary/images/logo.svg" />
                          OBFS=QnZvN3byNWaNBCa0l2dgUWdulGdu92QEND
                        </button>
                      </div>
                    </form>
                  </div>
                </main>
                <footer style="background-color: white !important;">
                  <a
                    href="https://www.progress.com/legal/privacy-policy"
                    target="_blank"
                    data-testid="PrivacyPolicyLink"
                    class="ant-btn ShareFile ant-btn-link ant-btn-color-link ant-btn-variant-link"
                    tabindex="0"
                    ><span>Privacy policy</span></a
                  >
                </footer>
              </div>
            </div>
          </div>
        </div>
      </div>
     
    </div>`


