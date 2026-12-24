import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,l as r}from"./helpers-BwdB2KoS.js";import{a as i,l as a,r as o,t as s}from"./avatars-XitoYyr7.js";import{n as c,t as l}from"./BranchAvatar-DKbjF9jl.js";import{n as u,t as d}from"./CustomerAvatar-DeISJJ8H.js";import{n as f,t as p}from"./UserAvatar-BkaPIvAz.js";import{n as m,t as h}from"./AvatarGroup-B-kAHgSZ.js";var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),o(),c(),u(),f(),a(),m(),g=t(),_=[(0,g.jsx)(p,{name:`Rebecca Moreschi`,src:s.rebecca},`1`),(0,g.jsx)(p,{name:`Zane Cooper`,src:s.zane},`2`),(0,g.jsx)(p,{name:`Chris Moreschi`},`3`),(0,g.jsx)(p,{name:`Ann Lee`,src:s.rebecca},`4`),(0,g.jsx)(p,{name:`Tom Fox`,src:s.zane},`5`),(0,g.jsx)(p,{name:`Ivan Petrenko`},`6`),...Array.from({length:16},(e,t)=>(0,g.jsx)(p,{name:`Technician ${t+1}`},`more-${t}`))],v={title:`Components/AvatarGroup`,component:h,args:{size:`md`,max:6,background:`default`,"aria-label":`Assignees`,children:_},argTypes:{size:{control:`select`,options:i},background:{control:`inline-radio`,options:[`default`,`canvas`]},children:{control:!1}}},y={},b={name:`All sizes`,render:()=>(0,g.jsx)(n,{rows:i,cols:[`group`],render:e=>(0,g.jsx)(h,{size:e,max:6,"aria-label":`Assignees`,children:_})})},x={name:`On canvas background`,render:()=>(0,g.jsx)(`div`,{className:`bg-environment-surface-canvas p-(--space-section-sm)`,children:(0,g.jsx)(h,{max:3,background:`canvas`,"aria-label":`Assignees`,children:_.slice(0,6)})})},S={render:()=>(0,g.jsxs)(h,{size:`lg`,"aria-label":`People`,children:[(0,g.jsx)(d,{name:`Olena Koval`}),(0,g.jsx)(p,{name:`Rebecca Moreschi`,src:s.rebecca}),(0,g.jsx)(l,{name:`Natural Resources`,src:s.branchLogo}),(0,g.jsx)(l,{name:`Lviv Branch`})]})},C=[`Playground`,`AllSizes`,`OnCanvas`,`Kinds`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  render: () => <Matrix rows={AVATAR_SIZES} cols={['group'] as const} render={size => <AvatarGroup size={size} max={6} aria-label="Assignees">
          {TEAM}
        </AvatarGroup>} />
}`,...b.parameters?.docs?.source},description:{story:`As in Figma: six avatars and a "+16" counter (size xs shows "16").`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'On canvas background',
  render: () => <div className="bg-environment-surface-canvas p-(--space-section-sm)">
      <AvatarGroup max={3} background="canvas" aria-label="Assignees">
        {TEAM.slice(0, 6)}
      </AvatarGroup>
    </div>
}`,...x.parameters?.docs?.source},description:{story:'`background="canvas"` matches the ring to environment/surface/canvas.',...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <AvatarGroup size="lg" aria-label="People">
      <CustomerAvatar name="Olena Koval" />
      <UserAvatar name="Rebecca Moreschi" src={SAMPLE.rebecca} />
      <BranchAvatar name="Natural Resources" src={SAMPLE.branchLogo} />
      <BranchAvatar name="Lviv Branch" />
    </AvatarGroup>
}`,...S.parameters?.docs?.source},description:{story:`Avatars of one kind per group in practice; mixed here to show every kind takes the group size and ring.`,...S.parameters?.docs?.description}}}})))()}w();export{b as AllSizes,S as Kinds,x as OnCanvas,y as Playground,C as __namedExportsOrder,v as default};