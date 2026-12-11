import{Am as e,Hi as t,Ky as n,Tm as r,dg as i,eb as a,fm as o,hg as s,xg as c,yg as l}from"./SanityStudio-7uAJ4G_G.js";import{t as u}from"./UpsellDescriptionSerializer-CPkmOuba-D-hcN9By.js";import{Pt as d}from"./index-DQ0OeZzl.js";var f=s(),p=d(),m=i(o).withConfig({displayName:`StyledButton`,componentId:`sc-rev4e1-0`})(({theme:e})=>{let{space:t}=c(e);return`
      position: absolute;
      top: ${t[3]}px;
      right: ${t[3]}px;
      z-index: 20;
      background: transparent;
      border-radius: 9999px;
      box-shadow: none;
      color: ${l.hex};
      --card-fg-color: ${l.hex};
      :hover {
        --card-fg-color: ${l.hex};
      }
    `}),h=i.img.withConfig({displayName:`Image`,componentId:`sc-rev4e1-1`})`object-fit:cover;width:100%;height:100%;height:200px;`;function g(i){let o=(0,f.c)(29),{data:s,open:c,onClose:l,onPrimaryClick:d,onSecondaryClick:g,interpolation:_}=i;if(!s||!(c===void 0||c))return null;let v;o[0]!==s.secondaryButton||o[1]!==g?(v=s.secondaryButton?.text?{text:s.secondaryButton.text,mode:`bleed`,tone:`default`,iconRight:n,...s.secondaryButton.url&&{target:`_blank`,rel:`noopener noreferrer`,as:`a`,href:s.secondaryButton.url},onClick:g}:void 0,o[0]=s.secondaryButton,o[1]=g,o[2]=v):v=o[2];let y=s.ctaButton?.text,b;o[3]===s.ctaButton.url?b=o[4]:(b=s.ctaButton.url&&{target:`_blank`,rel:`noopener noreferrer`,as:`a`,href:s.ctaButton.url},o[3]=s.ctaButton.url,o[4]=b);let x;o[5]!==d||o[6]!==y||o[7]!==b?(x={text:y,mode:`default`,tone:`default`,...b,onClick:d},o[5]=d,o[6]=y,o[7]=b,o[8]=x):x=o[8];let S;o[9]!==v||o[10]!==x?(S={cancelButton:v,confirmButton:x},o[9]=v,o[10]=x,o[11]=S):S=o[11];let C;o[12]===l?C=o[13]:(C=(0,p.jsx)(m,{icon:a,mode:`bleed`,tone:`default`,onClick:l,tabIndex:-1,tooltipProps:null}),o[12]=l,o[13]=C);let w;o[14]===s.image?w=o[15]:(w=s.image&&(0,p.jsx)(h,{src:s.image.asset.url,alt:s.image.asset.altText??``}),o[14]=s.image,o[15]=w);let T=s.image?2:0,E=s.image?0:4,D;o[16]!==s.descriptionText||o[17]!==_?(D=(0,p.jsx)(e,{gap:4,paddingBottom:2,flexDirection:`column`,children:(0,p.jsx)(u,{blocks:s.descriptionText,interpolation:_})}),o[16]=s.descriptionText,o[17]=_,o[18]=D):D=o[18];let O;o[19]!==D||o[20]!==T||o[21]!==E?(O=(0,p.jsx)(r,{padding:3,marginTop:T,paddingTop:E,children:D}),o[19]=D,o[20]=T,o[21]=E,o[22]=O):O=o[22];let k;return o[23]!==l||o[24]!==O||o[25]!==S||o[26]!==C||o[27]!==w?(k=(0,p.jsxs)(t,{id:`upsell-dialog`,onClose:l,onClickOutside:l,__unstable_hideCloseButton:!0,bodyHeight:`100%`,padding:!1,zOffset:800,footer:S,children:[C,w,O]}),o[23]=l,o[24]=O,o[25]=S,o[26]=C,o[27]=w,o[28]=k):k=o[28],k}export{g as default};