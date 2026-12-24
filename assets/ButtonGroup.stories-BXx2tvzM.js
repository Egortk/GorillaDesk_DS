import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,l as r,n as i,o as a,s as o}from"./helpers-BwdB2KoS.js";import{r as s,s as c}from"./buttonStyles-D_HOzWT3.js";import{n as l,t as u}from"./Button-Bn4989TO.js";import{n as d,t as f}from"./IconButton-DWuQK7Av.js";import{n as p,t as m}from"./ButtonGroup-Bh8pmhjb.js";function h({variant:e=`default`,size:t=`md`}){return(0,g.jsxs)(m,{"aria-label":`Actions`,children:[(0,g.jsx)(u,{variant:e,size:t,children:`Day`}),(0,g.jsx)(u,{variant:e,size:t,children:`Week`}),(0,g.jsx)(f,{variant:e,size:t,icon:(0,g.jsx)(a,{}),"aria-label":`More`})]})}var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),l(),c(),d(),p(),g=t(),_={title:`Components/ButtonGroup`,component:m,args:{"aria-label":`Calendar view`,children:null},parameters:{controls:{include:[`aria-label`]}}},v={render:e=>(0,g.jsx)(m,{...e,children:[`Day`,`Week`,`Month`].map(e=>(0,g.jsx)(u,{startIcon:(0,g.jsx)(o,{}),endIcon:(0,g.jsx)(a,{}),children:e},e))})},y={render:()=>(0,g.jsxs)(`div`,{className:`flex flex-col items-start gap-(--space-xl)`,children:[(0,g.jsx)(h,{size:`md`}),(0,g.jsx)(h,{size:`sm`}),(0,g.jsxs)(m,{"aria-label":`Text alignment`,children:[(0,g.jsx)(f,{icon:(0,g.jsx)(o,{}),"aria-label":`Add`}),(0,g.jsx)(f,{icon:(0,g.jsx)(a,{}),"aria-label":`More`})]})]})},b=[`default`,`hover`,`active`,`focused`,`disabled`],x={render:()=>(0,g.jsx)(n,{rows:[`md`,`sm`],cols:b,render:(e,t)=>(0,g.jsx)(i,{state:t===`disabled`?`default`:t,target:`[role=group] > :nth-child(2)`,children:(0,g.jsxs)(m,{"aria-label":`Calendar view`,children:[(0,g.jsx)(u,{size:e,children:`Day`}),(0,g.jsx)(u,{size:e,isDisabled:t===`disabled`,children:`Week`}),(0,g.jsx)(u,{size:e,children:`Month`})]})})})},S={render:()=>(0,g.jsx)(n,{rows:s,cols:[`md`],render:e=>(0,g.jsx)(h,{variant:e})})},C=[`Playground`,`Kinds`,`States`,`Variants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <ButtonGroup {...args}>
      {['Day', 'Week', 'Month'].map(label => <Button key={label} startIcon={<PlusIcon />} endIcon={<MoreVerticalIcon />}>
          {label}
        </Button>)}
    </ButtonGroup>
}`,...v.parameters?.docs?.source},description:{story:"Figma default: three `kind=button` items with both icons.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col items-start gap-(--space-xl)">
      <Group size="md" />
      <Group size="sm" />
      <ButtonGroup aria-label="Text alignment">
        <IconButton icon={<PlusIcon />} aria-label="Add" />
        <IconButton icon={<MoreVerticalIcon />} aria-label="More" />
      </ButtonGroup>
    </div>
}`,...y.parameters?.docs?.source},description:{story:"`kind=button` and `kind=icon` items in one group, both sizes.",...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={['md', 'sm'] as const} cols={STATES} render={(size, state) => <Force state={state === 'disabled' ? 'default' : state} target="[role=group] > :nth-child(2)">
          <ButtonGroup aria-label="Calendar view">
            <Button size={size}>Day</Button>
            <Button size={size} isDisabled={state === 'disabled'}>
              Week
            </Button>
            <Button size={size}>Month</Button>
          </ButtonGroup>
        </Force>} />
}`,...x.parameters?.docs?.source},description:{story:`The middle item in each state: it rises above its neighbours so its whole border and focus ring show.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={BUTTON_VARIANTS} cols={['md'] as const} render={variant => <Group variant={variant} />} />
}`,...S.parameters?.docs?.source},description:{story:`Every Button variant inside a group.`,...S.parameters?.docs?.description}}}})))()}w();export{y as Kinds,v as Playground,x as States,S as Variants,C as __namedExportsOrder,_ as default};