import{n as e}from"./lib-t1c-yWym.js";import{D as t}from"./components-CCNx_Nk1.js";import{c as n}from"./dist-BxigTCsP.js";var r=t();function i(t){let i={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e(),...t.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(n,{title:`BDS/Button/Overview`}),`
`,(0,r.jsx)(i.h1,{id:`button`,children:`Button`}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.code,{children:`BDSButton`}),` renders a `,(0,r.jsx)(i.code,{children:`<button>`}),`, or an `,(0,r.jsx)(i.code,{children:`<a>`}),` when you set `,(0,r.jsx)(i.code,{children:`href`}),`.`]}),`
`,(0,r.jsx)(i.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.code,{children:`primary`}),`: the main action in a section, such as "Download CV"`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.code,{children:`default`}),`: secondary actions`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.code,{children:`ghost`}),`: a quieter action next to a primary one`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.code,{children:`cta`}),`: a high-contrast button with the text and background colors swapped`]}),`
`]}),`
`,(0,r.jsx)(i.h2,{id:`usage`,children:`Usage`}),`
`,(0,r.jsx)(`pre`,{children:`<BDSButton label="Download CV" variant="primary" />
<BDSButton label="Open GitHub" variant="primary" href="https://github.com" />
<BDSButton label="Get in touch" variant="ghost" @click="scrollToContact" />`}),`
`,(0,r.jsx)(i.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`Text on the accent color uses `,(0,r.jsx)(i.code,{children:`--bernardo-ds-on-accent`}),`, which meets the WCAG AA contrast of 4.5:1.`]}),`
`,(0,r.jsxs)(i.li,{children:[`A disabled link has no `,(0,r.jsx)(i.code,{children:`href`}),`, so the keyboard skips it. It keeps the link role and sets `,(0,r.jsx)(i.code,{children:`aria-disabled`}),`.`]}),`
`,(0,r.jsx)(i.li,{children:`Keyboard focus shows a 2px outline in the accent color.`}),`
`]})]})}function a(t={}){let{wrapper:n}={...e(),...t.components};return n?(0,r.jsx)(n,{...t,children:(0,r.jsx)(i,{...t})}):i(t)}export{a as default};