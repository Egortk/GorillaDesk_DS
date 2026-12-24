import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{r as n,t as r}from"./CalendarPanel-SfqPXwrz.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a=`2026-12-22`,o={title:`Components/CalendarPanel`,component:r,parameters:{layout:`padded`},args:{"aria-label":`Period`,today:a,range:!0,defaultValue:{start:`2026-11-23`,end:`2026-12-22`}}},s={},c={args:{rangePresetList:!1}},l={args:{secondCalendar:!1}},u={args:{defaultValue:{start:`2026-10-01`,end:`2026-12-31`},rangePresetList:[{label:`Q3`,start:`2026-07-01`,end:`2026-09-30`},{label:`Q4`,start:`2026-10-01`,end:`2026-12-31`}]}},d={args:{minValue:`2026-11-01`,maxValue:a}},f={render:e=>(0,i.jsx)(`div`,{"data-theme":`dark`,className:`w-fit bg-environment-surface-default`,children:(0,i.jsx)(r,{...e})})},p=[`Playground`,`WithoutPresets`,`OneMonth`,`OwnPresets`,`Limits`,`Dark`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Figma default: ready-made ranges and two months.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    rangePresetList: false
  }
}`,...c.parameters?.docs?.source},description:{story:"Figma `rangePresetList=false`.",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    secondCalendar: false
  }
}`,...l.parameters?.docs?.source},description:{story:"Figma `secondCalendar=false`.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: {
      start: '2026-10-01',
      end: '2026-12-31'
    },
    rangePresetList: [{
      label: 'Q3',
      start: '2026-07-01',
      end: '2026-09-30'
    }, {
      label: 'Q4',
      start: '2026-10-01',
      end: '2026-12-31'
    }]
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    minValue: '2026-11-01',
    maxValue: today
  }
}`,...d.parameters?.docs?.source},description:{story:`Ranges that go past the limits cannot be chosen.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <div data-theme="dark" className="w-fit bg-environment-surface-default">
      <CalendarPanel {...args} />
    </div>
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Dark,d as Limits,l as OneMonth,u as OwnPresets,s as Playground,c as WithoutPresets,p as __namedExportsOrder,o as default};