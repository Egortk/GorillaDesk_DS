import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{a as r,l as i,n as a,o,s,t as c}from"./helpers-BwdB2KoS.js";import{n as l,t as u}from"./Badge-DWq8tm-Q.js";import{i as d,n as f,r as p,t as m}from"./SegmentedControl-BSZG2ivL.js";import{n as h,t as g}from"./Field-BA5UivoJ.js";function _(e){return(0,b.jsxs)(m,{"aria-label":`Calendar view`,defaultValue:`day`,...e,children:[(0,b.jsx)(p,{value:`day`,children:`Day`}),(0,b.jsx)(p,{value:`week`,children:`Week`}),(0,b.jsx)(f,{}),(0,b.jsx)(p,{value:`month`,children:`Month`})]})}function v({size:e,variant:t}){return(0,b.jsx)(r,{rows:E,cols:[`not selected`,`selected`],render:(n,r)=>(0,b.jsx)(a,{state:n===`disabled`?`default`:n,target:`[data-shown]`,children:(0,b.jsxs)(m,{"aria-label":`${e} ${t} ${n} ${r}`,size:e,defaultValue:r===`selected`?`shown`:`other`,children:[(0,b.jsx)(p,{value:`shown`,variant:t,isDisabled:n===`disabled`,leadIcon:(0,b.jsx)(s,{}),badge:(0,b.jsx)(u,{intent:`neutral`,emphasis:n===`disabled`&&r!==`selected`?`subtle`:`solid`,children:`16`}),"data-shown":!0,children:`Label`}),(0,b.jsx)(p,{value:`other`,children:`Other`})]})})})}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{y=t(),i(),l(),h(),d(),b=n(),x={title:`Components/SegmentedControl`,component:m,args:{"aria-label":`Calendar view`,defaultValue:`day`,size:`md`,isFullWidth:!1,isDisabled:!1,children:null},parameters:{controls:{include:[`size`,`isFullWidth`,`isDisabled`]}}},S={render:({children:e,...t})=>(0,b.jsx)(_,{...t})},C=[`md`,`sm`],w={render:()=>(0,b.jsx)(r,{rows:C,cols:[`default`,`disabled`],render:(e,t)=>(0,b.jsx)(_,{size:e,isDisabled:t===`disabled`})})},T={render:()=>(0,b.jsxs)(`div`,{className:`flex w-96 flex-col gap-(--space-lg)`,children:[C.map(e=>(0,b.jsx)(_,{size:e,isFullWidth:!0},e)),(0,b.jsx)(_,{isFullWidth:!0,isDisabled:!0})]})},E=[`default`,`hover`,`active`,`focused`,`disabled`],D={render:()=>(0,b.jsxs)(`div`,{className:`flex gap-(--space-3xl)`,children:[(0,b.jsx)(v,{size:`md`,variant:`default`}),(0,b.jsx)(v,{size:`sm`,variant:`default`})]})},O={render:()=>(0,b.jsxs)(`div`,{className:`flex gap-(--space-3xl)`,children:[(0,b.jsx)(v,{size:`md`,variant:`danger`}),(0,b.jsx)(v,{size:`sm`,variant:`danger`})]})},k={render:function(){let[e,t]=(0,y.useState)(`off`);return(0,b.jsxs)(m,{"aria-label":`Reminders`,value:e,onChange:t,children:[(0,b.jsx)(p,{value:`email`,children:`Email`}),(0,b.jsx)(p,{value:`text`,children:`Text`}),(0,b.jsx)(p,{value:`both`,children:`Both`}),(0,b.jsx)(f,{}),(0,b.jsx)(p,{value:`off`,variant:`danger`,children:`Off`})]})}},A={render:()=>(0,b.jsx)(r,{rows:[`icon + label`,`icon only`,`badge`],cols:C,render:(e,t)=>(0,b.jsx)(m,{"aria-label":`${e} ${t}`,size:t,defaultValue:`a`,children:[`a`,`b`,`c`].map((t,n)=>{let r=[(0,b.jsx)(s,{},`i`),(0,b.jsx)(c,{},`i`),(0,b.jsx)(o,{},`i`)][n],i=[`Add`,`Account`,`More`][n];return e===`icon only`?(0,b.jsx)(p,{value:t,leadIcon:r,"aria-label":i},t):(0,b.jsx)(p,{value:t,leadIcon:e===`icon + label`?r:void 0,badge:e===`badge`?(0,b.jsx)(u,{intent:`neutral`,children:n+1}):void 0,children:i},t)})})})},j={render:()=>(0,b.jsxs)(`div`,{className:`flex w-96 flex-col gap-(--space-lg)`,children:[(0,b.jsx)(g,{label:`Reminders`,labelPosition:`side`,description:`How customers hear about the visit`,children:(0,b.jsx)(_,{"aria-label":void 0})}),(0,b.jsx)(g,{label:`Disabled`,labelPosition:`side`,isDisabled:!0,children:(0,b.jsx)(_,{"aria-label":void 0})})]})},M={render:()=>(0,b.jsxs)(`div`,{"data-theme":`dark`,className:`flex gap-(--space-3xl) bg-environment-surface-default p-(--space-xl)`,children:[(0,b.jsx)(v,{size:`md`,variant:`default`}),(0,b.jsx)(v,{size:`md`,variant:`danger`})]})},N=[`Playground`,`Sizes`,`FullWidth`,`States`,`DangerStates`,`TurnOff`,`Content`,`InField`,`Dark`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: ({
    children: _,
    ...args
  }) => <Calendar {...args} />
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={SIZES} cols={['default', 'disabled'] as const} render={(size, state) => <Calendar size={size} isDisabled={state === 'disabled'} />} />
}`,...w.parameters?.docs?.source},description:{story:`Figma size × disabled.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-96 flex-col gap-(--space-lg)">
      {SIZES.map(size => <Calendar key={size} size={size} isFullWidth />)}
      <Calendar isFullWidth isDisabled />
    </div>
}`,...T.parameters?.docs?.source},description:{story:`Figma fullWidth: items share the width of the container equally.`,...T.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-(--space-3xl)">
      <ItemMatrix size="md" variant="default" />
      <ItemMatrix size="sm" variant="default" />
    </div>
}`,...D.parameters?.docs?.source},description:{story:`Figma _segmentedItem: state × isSelected. hover / active / focused are forced with data attributes.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-(--space-3xl)">
      <ItemMatrix size="md" variant="danger" />
      <ItemMatrix size="sm" variant="danger" />
    </div>
}`,...O.parameters?.docs?.source},description:{story:`variant=danger differs only while selected.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('off');
    return <SegmentedControl aria-label="Reminders" value={value} onChange={setValue}>
        <SegmentedControlItem value="email">Email</SegmentedControlItem>
        <SegmentedControlItem value="text">Text</SegmentedControlItem>
        <SegmentedControlItem value="both">Both</SegmentedControlItem>
        <SegmentedControlDivider />
        <SegmentedControlItem value="off" variant="danger">
          Off
        </SegmentedControlItem>
      </SegmentedControl>;
  }
}`,...k.parameters?.docs?.source},description:{story:`The danger option turns the setting off as a whole; a divider sets it apart.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={['icon + label', 'icon only', 'badge'] as const} cols={SIZES} render={(content, size) => <SegmentedControl aria-label={\`\${content} \${size}\`} size={size} defaultValue="a">
          {(['a', 'b', 'c'] as const).map((value, i) => {
      const icon = [<PlusIcon key="i" />, <AccountIcon key="i" />, <MoreVerticalIcon key="i" />][i];
      const label = ['Add', 'Account', 'More'][i];
      if (content === 'icon only') return <SegmentedControlItem key={value} value={value} leadIcon={icon} aria-label={label} />;
      return <SegmentedControlItem key={value} value={value} leadIcon={content === 'icon + label' ? icon : undefined} badge={content === 'badge' ? <Badge intent="neutral">{i + 1}</Badge> : undefined}>
                {label}
              </SegmentedControlItem>;
    })}
        </SegmentedControl>} />
}`,...A.parameters?.docs?.source},description:{story:`Figma hasLeadIcon / hasLabel / hasBadge. An item without a label needs aria-label.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-96 flex-col gap-(--space-lg)">
      <Field label="Reminders" labelPosition="side" description="How customers hear about the visit">
        <Calendar aria-label={undefined} />
      </Field>
      <Field label="Disabled" labelPosition="side" isDisabled>
        <Calendar aria-label={undefined} />
      </Field>
    </div>
}`,...j.parameters?.docs?.source},description:{story:`In a Field the label names the control.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <div data-theme="dark" className="flex gap-(--space-3xl) bg-environment-surface-default p-(--space-xl)">
      <ItemMatrix size="md" variant="default" />
      <ItemMatrix size="md" variant="danger" />
    </div>
}`,...M.parameters?.docs?.source},description:{story:`Dark theme.`,...M.parameters?.docs?.description}}}})))()}P();export{A as Content,O as DangerStates,M as Dark,T as FullWidth,j as InField,S as Playground,w as Sizes,D as States,k as TurnOff,N as __namedExportsOrder,x as default};