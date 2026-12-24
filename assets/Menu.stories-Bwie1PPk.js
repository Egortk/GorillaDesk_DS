import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,l as r,n as i,o as a,s as o,t as s}from"./helpers-BwdB2KoS.js";import{t as c}from"./cx-BOo3OvTL.js";import{a as l}from"./styles-DlkLNiWT.js";import{n as u,t as d}from"./Badge-DWq8tm-Q.js";import{c as f,d as p,f as m,l as ee,n as h,p as g,t as _,u as v}from"./Popover-B630r1Da.js";import{a as te,i as y,n as b,o as x,r as ne,s as S,t as C}from"./listItem-s44AF6Gk.js";import{n as w,t as T}from"./IconButton-DWuQK7Av.js";import{i as E,n as D,r as O,t as k}from"./ListSeparator-DqqDsXyk.js";import{n as A,t as j}from"./Lozenge-DUEh7Zpw.js";function M({className:e,...t}){return(0,P.jsx)(p,{...t,className:c(b,e)})}function N({className:e,...t}){return(0,P.jsx)(v,{...t,className:c(te,e)})}var P;function F(){return(F=e((()=>{g(),x(),P=t(),M.__docgenInfo={description:"A list of actions (Figma `List` with MenuItem rows). Same look as ListBox, menu role and keyboard behaviour.\n<MenuTrigger><IconButton …/><Popover><Menu onAction={…}>…</Menu></Popover></MenuTrigger>",methods:[],displayName:`Menu`,props:{className:{required:!1,tsType:{name:`string`},description:``}},composes:[`Omit`]},N.__docgenInfo={description:`A group of actions, usually under a ListHeader. Separate groups with ListSeparator.`,methods:[],displayName:`MenuSection`,props:{className:{required:!1,tsType:{name:`string`},description:``}},composes:[`Omit`]}})))()}function I({children:e,intent:t=`neutral`,description:n,leading:r,trailing:i,badge:a,textValue:o,className:s,...l}){let u=B[t];return(0,L.jsx)(ee,{...l,textValue:o??(S(e)?String(e):void 0),className:e=>c(ne,!e.isDisabled&&(t===`danger`?z:R),s),children:t=>{let o=t.isDisabled?u.disabledIcon:u.icon;return(0,L.jsx)(y,{description:n,leading:r,trailing:i,badge:a,colors:{label:t.isDisabled?u.disabledLabel:u.label,description:t.isDisabled?u.disabledLabel:`text-content-neutral-text-muted`,icon:o},end:t.hasSubmenu&&(0,L.jsx)(`span`,{"aria-hidden":!0,className:c(`flex size-icon-md shrink-0 items-center justify-center [&>svg]:size-full`,t.isDisabled?`text-interactive-neutral-transparent-icon-disabled`:`text-content-neutral-icon-default`),children:(0,L.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,L.jsx)(`path`,{d:V})})}),children:e})}})}var L,R,z,B,V;function H(){return(H=e((()=>{g(),l(),x(),L=t(),R=`${C} data-open:not-data-pressed:bg-list-item-bg-default-hover`,z=`data-hovered:not-data-pressed:bg-list-item-bg-danger-hover data-focused:not-data-pressed:bg-list-item-bg-danger-hover data-pressed:bg-list-item-bg-danger-active data-open:not-data-pressed:bg-list-item-bg-danger-hover`,B={neutral:{label:`text-interactive-neutral-transparent-text-default`,icon:`text-content-neutral-icon-default`,disabledLabel:`text-interactive-neutral-transparent-text-disabled`,disabledIcon:`text-interactive-neutral-transparent-icon-disabled`},danger:{label:`text-interactive-danger-transparent-text-default group-data-hovered:not-group-data-pressed:text-interactive-danger-transparent-text-hover group-data-focused:not-group-data-pressed:text-interactive-danger-transparent-text-hover group-data-pressed:text-interactive-danger-transparent-text-active`,icon:`text-interactive-danger-transparent-icon-default group-data-hovered:not-group-data-pressed:text-interactive-danger-transparent-icon-hover group-data-focused:not-group-data-pressed:text-interactive-danger-transparent-icon-hover group-data-pressed:text-interactive-danger-transparent-icon-active`,disabledLabel:`text-interactive-danger-transparent-text-disabled`,disabledIcon:`text-interactive-danger-transparent-icon-disabled`}},V=`M10.11 5.04001C9.85621 4.78622 9.44394 4.78628 9.19009 5.04001C8.93626 5.29384 8.93627 5.70609 9.19009 5.95993L15.2301 12L9.19009 18.04C8.93626 18.2938 8.93627 18.7061 9.19009 18.9599C9.44394 19.2137 9.85621 19.2137 10.11 18.9599L16.61 12.4599C16.8637 12.2061 16.8637 11.7938 16.61 11.54L10.11 5.04001Z`,I.__docgenInfo={description:"One action in a Menu (Figma `MenuItem`). Wrap it in SubmenuTrigger to open a submenu; the chevron then shows on its own.",methods:[],displayName:`MenuItem`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:`A string label, or a non-interactive Tag or UserChip (then pass textValue).`},intent:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'danger'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'danger'`}]},description:"danger: destructive actions (Delete, Remove). Figma `intent`.",defaultValue:{value:`'neutral'`,computed:!1}},description:{required:!1,tsType:{name:`ReactNode`},description:`Muted second line under a string label.`},leading:{required:!1,tsType:{name:`ReactNode`},description:`24 px icon or a UserAvatar size="sm" before the label (Figma hasLeading).`},trailing:{required:!1,tsType:{name:`ReactNode`},description:`Non-interactive content after the label: a shortcut, Lozenge, Tag (Figma hasTrailing).`},badge:{required:!1,tsType:{name:`ReactNode`},description:`A Badge at the end of the row (Figma hasBadge).`},className:{required:!1,tsType:{name:`string`},description:``}},composes:[`Omit`]}})))()}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{r(),u(),w(),E(),D(),A(),h(),F(),H(),U=t(),W={title:`Components/Menu`,component:M,args:{"aria-label":`Job actions`},parameters:{controls:{include:[]}},render:e=>(0,U.jsxs)(M,{...e,className:`w-60`,children:[(0,U.jsx)(I,{id:`edit`,leading:(0,U.jsx)(s,{}),children:`Edit`}),(0,U.jsx)(I,{id:`duplicate`,leading:(0,U.jsx)(o,{}),children:`Duplicate`}),(0,U.jsx)(I,{id:`archive`,isDisabled:!0,children:`Archive`}),(0,U.jsx)(I,{id:`delete`,intent:`danger`,children:`Delete`})]})},G={},K={render:()=>(0,U.jsxs)(f,{children:[(0,U.jsx)(T,{"aria-label":`More actions`,icon:(0,U.jsx)(a,{})}),(0,U.jsx)(_,{placement:`bottom end`,children:(0,U.jsxs)(M,{"aria-label":`Job actions`,className:`w-60`,onAction:e=>console.log(`action`,e),children:[(0,U.jsx)(I,{id:`edit`,children:`Edit`}),(0,U.jsx)(I,{id:`duplicate`,children:`Duplicate`}),(0,U.jsx)(I,{id:`delete`,intent:`danger`,children:`Delete`})]})})]})},q=[`default`,`hover`,`active`,`disabled`],J=[`neutral`,`danger`],Y={render:()=>(0,U.jsx)(n,{rows:q,cols:J,render:(e,t)=>(0,U.jsx)(i,{state:e===`hover`||e===`active`?e:`default`,target:`[role=menuitem]`,children:(0,U.jsx)(M,{"aria-label":`${e} ${t}`,className:`w-60`,disabledKeys:e===`disabled`?[`a`]:[],children:(0,U.jsx)(I,{id:`a`,intent:t,leading:(0,U.jsx)(s,{}),badge:(0,U.jsx)(d,{intent:`neutral`,children:`16`}),children:`Label`})})})})},X={render:()=>(0,U.jsxs)(M,{"aria-label":`Content`,className:`w-72`,children:[(0,U.jsx)(I,{id:`desc`,description:`Copies the job with the same customer`,children:`Duplicate job`}),(0,U.jsx)(I,{id:`trailing`,leading:(0,U.jsx)(s,{}),trailing:(0,U.jsx)(j,{size:`xs`,children:`New`}),children:`Assign technician`}),(0,U.jsx)(I,{id:`badge`,badge:(0,U.jsx)(d,{intent:`neutral`,children:`3`}),children:`Open invoices`}),(0,U.jsxs)(m,{children:[(0,U.jsx)(I,{id:`move`,children:`Move to…`}),(0,U.jsx)(_,{children:(0,U.jsxs)(M,{"aria-label":`Move to`,className:`w-48`,children:[(0,U.jsx)(I,{id:`today`,children:`Today`}),(0,U.jsx)(I,{id:`tomorrow`,children:`Tomorrow`})]})})]})]})},Z={render:()=>(0,U.jsx)(`div`,{className:`w-60 rounded-lg bg-environment-surface-overlay shadow-elevation`,children:(0,U.jsxs)(M,{"aria-label":`Job actions`,children:[(0,U.jsxs)(N,{children:[(0,U.jsx)(O,{children:`Job`}),(0,U.jsx)(I,{id:`edit`,children:`Edit`}),(0,U.jsx)(I,{id:`duplicate`,children:`Duplicate`})]}),(0,U.jsxs)(N,{children:[(0,U.jsx)(O,{children:`Schedule`}),(0,U.jsx)(I,{id:`reschedule`,children:`Reschedule`})]}),(0,U.jsx)(k,{}),(0,U.jsx)(N,{"aria-label":`Danger zone`,children:(0,U.jsx)(I,{id:`delete`,intent:`danger`,children:`Delete`})})]})})},Q=[`Playground`,`WithTrigger`,`ItemStates`,`Content`,`Sections`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <MenuTrigger>
      <IconButton aria-label="More actions" icon={<MoreVerticalIcon />} />
      <Popover placement="bottom end">
        <Menu aria-label="Job actions" className="w-60" onAction={key => console.log('action', key)}>
          <MenuItem id="edit">Edit</MenuItem>
          <MenuItem id="duplicate">Duplicate</MenuItem>
          <MenuItem id="delete" intent="danger">
            Delete
          </MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
}`,...K.parameters?.docs?.source},description:{story:`A "more" button that opens the menu in a Popover.`,...K.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <Matrix rows={STATES} cols={INTENTS} render={(state, intent) => <Force state={state === 'hover' || state === 'active' ? state : 'default'} target="[role=menuitem]">
          <Menu aria-label={\`\${state} \${intent}\`} className="w-60" disabledKeys={state === 'disabled' ? ['a'] : []}>
            <MenuItem id="a" intent={intent} leading={<AccountIcon />} badge={<Badge intent="neutral">16</Badge>}>
              Label
            </MenuItem>
          </Menu>
        </Force>} />
}`,...Y.parameters?.docs?.source},description:{story:`MenuItem: every Figma variant (state × intent). hover / active are forced.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <Menu aria-label="Content" className="w-72">
      <MenuItem id="desc" description="Copies the job with the same customer">
        Duplicate job
      </MenuItem>
      <MenuItem id="trailing" leading={<AccountIcon />} trailing={<Lozenge size="xs">New</Lozenge>}>
        Assign technician
      </MenuItem>
      <MenuItem id="badge" badge={<Badge intent="neutral">3</Badge>}>
        Open invoices
      </MenuItem>
      <SubmenuTrigger>
        <MenuItem id="move">Move to…</MenuItem>
        <Popover>
          <Menu aria-label="Move to" className="w-48">
            <MenuItem id="today">Today</MenuItem>
            <MenuItem id="tomorrow">Tomorrow</MenuItem>
          </Menu>
        </Popover>
      </SubmenuTrigger>
    </Menu>
}`,...X.parameters?.docs?.source},description:{story:`Description, trailing content, badge and a submenu (chevron shows on its own).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-60 rounded-lg bg-environment-surface-overlay shadow-elevation">
      <Menu aria-label="Job actions">
        <MenuSection>
          <ListHeader>Job</ListHeader>
          <MenuItem id="edit">Edit</MenuItem>
          <MenuItem id="duplicate">Duplicate</MenuItem>
        </MenuSection>
        <MenuSection>
          <ListHeader>Schedule</ListHeader>
          <MenuItem id="reschedule">Reschedule</MenuItem>
        </MenuSection>
        <ListSeparator />
        <MenuSection aria-label="Danger zone">
          <MenuItem id="delete" intent="danger">
            Delete
          </MenuItem>
        </MenuSection>
      </Menu>
    </div>
}`,...Z.parameters?.docs?.source},description:{story:`Groups: ListHeader names a section, ListSeparator splits groups edge to edge.`,...Z.parameters?.docs?.description}}}})))()}$();export{X as Content,Y as ItemStates,G as Playground,Z as Sections,K as WithTrigger,Q as __namedExportsOrder,W as default};