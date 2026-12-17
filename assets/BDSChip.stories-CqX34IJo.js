import{_ as e,a as t,c as n,g as r,i,l as a,n as o,u as s}from"./vue.esm-bundler-CBFZiy9C.js";import{t as c}from"./_plugin-vue_export-helper-D9nTFCD1.js";var l=t({__name:`BDSChip`,props:n({label:{},variant:{},size:{}},{variant:`default`,size:`md`}),setup(t){return(n,c)=>(a(),i(`span`,{class:r([`chip`,`chip--${t.variant}`,`chip--${t.size}`])},[s(n.$slots,`icon`,{},void 0,!0),o(`span`,null,e(t.label),1)],2))}}),u=c(l,[[`__scopeId`,`data-v-8fd90168`]]);l.__docgenInfo={exportName:`default`,displayName:`BDSChip`,description:``,tags:{},props:[{name:`label`,required:!0,type:{name:`string`}},{name:`variant`,required:!1,type:{name:`ChipVariant`}},{name:`size`,required:!1,type:{name:`ChipSize`}}],slots:[{name:`icon`}],sourceFiles:[`C:/Users/berna/Desktop/bernardo-ds/src/components/BDSChip/BDSChip.vue`]};var d={title:`BDS/Chip`,component:u,argTypes:{variant:{control:`select`,options:[`default`,`accent`]},size:{control:`select`,options:[`sm`,`md`,`lg`]}}},f={args:{label:`Vue 3`}},p={args:{label:`Vue 3`,variant:`accent`}},m={render:()=>({components:{BDSChip:u},template:`
      <div style="display:flex;align-items:center;gap:var(--bernardo-ds-size-sm);">
        <BDSChip label="Small"  size="sm" />
        <BDSChip label="Medium" size="md" />
        <BDSChip label="Large"  size="lg" />
      </div>
    `})},h={render:()=>({components:{BDSChip:u},template:`
      <div style="display:flex;flex-wrap:wrap;gap:var(--bernardo-ds-size-sm);">
        <BDSChip label="Vue 3"      variant="accent" />
        <BDSChip label="TypeScript" />
        <BDSChip label="Figma"      />
        <BDSChip label="Node.js"    />
        <BDSChip label="Vite"       />
      </div>
    `})},g={...h,globals:{theme:`dark`}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Vue 3"
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Vue 3",
    variant: "accent"
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      BDSChip
    },
    template: \`
      <div style="display:flex;align-items:center;gap:var(--bernardo-ds-size-sm);">
        <BDSChip label="Small"  size="sm" />
        <BDSChip label="Medium" size="md" />
        <BDSChip label="Large"  size="lg" />
      </div>
    \`
  })
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      BDSChip
    },
    template: \`
      <div style="display:flex;flex-wrap:wrap;gap:var(--bernardo-ds-size-sm);">
        <BDSChip label="Vue 3"      variant="accent" />
        <BDSChip label="TypeScript" />
        <BDSChip label="Figma"      />
        <BDSChip label="Node.js"    />
        <BDSChip label="Vite"       />
      </div>
    \`
  })
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...SkillsList,
  globals: {
    theme: "dark"
  }
}`,...g.parameters?.docs?.source}}};var _=[`Default`,`Accent`,`Sizes`,`SkillsList`,`DarkMode`];export{p as Accent,g as DarkMode,f as Default,m as Sizes,h as SkillsList,_ as __namedExportsOrder,d as default};