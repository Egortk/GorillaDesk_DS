import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{a as r,l as i,n as a}from"./helpers-BwdB2KoS.js";import{n as o,t as s}from"./Switch-DTWGaOWq.js";function c(e){return(0,u.jsx)(r,{rows:p,cols:m,render:(t,n)=>(0,u.jsx)(a,{state:t===`disabled`?`default`:t,children:(0,u.jsx)(s,{...e,isSelected:n===`checked`,isDisabled:t===`disabled`,description:`Description`,children:`Label`})})})}var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{l=t(),i(),o(),u=n(),d={title:`Components/Switch`,component:s,args:{children:`Label`,description:`Description`,variant:`default`,labelVariant:`default`,size:`md`,shape:`square`,isDisabled:!1},parameters:{controls:{include:[`children`,`description`,`variant`,`labelVariant`,`size`,`shape`,`isDisabled`]}}},f={},p=[`default`,`hover`,`active`,`focused`,`disabled`],m=[`unchecked`,`checked`],h={render:()=>(0,u.jsx)(c,{})},g={render:()=>(0,u.jsx)(c,{variant:`success`})},_={render:()=>(0,u.jsxs)(`div`,{className:`flex gap-(--space-3xl)`,children:[(0,u.jsx)(c,{labelVariant:`colored`}),(0,u.jsx)(c,{labelVariant:`colored`,variant:`success`})]})},v={render:()=>(0,u.jsx)(r,{rows:[`md`,`sm`],cols:[`square`,`pill`],render:(e,t)=>(0,u.jsxs)(`div`,{className:`flex flex-col items-end gap-(--space-lg)`,children:[(0,u.jsx)(s,{size:e,shape:t,description:`Description`,children:`Label`}),(0,u.jsx)(s,{size:e,shape:t,defaultSelected:!0,description:`Description`,children:`Label`})]})})},y={render:()=>(0,u.jsxs)(`div`,{className:`flex flex-col items-end gap-(--space-lg)`,children:[(0,u.jsx)(s,{"aria-label":`No label`}),(0,u.jsx)(s,{children:`Label only`}),(0,u.jsx)(s,{description:`Text a reminder the day before`,children:`Label and description`})]})},b={render:function(){let[e,t]=(0,l.useState)(!0);return(0,u.jsx)(`div`,{className:`flex flex-col items-end gap-(--space-md)`,children:(0,u.jsx)(s,{isSelected:e,onChange:t,description:e?`Customers get a text the day before`:`No reminders are sent`,children:`Visit reminders`})})}},x=[`Playground`,`States`,`Success`,`ColoredLabel`,`SizesAndShapes`,`Content`,`Interactive`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <StateMatrix />
}`,...h.parameters?.docs?.source},description:{story:`Figma state × value for variant=default. hover / active / focused are forced with data attributes.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <StateMatrix variant="success" />
}`,...g.parameters?.docs?.source},description:{story:`variant=success: green track while on.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-(--space-3xl)">
      <StateMatrix labelVariant="colored" />
      <StateMatrix labelVariant="colored" variant="success" />
    </div>
}`,..._.parameters?.docs?.source},description:{story:`labelVariant=colored: the label takes the track colour while on.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={['md', 'sm'] as const} cols={['square', 'pill'] as const} render={(size, shape) => <div className="flex flex-col items-end gap-(--space-lg)">
          <Switch size={size} shape={shape} description="Description">
            Label
          </Switch>
          <Switch size={size} shape={shape} defaultSelected description="Description">
            Label
          </Switch>
        </div>} />
}`,...v.parameters?.docs?.source},description:{story:`size × shape.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col items-end gap-(--space-lg)">
      <Switch aria-label="No label" />
      <Switch>Label only</Switch>
      <Switch description="Text a reminder the day before">Label and description</Switch>
    </div>
}`,...y.parameters?.docs?.source},description:{story:`Figma hasLabel / hasDescription. Without a label the switch needs aria-label.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [on, setOn] = useState(true);
    return <div className="flex flex-col items-end gap-(--space-md)">
        <Switch isSelected={on} onChange={setOn} description={on ? 'Customers get a text the day before' : 'No reminders are sent'}>
          Visit reminders
        </Switch>
      </div>;
  }
}`,...b.parameters?.docs?.source},description:{story:`A working example: the change applies at once.`,...b.parameters?.docs?.description}}}})))()}S();export{_ as ColoredLabel,y as Content,b as Interactive,f as Playground,v as SizesAndShapes,h as States,g as Success,x as __namedExportsOrder,d as default};