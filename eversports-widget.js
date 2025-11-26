{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 HelveticaNeue-Bold;\f1\fnil\fcharset0 HelveticaNeue;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab560
\pard\pardeftab560\slleading20\partightenfactor0

\f0\b\fs26 \cf0 class
\f1\b0  EversportsWidget 
\f0\b extends
\f1\b0  HTMLElement \{\
  connectedCallback() \{\
    // 1) On ins\'e8re le conteneur du widget\
    
\f0\b this
\f1\b0 .innerHTML = `\
      <div data-eversports-widget-id="69e4c073-2f6f-4c8b-ba0a-3f8c59835131"></div>\
    `;\
\
    // 2) On charge le loader Eversports UNE fois\
    
\f0\b if
\f1\b0  (!document.querySelector('script[data-eversports-loader]')) \{\
      
\f0\b const
\f1\b0  s = document.createElement("script");\
      s.src = "https://widget-static.eversports.io/loader.js";\
      s.
\f0\b async
\f1\b0  = 
\f0\b true
\f1\b0 ;\
      s.defer = 
\f0\b true
\f1\b0 ;\
      s.setAttribute("data-eversports-loader", "true");\
      document.body.appendChild(s);\
    \}\
  \}\
\}\
\
customElements.define("eversports-widget", EversportsWidget);}