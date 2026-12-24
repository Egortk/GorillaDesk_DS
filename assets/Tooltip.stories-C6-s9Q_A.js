import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{l as n,o as r,s as i,t as a}from"./helpers-BwdB2KoS.js";import{a as o,i as s,r as c}from"./InfoTip-Cjxp-rLj.js";import{n as l,t as u}from"./Button-Bn4989TO.js";import{n as d,t as f}from"./IconButton-DWuQK7Av.js";import{n as p,t as m}from"./ButtonGroup-Bh8pmhjb.js";import{n as h,r as g}from"./Input-Co-N9fFJ.js";var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),l(),p(),d(),g(),o(),_=t(),v=`Shown to the customer in the booking confirmation and in every reminder that we send by email or text message`,y={title:`Components/Tooltip`,component:c,subcomponents:{TooltipTrigger:s},args:{children:`Add customer`,placement:`top`},argTypes:{placement:{control:`inline-radio`,options:[`top`,`bottom`,`start`,`end`]},children:{control:`text`}},parameters:{controls:{include:[`children`,`placement`]}},render:e=>(0,_.jsxs)(s,{children:[(0,_.jsx)(f,{"aria-label":`Add customer`,icon:(0,_.jsx)(i,{})}),(0,_.jsx)(c,{...e})]})},b={},x={render:()=>(0,_.jsxs)(`div`,{className:`flex flex-col items-center gap-(--space-section-xl) p-(--space-section-xl)`,children:[(0,_.jsxs)(s,{isOpen:!0,children:[(0,_.jsx)(u,{children:`Short`}),(0,_.jsx)(c,{children:`Tooltip`})]}),(0,_.jsxs)(s,{isOpen:!0,children:[(0,_.jsx)(u,{children:`Long`}),(0,_.jsx)(c,{placement:`bottom`,children:v})]})]})},S={render:()=>(0,_.jsxs)(m,{"aria-label":`Customer`,children:[(0,_.jsxs)(s,{children:[(0,_.jsx)(f,{"aria-label":`Add`,icon:(0,_.jsx)(i,{})}),(0,_.jsx)(c,{children:`Add`})]}),(0,_.jsxs)(s,{children:[(0,_.jsx)(f,{"aria-label":`Profile`,icon:(0,_.jsx)(a,{})}),(0,_.jsx)(c,{children:`Profile`})]}),(0,_.jsxs)(s,{children:[(0,_.jsx)(f,{"aria-label":`More`,icon:(0,_.jsx)(r,{})}),(0,_.jsx)(c,{children:`More`})]})]})},C={render:()=>(0,_.jsx)(`div`,{className:`w-80`,children:(0,_.jsx)(h,{label:`Reminder text`,isRequired:!0,info:v,placeholder:`Placeholder`})})},w=[`Playground`,`Open`,`Toolbar`,`Info`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source},description:{story:`Hover the button, or reach it with Tab.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col items-center gap-(--space-section-xl) p-(--space-section-xl)">
      <TooltipTrigger isOpen>
        <Button>Short</Button>
        <Tooltip>Tooltip</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger isOpen>
        <Button>Long</Button>
        <Tooltip placement="bottom">{LONG}</Tooltip>
      </TooltipTrigger>
    </div>
}`,...x.parameters?.docs?.source},description:{story:`Always open, for review: one line, and a long text that wraps at 320 px.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <ButtonGroup aria-label="Customer">
      <TooltipTrigger>
        <IconButton aria-label="Add" icon={<PlusIcon />} />
        <Tooltip>Add</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger>
        <IconButton aria-label="Profile" icon={<AccountIcon />} />
        <Tooltip>Profile</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger>
        <IconButton aria-label="More" icon={<MoreVerticalIcon />} />
        <Tooltip>More</Tooltip>
      </TooltipTrigger>
    </ButtonGroup>
}`,...S.parameters?.docs?.source},description:{story:`After the first tooltip the next ones open without a delay. A trigger renders no element, so groups keep their borders.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">
      <Input label="Reminder text" isRequired info={LONG} placeholder="Placeholder" />
    </div>
}`,...C.parameters?.docs?.source},description:{story:'The "?" next to a label is built in: the `info` prop of every field and of NavItem.',...C.parameters?.docs?.description}}}})))()}T();export{C as Info,x as Open,b as Playground,S as Toolbar,w as __namedExportsOrder,y as default};