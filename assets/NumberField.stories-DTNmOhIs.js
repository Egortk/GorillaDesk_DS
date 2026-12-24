import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{a as r,i,l as a,n as o,r as s}from"./helpers-BwdB2KoS.js";import{n as c,t as l}from"./NumberField-ykxb-bYt.js";var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{u=t(),a(),c(),d=n(),f={title:`Components/NumberField`,component:l,args:{placeholder:`0`,"aria-label":`Quantity`,minValue:0,isDisabled:!1,isReadOnly:!1,isInvalid:!1},decorators:[e=>(0,d.jsx)(`div`,{className:`w-60`,children:e()})]},p={},m={...i,args:{...s,errorMessage:`Error message`}},h=[`default`,`hover`,`focused`,`disabled`,`readonly`,`invalid`,`invalid-hover`,`invalid-focused`],g={decorators:[e=>e()],render:()=>(0,d.jsx)(r,{rows:h,cols:[`empty`,`filled`,`addons`],render:(e,t)=>{let n=e.endsWith(`hover`)?`hover`:e.endsWith(`focused`)?`focused`:`default`;return(0,d.jsx)(`div`,{className:`w-60`,children:(0,d.jsx)(o,{state:n,target:`.group`,children:(0,d.jsx)(l,{"aria-label":`${e} ${t}`,placeholder:`0`,minValue:0,defaultValue:t===`empty`?void 0:4,startAddon:t===`addons`?`$`:void 0,endAddon:t===`addons`?`USD`:void 0,isDisabled:e===`disabled`,isReadOnly:e===`readonly`,isInvalid:e.startsWith(`invalid`)})})})}})},_={render:function(){let[e,t]=(0,u.useState)(1.5);return(0,d.jsxs)(`div`,{className:`flex flex-col gap-(--space-section-xs)`,children:[(0,d.jsx)(l,{"aria-label":`Price`,defaultValue:49.9,minValue:0,step:.1,formatOptions:{style:`currency`,currency:`USD`}}),(0,d.jsx)(l,{"aria-label":`Duration`,value:e,onChange:t,minValue:0,maxValue:12,step:.5,endAddon:`hrs`}),(0,d.jsx)(l,{"aria-label":`Discount`,defaultValue:.15,minValue:0,maxValue:1,step:.05,formatOptions:{style:`percent`}}),(0,d.jsx)(l,{"aria-label":`Visits`,defaultValue:3,minValue:1,maxValue:10,startAddon:`×`})]})}},v={decorators:[e=>(0,d.jsx)(`div`,{className:`w-130`,children:e()})],render:()=>(0,d.jsxs)(`div`,{className:`flex flex-col gap-(--space-section-sm)`,children:[(0,d.jsx)(l,{label:`Technicians`,isRequired:!0,description:`How many people go to the job`,placeholder:`0`,minValue:1}),(0,d.jsx)(l,{label:`Duration`,labelPosition:`side`,isInvalid:!0,errorMessage:`Up to 12 hours`,defaultValue:14,minValue:0,endAddon:`hrs`})]})},y={decorators:[e=>e()],render:()=>(0,d.jsxs)(`div`,{"data-theme":`dark`,className:`flex w-80 flex-col gap-(--space-section-xs) bg-environment-surface-default p-(--space-xl)`,children:[(0,d.jsx)(l,{"aria-label":`Empty`,placeholder:`0`,minValue:0}),(0,d.jsx)(l,{"aria-label":`Filled`,defaultValue:4,startAddon:`$`}),(0,d.jsx)(l,{"aria-label":`Invalid`,defaultValue:4,isInvalid:!0}),(0,d.jsx)(l,{"aria-label":`Read-only`,defaultValue:4,isReadOnly:!0}),(0,d.jsx)(l,{"aria-label":`Disabled`,defaultValue:4,isDisabled:!0})]})},b=[`Playground`,`WithLabel`,`States`,`Formats`,`Labels`,`Dark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...LABEL_CONTROLS,
  args: {
    ...LABEL_ARGS,
    errorMessage: 'Error message'
  }
}`,...m.parameters?.docs?.source},description:{story:`The field with its own label, hint and error (Figma Field / FieldInline).`,...m.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [Story => Story()],
  render: () => <Matrix rows={STATES} cols={['empty', 'filled', 'addons'] as const} render={(state, col) => {
    const force = state.endsWith('hover') ? 'hover' : state.endsWith('focused') ? 'focused' : 'default';
    return <div className="w-60">
            <Force state={force} target=".group">
              <NumberField aria-label={\`\${state} \${col}\`} placeholder="0" minValue={0} defaultValue={col === 'empty' ? undefined : 4} startAddon={col === 'addons' ? '$' : undefined} endAddon={col === 'addons' ? 'USD' : undefined} isDisabled={state === 'disabled'} isReadOnly={state === 'readonly'} isInvalid={state.startsWith('invalid')} />
            </Force>
          </div>;
  }} />
}`,...g.parameters?.docs?.source},description:{story:`Figma: 8 states × filled. Plus a column with both addons.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [hours, setHours] = useState(1.5);
    return <div className="flex flex-col gap-(--space-section-xs)">
        <NumberField aria-label="Price" defaultValue={49.9} minValue={0} step={0.1} formatOptions={{
        style: 'currency',
        currency: 'USD'
      }} />
        <NumberField aria-label="Duration" value={hours} onChange={setHours} minValue={0} maxValue={12} step={0.5} endAddon="hrs" />
        <NumberField aria-label="Discount" defaultValue={0.15} minValue={0} maxValue={1} step={0.05} formatOptions={{
        style: 'percent'
      }} />
        <NumberField aria-label="Visits" defaultValue={3} minValue={1} maxValue={10} startAddon="×" />
      </div>;
  }
}`,..._.parameters?.docs?.source},description:{story:`Formatting and limits come from React Aria: formatOptions, minValue, maxValue, step.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="w-130">{Story()}</div>],
  render: () => <div className="flex flex-col gap-(--space-section-sm)">
      <NumberField label="Technicians" isRequired description="How many people go to the job" placeholder="0" minValue={1} />
      <NumberField label="Duration" labelPosition="side" isInvalid errorMessage="Up to 12 hours" defaultValue={14} minValue={0} endAddon="hrs" />
    </div>
}`,...v.parameters?.docs?.source},description:{story:`Inside Field: label, required, helper and state come from Field.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [Story => Story()],
  render: () => <div data-theme="dark" className="flex w-80 flex-col gap-(--space-section-xs) bg-environment-surface-default p-(--space-xl)">
      <NumberField aria-label="Empty" placeholder="0" minValue={0} />
      <NumberField aria-label="Filled" defaultValue={4} startAddon="$" />
      <NumberField aria-label="Invalid" defaultValue={4} isInvalid />
      <NumberField aria-label="Read-only" defaultValue={4} isReadOnly />
      <NumberField aria-label="Disabled" defaultValue={4} isDisabled />
    </div>
}`,...y.parameters?.docs?.source},description:{story:`Dark theme.`,...y.parameters?.docs?.description}}}})))()}x();export{y as Dark,_ as Formats,v as Labels,p as Playground,g as States,m as WithLabel,b as __namedExportsOrder,f as default};