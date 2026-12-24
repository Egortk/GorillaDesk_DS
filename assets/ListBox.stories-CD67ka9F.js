import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,l as r,n as i,t as a}from"./helpers-BwdB2KoS.js";import{r as o,t as s}from"./avatars-XitoYyr7.js";import{n as c,t as l}from"./UserAvatar-BkaPIvAz.js";import{n as u,t as d}from"./Badge-DWq8tm-Q.js";import{a as f,i as p,n as m,o as h,r as g}from"./ListBoxItem-CkkcTRIa.js";import{n as _,t as v}from"./Tag-Baxtp93A.js";import{n as y,t as b}from"./UserChip-pYXaTkoH.js";import{i as x,n as S,r as C,t as w}from"./ListSeparator-DqqDsXyk.js";var T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{o(),r(),c(),u(),_(),y(),h(),g(),x(),S(),T=t(),E={title:`Components/ListBox`,component:p,args:{"aria-label":`Frequency`,selectionMode:`single`,defaultSelectedKeys:[`bi-weekly`]},argTypes:{selectionMode:{control:`inline-radio`,options:[`single`,`multiple`,`none`]}},parameters:{controls:{include:[`selectionMode`]}},render:e=>(0,T.jsxs)(p,{...e,className:`w-60`,children:[(0,T.jsx)(m,{id:`monthly`,children:`Monthly`}),(0,T.jsx)(m,{id:`bi-weekly`,children:`Bi-weekly`}),(0,T.jsx)(m,{id:`quarterly`,children:`Quarterly`}),(0,T.jsx)(m,{id:`once`,isDisabled:!0,children:`One time`})]})},D={},O={args:{selectionMode:`multiple`,defaultSelectedKeys:[`monthly`,`quarterly`]}},k=[`default`,`hover`,`active`,`disabled`],A=[`single`,`single selected`,`multiple`,`multiple selected`],j={render:()=>(0,T.jsx)(n,{rows:k,cols:A,render:(e,t)=>(0,T.jsx)(i,{state:e===`hover`||e===`active`?e:`default`,target:`[role=option]`,children:(0,T.jsx)(p,{"aria-label":`${e} ${t}`,className:`w-60`,selectionMode:t.startsWith(`single`)?`single`:`multiple`,defaultSelectedKeys:t.endsWith(`selected`)?[`a`]:[],disabledKeys:e===`disabled`?[`a`]:[],children:(0,T.jsx)(m,{id:`a`,leading:(0,T.jsx)(a,{}),badge:(0,T.jsx)(d,{intent:`neutral`,children:`16`}),children:`Label`})})})})},M={render:()=>(0,T.jsx)(n,{rows:k,cols:A,render:(e,t)=>(0,T.jsx)(i,{state:e===`hover`||e===`active`?e:`default`,target:`[role=option]`,children:(0,T.jsx)(p,{"aria-label":`${e} ${t}`,className:`w-60`,selectionMode:t.startsWith(`single`)?`single`:`multiple`,defaultSelectedKeys:t.endsWith(`selected`)?[`a`]:[],disabledKeys:e===`disabled`?[`a`]:[],children:(0,T.jsx)(m,{id:`a`,hasCheckbox:!1,leading:(0,T.jsx)(a,{}),badge:(0,T.jsx)(d,{intent:`neutral`,children:`16`}),children:`Label`})})})})},N={render:()=>(0,T.jsxs)(p,{"aria-label":`Crew`,selectionMode:`multiple`,defaultSelectedKeys:[`zane`],className:`w-60`,children:[(0,T.jsx)(m,{id:`crew`,isIndeterminate:!0,children:`North crew`}),(0,T.jsx)(m,{id:`rebecca`,children:`Rebecca Moore`}),(0,T.jsx)(m,{id:`zane`,children:`Zane Cooper`})]})},P={render:()=>(0,T.jsxs)(p,{"aria-label":`Content`,selectionMode:`multiple`,className:`w-72`,children:[(0,T.jsx)(m,{id:`text`,children:`Label only`}),(0,T.jsx)(m,{id:`desc`,description:`Every second week on the same weekday`,children:`With description`}),(0,T.jsx)(m,{id:`icon`,leading:(0,T.jsx)(a,{}),children:`Leading icon`}),(0,T.jsx)(m,{id:`avatar`,leading:(0,T.jsx)(l,{size:`sm`,name:`Rebecca Moore`,src:s.rebecca}),textValue:`Rebecca Moore`,children:`Rebecca Moore`}),(0,T.jsx)(m,{id:`tag`,textValue:`Termite`,children:(0,T.jsx)(v,{size:`sm`,children:`Termite`})}),(0,T.jsx)(m,{id:`chip`,textValue:`Zane Cooper`,children:(0,T.jsx)(b,{avatarSrc:s.zane,children:`Zane Cooper`})}),(0,T.jsx)(m,{id:`badge`,badge:(0,T.jsx)(d,{intent:`neutral`,children:`16`}),children:`With badge`}),(0,T.jsx)(m,{id:`long`,children:`A very long option label that does not fit on one line and truncates`})]})},F={render:()=>(0,T.jsx)(`div`,{className:`w-60 rounded-lg bg-environment-surface-overlay shadow-elevation`,children:(0,T.jsxs)(p,{"aria-label":`Technician`,selectionMode:`single`,defaultSelectedKeys:[`zane`],children:[(0,T.jsxs)(f,{children:[(0,T.jsx)(C,{children:`Recent`}),(0,T.jsx)(m,{id:`zane`,children:`Zane Cooper`}),(0,T.jsx)(m,{id:`rebecca`,children:`Rebecca Moore`})]}),(0,T.jsxs)(f,{children:[(0,T.jsx)(C,{children:`All technicians`}),(0,T.jsx)(m,{id:`alex`,children:`Alex Tran`}),(0,T.jsx)(m,{id:`maria`,children:`Maria Lopez`})]}),(0,T.jsx)(w,{}),(0,T.jsx)(m,{id:`unassigned`,children:`Unassigned`})]})})},I=[`Playground`,`Multiple`,`ItemStates`,`WithoutCheckbox`,`Indeterminate`,`Content`,`Sections`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    defaultSelectedKeys: ['monthly', 'quarterly']
  }
}`,...O.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={STATES} cols={COLS} render={(state, col) => <Force state={state === 'hover' || state === 'active' ? state : 'default'} target="[role=option]">
          <ListBox aria-label={\`\${state} \${col}\`} className="w-60" selectionMode={col.startsWith('single') ? 'single' : 'multiple'} defaultSelectedKeys={col.endsWith('selected') ? ['a'] : []} disabledKeys={state === 'disabled' ? ['a'] : []}>
            <ListBoxItem id="a" leading={<AccountIcon />} badge={<Badge intent="neutral">16</Badge>}>
              Label
            </ListBoxItem>
          </ListBox>
        </Force>} />
}`,...j.parameters?.docs?.source},description:{story:`ListBoxItem: every Figma variant (state × selected × selectionMode). hover / active are forced.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={STATES} cols={COLS} render={(state, col) => <Force state={state === 'hover' || state === 'active' ? state : 'default'} target="[role=option]">
          <ListBox aria-label={\`\${state} \${col}\`} className="w-60" selectionMode={col.startsWith('single') ? 'single' : 'multiple'} defaultSelectedKeys={col.endsWith('selected') ? ['a'] : []} disabledKeys={state === 'disabled' ? ['a'] : []}>
            <ListBoxItem id="a" hasCheckbox={false} leading={<AccountIcon />} badge={<Badge intent="neutral">16</Badge>}>
              Label
            </ListBoxItem>
          </ListBox>
        </Force>} />
}`,...M.parameters?.docs?.source},description:{story:`Figma hasCheckbox=false: no checkbox or check, only the background shows the selection.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <ListBox aria-label="Crew" selectionMode="multiple" defaultSelectedKeys={['zane']} className="w-60">
      <ListBoxItem id="crew" isIndeterminate>
        North crew
      </ListBoxItem>
      <ListBoxItem id="rebecca">Rebecca Moore</ListBoxItem>
      <ListBoxItem id="zane">Zane Cooper</ListBoxItem>
    </ListBox>
}`,...N.parameters?.docs?.source},description:{story:`isIndeterminate: a group row while only some of its members are selected.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <ListBox aria-label="Content" selectionMode="multiple" className="w-72">
      <ListBoxItem id="text">Label only</ListBoxItem>
      <ListBoxItem id="desc" description="Every second week on the same weekday">
        With description
      </ListBoxItem>
      <ListBoxItem id="icon" leading={<AccountIcon />}>
        Leading icon
      </ListBoxItem>
      <ListBoxItem id="avatar" leading={<UserAvatar size="sm" name="Rebecca Moore" src={SAMPLE.rebecca} />} textValue="Rebecca Moore">
        Rebecca Moore
      </ListBoxItem>
      <ListBoxItem id="tag" textValue="Termite">
        <Tag size="sm">Termite</Tag>
      </ListBoxItem>
      <ListBoxItem id="chip" textValue="Zane Cooper">
        <UserChip avatarSrc={SAMPLE.zane}>Zane Cooper</UserChip>
      </ListBoxItem>
      <ListBoxItem id="badge" badge={<Badge intent="neutral">16</Badge>}>
        With badge
      </ListBoxItem>
      <ListBoxItem id="long">A very long option label that does not fit on one line and truncates</ListBoxItem>
    </ListBox>
}`,...P.parameters?.docs?.source},description:{story:"Figma `_list-label` content (text, tag, userChip), leading icon or avatar, description, badge, long label.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-60 rounded-lg bg-environment-surface-overlay shadow-elevation">
      <ListBox aria-label="Technician" selectionMode="single" defaultSelectedKeys={['zane']}>
        <ListBoxSection>
          <ListHeader>Recent</ListHeader>
          <ListBoxItem id="zane">Zane Cooper</ListBoxItem>
          <ListBoxItem id="rebecca">Rebecca Moore</ListBoxItem>
        </ListBoxSection>
        <ListBoxSection>
          <ListHeader>All technicians</ListHeader>
          <ListBoxItem id="alex">Alex Tran</ListBoxItem>
          <ListBoxItem id="maria">Maria Lopez</ListBoxItem>
        </ListBoxSection>
        <ListSeparator />
        <ListBoxItem id="unassigned">Unassigned</ListBoxItem>
      </ListBox>
    </div>
}`,...F.parameters?.docs?.source},description:{story:`Groups of options: ListBoxSection with a ListHeader; ListSeparator between groups runs edge to edge.`,...F.parameters?.docs?.description}}}})))()}L();export{P as Content,N as Indeterminate,j as ItemStates,O as Multiple,D as Playground,F as Sections,M as WithoutCheckbox,I as __namedExportsOrder,E as default};