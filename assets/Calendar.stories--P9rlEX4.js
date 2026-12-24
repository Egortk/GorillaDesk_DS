import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Calendar-DbBwkaZ3.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a=t(),r(),o=n(),s=`2026-12-22`,c={title:`Components/Calendar`,component:i,args:{"aria-label":`Visit date`,today:s,defaultValue:`2026-12-16`}},l={},u={render:function(){let[e,t]=(0,a.useState)({start:`2026-12-08`,end:`2026-12-17`});return(0,o.jsxs)(`div`,{className:`flex flex-col gap-(--space-md) font-ui text-body-sm text-content-neutral-text-default`,children:[(0,o.jsx)(i,{range:!0,"aria-label":`Period`,today:s,value:e,onChange:t}),e.start,` … `,e.end]})}},d={render:()=>(0,o.jsx)(`div`,{className:`w-[480px]`,children:(0,o.jsx)(i,{isFullWidth:!0,"aria-label":`Visit date`,today:s,defaultValue:`2026-12-16`})})},f={render:()=>(0,o.jsx)(i,{"aria-label":`Visit date`,today:s,minValue:`2026-12-07`,maxValue:`2026-12-31`,isDateUnavailable:e=>new Date(`${e}T00:00:00Z`).getUTCDay()===0})},p={render:()=>(0,o.jsxs)(`div`,{className:`flex flex-wrap gap-(--space-2xl)`,children:[(0,o.jsx)(i,{"aria-label":`One date`,today:s,defaultValue:`2026-12-16`,isDisabled:!0}),(0,o.jsx)(i,{range:!0,"aria-label":`Period`,today:s,defaultValue:{start:`2026-12-08`,end:`2026-12-24`},isDisabled:!0})]})},m={render:()=>(0,o.jsxs)(`div`,{"data-theme":`dark`,className:`flex w-fit flex-wrap gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)`,children:[(0,o.jsx)(i,{"aria-label":`One date`,today:s,defaultValue:`2026-12-16`}),(0,o.jsx)(i,{range:!0,"aria-label":`Period`,today:s,defaultValue:{start:`2026-12-08`,end:`2026-12-24`}})]})},h=[`Playground`,`Range`,`FullWidth`,`Limits`,`Disabled`,`Dark`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function RangeStory() {
    const [range, setRange] = useState<DateRange>({
      start: '2026-12-08',
      end: '2026-12-17'
    });
    return <div className="flex flex-col gap-(--space-md) font-ui text-body-sm text-content-neutral-text-default">
        <Calendar range aria-label="Period" today={today} value={range} onChange={setRange} />
        {range.start} … {range.end}
      </div>;
  }
}`,...u.parameters?.docs?.source},description:{story:"Figma `range=true`. Click a start and an end, or drag.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-[480px]">
      <Calendar isFullWidth aria-label="Visit date" today={today} defaultValue="2026-12-16" />
    </div>
}`,...d.parameters?.docs?.source},description:{story:`Days grow with the container.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:'{\n  render: () => <Calendar aria-label="Visit date" today={today} minValue="2026-12-07" maxValue="2026-12-31" isDateUnavailable={date => new Date(`${date}T00:00:00Z`).getUTCDay() === 0} />\n}',...f.parameters?.docs?.source},description:{story:`Only 7–31 December, no Sundays.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-(--space-2xl)">
      <Calendar aria-label="One date" today={today} defaultValue="2026-12-16" isDisabled />
      <Calendar range aria-label="Period" today={today} defaultValue={{
      start: '2026-12-08',
      end: '2026-12-24'
    }} isDisabled />
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div data-theme="dark" className="flex w-fit flex-wrap gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)">
      <Calendar aria-label="One date" today={today} defaultValue="2026-12-16" />
      <Calendar range aria-label="Period" today={today} defaultValue={{
      start: '2026-12-08',
      end: '2026-12-24'
    }} />
    </div>
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Dark,p as Disabled,d as FullWidth,f as Limits,l as Playground,u as Range,h as __namedExportsOrder,c as default};