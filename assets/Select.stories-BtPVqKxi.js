import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,i as r,l as i,n as a,r as o,t as s}from"./helpers-BwdB2KoS.js";import{r as c,t as l}from"./avatars-XitoYyr7.js";import{n as u,r as d}from"./ListBoxItem-CkkcTRIa.js";import{n as f,t as p}from"./Select-DBeu9auN.js";import{n as m,t as h}from"./UserChip-pYXaTkoH.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{c(),i(),d(),m(),f(),g=t(),_=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(u,{id:`monthly`,children:`Monthly`}),(0,g.jsx)(u,{id:`bi-weekly`,children:`Bi-weekly`}),(0,g.jsx)(u,{id:`quarterly`,children:`Quarterly`}),(0,g.jsx)(u,{id:`once`,children:`One time`})]}),v={title:`Components/Select`,component:p,args:{"aria-label":`Frequency`,placeholder:`Choose frequency`,variant:`box`,isDisabled:!1,isReadOnly:!1,isInvalid:!1,children:_},argTypes:{variant:{control:`inline-radio`,options:[`box`,`inline`]}},parameters:{controls:{include:[`placeholder`,`variant`,`isDisabled`,`isReadOnly`,`isInvalid`]}},render:e=>(0,g.jsx)(`div`,{className:`w-60`,children:(0,g.jsx)(p,{...e})})},y={},b={...r,args:{...o,errorMessage:`Error message`}},x=[`default`,`hover`,`focused`,`disabled`,`readonly`,`invalid`,`invalid-hover`,`invalid-focused`],S=[`box`,`box + value`,`inline`,`inline + value`],C={render:()=>(0,g.jsx)(n,{rows:x,cols:S,render:(e,t)=>{let n=e.endsWith(`hover`)?`hover`:e.endsWith(`focused`)?`focused`:`default`;return(0,g.jsx)(`div`,{className:`w-60`,children:(0,g.jsx)(a,{state:n,target:`button`,children:(0,g.jsx)(p,{"aria-label":`${e} ${t}`,variant:t.startsWith(`box`)?`box`:`inline`,placeholder:`Choose frequency`,defaultValue:t.endsWith(`value`)?`bi-weekly`:void 0,isDisabled:e===`disabled`,isReadOnly:e===`readonly`,isInvalid:e.startsWith(`invalid`),icon:(0,g.jsx)(s,{}),children:_})})})}})},w={args:{defaultOpen:!0,defaultValue:`bi-weekly`},parameters:{layout:`padded`},render:e=>(0,g.jsx)(`div`,{className:`h-64 w-60`,children:(0,g.jsx)(p,{...e})})},T=[`Termite`,`Rodents`,`Mosquito`,`Bed bugs`,`Ants`,`Wasps`].map(e=>({id:e.toLowerCase(),name:e})),E={render:()=>(0,g.jsx)(`div`,{className:`w-60`,children:(0,g.jsx)(p,{"aria-label":`Services`,selectionMode:`multiple`,placeholder:`Choose services`,items:T,defaultValue:[`termite`,`rodents`,`mosquito`,`ants`],children:e=>(0,g.jsx)(u,{id:e.id,children:e.name})})})},D={render:()=>(0,g.jsx)(`div`,{className:`flex flex-col gap-(--space-xl)`,children:[`tag`,`text`].map(e=>(0,g.jsx)(`div`,{className:`w-60`,children:(0,g.jsx)(p,{"aria-label":`Services (${e})`,variant:`inline`,moreKind:e,selectionMode:`multiple`,items:T,defaultValue:[`termite`,`rodents`,`mosquito`,`ants`],children:e=>(0,g.jsx)(u,{id:e.id,children:e.name})})},e))})},O=[{id:`rebecca`,name:`Rebecca Moore`,photo:l.rebecca},{id:`zane`,name:`Zane Cooper`,photo:l.zane},{id:`alex`,name:`Alex Kim`,photo:void 0}],k={render:()=>(0,g.jsx)(`div`,{className:`flex flex-col gap-(--space-xl)`,children:[`box`,`inline`].map(e=>(0,g.jsx)(`div`,{className:e===`box`?`w-72`:`w-56`,children:(0,g.jsx)(p,{"aria-label":`Technicians (${e})`,variant:e,selectionMode:`multiple`,moreKind:`pill`,items:O,defaultValue:[`rebecca`,`zane`,`alex`],renderValue:e=>(0,g.jsx)(h,{avatarSrc:e.value?.photo,children:e.textValue}),children:e=>(0,g.jsx)(u,{id:e.id,textValue:e.name,children:(0,g.jsx)(h,{kind:`plain`,avatarSrc:e.photo,children:e.name})})})},e))})},A=[`Playground`,`WithLabel`,`States`,`Open`,`Multiple`,`MultipleInline`,`Users`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...LABEL_CONTROLS,
  args: {
    ...LABEL_ARGS,
    errorMessage: 'Error message'
  }
}`,...b.parameters?.docs?.source},description:{story:`The field with its own label, hint and error (Figma Field / FieldInline).`,...b.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={STATES} cols={COLS} render={(state, col) => {
    const forced = state.endsWith('hover') ? 'hover' : state.endsWith('focused') ? 'focused' : 'default';
    return <div className="w-60">
            <Force state={forced} target="button">
              <Select aria-label={\`\${state} \${col}\`} variant={col.startsWith('box') ? 'box' : 'inline'} placeholder="Choose frequency" defaultValue={col.endsWith('value') ? 'bi-weekly' : undefined} isDisabled={state === 'disabled'} isReadOnly={state === 'readonly'} isInvalid={state.startsWith('invalid')} icon={<AccountIcon />}>
                {FREQUENCY}
              </Select>
            </Force>
          </div>;
  }} />
}`,...C.parameters?.docs?.source},description:{story:`Every Figma state except open (see Open). hover / focused are forced on the trigger.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultValue: 'bi-weekly'
  },
  parameters: {
    layout: 'padded'
  },
  render: args => <div className="h-64 w-60">
      <Select {...args} />
    </div>
}`,...w.parameters?.docs?.source},description:{story:`Figma state=open: the field takes the focused look, the arrow points up, the list opens under it.`,...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-60">
      <Select aria-label="Services" selectionMode="multiple" placeholder="Choose services" items={SERVICES} defaultValue={['termite', 'rodents', 'mosquito', 'ants']}>
        {s => <ListBoxItem id={s.id}>{s.name}</ListBoxItem>}
      </Select>
    </div>
}`,...E.parameters?.docs?.source},description:{story:`Several values in a box field: Tags wrap and the field grows.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-(--space-xl)">
      {(['tag', 'text'] as const).map(more => <div key={more} className="w-60">
          <Select aria-label={\`Services (\${more})\`} variant="inline" moreKind={more} selectionMode="multiple" items={SERVICES} defaultValue={['termite', 'rodents', 'mosquito', 'ants']}>
            {s => <ListBoxItem id={s.id}>{s.name}</ListBoxItem>}
          </Select>
        </div>)}
    </div>
}`,...D.parameters?.docs?.source},description:{story:`Several values in an inline field: one line, "+N" for the values that do not fit.`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-(--space-xl)">
      {(['box', 'inline'] as const).map(variant => <div key={variant} className={variant === 'box' ? 'w-72' : 'w-56'}>
          <Select aria-label={\`Technicians (\${variant})\`} variant={variant} selectionMode="multiple" moreKind="pill" items={PEOPLE} defaultValue={['rebecca', 'zane', 'alex']} renderValue={o => <UserChip avatarSrc={o.value?.photo}>{o.textValue}</UserChip>}>
            {p => <ListBoxItem id={p.id} textValue={p.name}>
                <UserChip kind="plain" avatarSrc={p.photo}>
                  {p.name}
                </UserChip>
              </ListBoxItem>}
          </Select>
        </div>)}
    </div>
}`,...k.parameters?.docs?.source},description:{story:`UserChip values (renderValue) with the pill counter.`,...k.parameters?.docs?.description}}}})))()}j();export{E as Multiple,D as MultipleInline,w as Open,y as Playground,C as States,k as Users,b as WithLabel,A as __namedExportsOrder,v as default};