import{_ as e,a as t,c as n,d as r,g as i,l as a,n as o,p as s,r as c,u as l}from"./vue.esm-bundler-CBkgfGot.js";import{t as u}from"./_plugin-vue_export-helper-D9nTFCD1.js";var d=t({__name:`BDSButton`,props:n({label:{},variant:{},size:{},href:{},type:{},disabled:{type:Boolean}},{variant:`default`,size:`md`,type:`button`,disabled:!1}),emits:[`click`],setup(t,{emit:n}){let u=n;return(n,d)=>(a(),c(r(t.href?`a`:`button`),{href:t.disabled?void 0:t.href,role:t.href&&t.disabled?`link`:void 0,"aria-disabled":t.href&&t.disabled?!0:void 0,type:t.href?void 0:t.type,disabled:t.href?void 0:t.disabled,class:i([`btn`,`btn--${t.variant}`,`btn--${t.size}`,{"btn--disabled":t.disabled}]),onClick:d[0]||=e=>t.disabled||u(`click`,e)},{default:s(()=>[l(n.$slots,`icon-left`,{},void 0,!0),o(`span`,null,e(t.label),1),l(n.$slots,`icon-right`,{},void 0,!0)]),_:3},8,[`href`,`role`,`aria-disabled`,`type`,`disabled`,`class`]))}}),f=u(d,[[`__scopeId`,`data-v-f6554722`]]);d.__docgenInfo={exportName:`default`,displayName:`BDSButton`,description:``,tags:{},props:[{name:`label`,required:!0,type:{name:`string`}},{name:`variant`,required:!1,type:{name:`ButtonVariant`}},{name:`size`,required:!1,type:{name:`ButtonSize`}},{name:`href`,required:!1,type:{name:`string`}},{name:`type`,required:!1,type:{name:`union`,elements:[{name:`"button"`},{name:`"submit"`},{name:`"reset"`}]}},{name:`disabled`,required:!1,type:{name:`boolean`}}],events:[{name:`click`,type:{names:[`MouseEvent`]}}],slots:[{name:`icon-left`},{name:`icon-right`}],sourceFiles:[`C:/Users/berna/Desktop/bernardo-ds/src/components/BDSButton/BDSButton.vue`]};var p={title:`BDS/Button`,component:f,argTypes:{variant:{control:`select`,options:[`default`,`primary`,`ghost`,`cta`]},size:{control:`select`,options:[`sm`,`md`,`lg`]},onClick:{action:`click`}}},m={args:{label:`View work`}},h={args:{label:`Download CV`,variant:`primary`}},g={args:{label:`Get in touch`,variant:`ghost`}},_={args:{label:`See project`,variant:`cta`}},v={render:()=>({components:{BDSButton:f},template:`
      <div style="display:flex;align-items:center;gap:var(--bernardo-ds-size-md);flex-wrap:wrap;">
        <BDSButton label="Small"  size="sm" />
        <BDSButton label="Medium" size="md" />
        <BDSButton label="Large"  size="lg" />
      </div>
    `})},y={args:{label:`Unavailable`,disabled:!0}},b={args:{label:`Open GitHub`,href:`https://github.com`,variant:`primary`}},x={render:()=>({components:{BDSButton:f},template:`
      <div style="display:flex;gap:var(--bernardo-ds-size-md);flex-wrap:wrap;">
        <BDSButton label="Download CV"  variant="primary" />
        <BDSButton label="Get in touch" variant="ghost"   />
      </div>
    `})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'View work'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Download CV',
    variant: 'primary'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Get in touch',
    variant: 'ghost'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'See project',
    variant: 'cta'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      BDSButton
    },
    template: \`
      <div style="display:flex;align-items:center;gap:var(--bernardo-ds-size-md);flex-wrap:wrap;">
        <BDSButton label="Small"  size="sm" />
        <BDSButton label="Medium" size="md" />
        <BDSButton label="Large"  size="lg" />
      </div>
    \`
  })
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Unavailable',
    disabled: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Open GitHub',
    href: 'https://github.com',
    variant: 'primary'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      BDSButton
    },
    template: \`
      <div style="display:flex;gap:var(--bernardo-ds-size-md);flex-wrap:wrap;">
        <BDSButton label="Download CV"  variant="primary" />
        <BDSButton label="Get in touch" variant="ghost"   />
      </div>
    \`
  })
}`,...x.parameters?.docs?.source}}};var S=[`Default`,`Primary`,`Ghost`,`CTA`,`Sizes`,`Disabled`,`AsLink`,`PrimaryWithGhost`];export{b as AsLink,_ as CTA,m as Default,y as Disabled,g as Ghost,h as Primary,x as PrimaryWithGhost,v as Sizes,S as __namedExportsOrder,p as default};