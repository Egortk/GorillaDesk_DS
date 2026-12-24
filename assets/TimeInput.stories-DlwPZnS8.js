import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Button-Bn4989TO.js";import{n as a,t as o}from"./Field-BA5UivoJ.js";import{n as s,t as c}from"./TimeInput-BWHiXuoy.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{l=t(),r(),a(),s(),u=n(),d={title:`Components/TimeInput`,component:c,args:{label:`Start time`,description:`Local time of the customer`,defaultValue:`09:00`,minuteStep:5}},f={},p={render:()=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-(--space-2xl)`,children:[(0,u.jsx)(c,{label:`Default`,defaultValue:`09:00`,description:`Helper text`}),(0,u.jsx)(c,{label:`Disabled`,defaultValue:`09:00`,description:`Helper text`,isDisabled:!0}),(0,u.jsx)(c,{label:`Read-only`,defaultValue:`14:30`,description:`Helper text`,isReadOnly:!0}),(0,u.jsx)(c,{label:`Invalid`,defaultValue:`09:00`,description:`Helper text`,errorMessage:`Choose a time after 10:00 AM`,isInvalid:!0,isRequired:!0})]})},m={render:function(){let[e,t]=(0,l.useState)(null);return(0,u.jsxs)(`div`,{className:`flex flex-col items-start gap-(--space-md)`,children:[(0,u.jsx)(c,{label:`Start time`,isRequired:!0,value:e,onChange:t,description:`Value: ${e??`null`}`}),(0,u.jsx)(i,{size:`sm`,onPress:()=>t(null),children:`Clear`})]})}},h={render:()=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-(--space-md)`,children:[(0,u.jsx)(c,{label:`Start time`,labelPosition:`side`,defaultValue:`09:00`,isRequired:!0}),(0,u.jsx)(c,{label:`End time`,labelPosition:`side`,defaultValue:`17:30`,description:`Local time of the customer`})]})},g={render:()=>(0,u.jsx)(o,{label:`Working hours`,description:`Both on the same day`,children:(0,u.jsxs)(`div`,{className:`flex flex-wrap gap-(--space-md)`,children:[(0,u.jsx)(c,{"aria-label":`From`,defaultValue:`09:00`}),(0,u.jsx)(c,{"aria-label":`To`,defaultValue:`17:00`})]})})},_={render:()=>(0,u.jsx)(c,{label:`Every 15 minutes`,defaultValue:`09:07`,minuteStep:15})},v={render:()=>(0,u.jsxs)(`div`,{"data-theme":`dark`,className:`flex flex-col gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)`,children:[(0,u.jsx)(c,{label:`Default`,defaultValue:`09:00`,description:`Helper text`}),(0,u.jsx)(c,{label:`Disabled`,defaultValue:`09:00`,isDisabled:!0}),(0,u.jsx)(c,{label:`Invalid`,defaultValue:`09:00`,errorMessage:`Choose a time after 10:00 AM`,isInvalid:!0})]})},y=[`Playground`,`States`,`Empty`,`LabelSide`,`Range`,`MinuteStep`,`Dark`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-(--space-2xl)">
      <TimeInput label="Default" defaultValue="09:00" description="Helper text" />
      <TimeInput label="Disabled" defaultValue="09:00" description="Helper text" isDisabled />
      <TimeInput label="Read-only" defaultValue="14:30" description="Helper text" isReadOnly />
      <TimeInput label="Invalid" defaultValue="09:00" description="Helper text" errorMessage="Choose a time after 10:00 AM" isInvalid isRequired />
    </div>
}`,...p.parameters?.docs?.source},description:{story:"Figma `Time`: default, disabled, readOnly, invalid.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function EmptyStory() {
    const [time, setTime] = useState<string | null>(null);
    return <div className="flex flex-col items-start gap-(--space-md)">
        <TimeInput label="Start time" isRequired value={time} onChange={setTime} description={\`Value: \${time ?? 'null'}\`} />
        <Button size="sm" onPress={() => setTime(null)}>
          Clear
        </Button>
      </div>;
  }
}`,...m.parameters?.docs?.source},description:{story:`Shows 00 00 AM; the value stays null until an hour is picked.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-(--space-md)">
      <TimeInput label="Start time" labelPosition="side" defaultValue="09:00" isRequired />
      <TimeInput label="End time" labelPosition="side" defaultValue="17:30" description="Local time of the customer" />
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Field label="Working hours" description="Both on the same day">
      <div className="flex flex-wrap gap-(--space-md)">
        <TimeInput aria-label="From" defaultValue="09:00" />
        <TimeInput aria-label="To" defaultValue="17:00" />
      </div>
    </Field>
}`,...g.parameters?.docs?.source},description:{story:`Two fields under one label: a Field names the group, each field has its own aria-label.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <TimeInput label="Every 15 minutes" defaultValue="09:07" minuteStep={15} />
}`,..._.parameters?.docs?.source},description:{story:`09:07 is between the steps, so it is added to the minutes menu.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div data-theme="dark" className="flex flex-col gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)">
      <TimeInput label="Default" defaultValue="09:00" description="Helper text" />
      <TimeInput label="Disabled" defaultValue="09:00" isDisabled />
      <TimeInput label="Invalid" defaultValue="09:00" errorMessage="Choose a time after 10:00 AM" isInvalid />
    </div>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Dark,m as Empty,h as LabelSide,_ as MinuteStep,f as Playground,g as Range,p as States,y as __namedExportsOrder,d as default};