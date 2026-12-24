import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,c as r,i,l as a,n as o,r as s,t as c}from"./helpers-BwdB2KoS.js";import{n as l,r as u}from"./Input-Co-N9fFJ.js";function d({variant:e}){return(0,f.jsx)(n,{rows:g,cols:[`empty`,`filled`,`icon + addons`],render:(t,n)=>{let r=t.endsWith(`hover`)?`hover`:t.endsWith(`focused`)?`focused`:`default`;return(0,f.jsx)(`div`,{className:`w-60`,children:(0,f.jsx)(o,{state:r,target:`.group`,children:(0,f.jsx)(l,{"aria-label":`${t} ${n}`,variant:e,placeholder:`Placeholder`,defaultValue:n===`empty`?void 0:`Value`,icon:n===`icon + addons`?(0,f.jsx)(c,{}):void 0,startAddon:n===`icon + addons`?`$`:void 0,endAddon:n===`icon + addons`?`USD`:void 0,isDisabled:t===`disabled`,isReadOnly:t===`readonly`,isInvalid:t.startsWith(`invalid`)})})})}})}var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{a(),u(),f=t(),p={title:`Components/Input`,component:l,args:{variant:`box`,placeholder:`Placeholder`,"aria-label":`Field`,isDisabled:!1,isReadOnly:!1,isInvalid:!1},argTypes:{icon:r},decorators:[e=>(0,f.jsx)(`div`,{className:`w-60`,children:e()})]},m={},h={...i,args:{...s,errorMessage:`Error message`}},g=[`default`,`hover`,`focused`,`disabled`,`readonly`,`invalid`,`invalid-hover`,`invalid-focused`],_={name:`States / box`,decorators:[e=>e()],render:()=>(0,f.jsx)(d,{variant:`box`})},v={name:`States / inline`,decorators:[e=>e()],render:()=>(0,f.jsx)(d,{variant:`inline`})},y=[`Playground`,`WithLabel`,`StatesBox`,`StatesInline`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...LABEL_CONTROLS,
  args: {
    ...LABEL_ARGS,
    errorMessage: 'Error message'
  }
}`,...h.parameters?.docs?.source},description:{story:`The field with its own label, hint and error (Figma Field / FieldInline).`,...h.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'States / box',
  decorators: [Story => Story()],
  render: () => <States variant="box" />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'States / inline',
  decorators: [Story => Story()],
  render: () => <States variant="inline" />
}`,...v.parameters?.docs?.source}}}})))()}b();export{m as Playground,_ as StatesBox,v as StatesInline,h as WithLabel,y as __namedExportsOrder,p as default};