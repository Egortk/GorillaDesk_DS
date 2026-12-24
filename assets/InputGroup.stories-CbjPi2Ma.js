import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,r}from"./ListBoxItem-CkkcTRIa.js";import{n as i,r as a}from"./Input-Co-N9fFJ.js";import{i as o,r as s}from"./InputGroup-1FLTGO3F.js";import{i as c,n as l,r as u,t as d}from"./PhoneInput-CZrGH0O6.js";import{n as f,t as p}from"./Select-DBeu9auN.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{c(),a(),r(),l(),f(),o(),m=t(),h={title:`Components/InputGroup`,component:s,parameters:{layout:`padded`},args:{children:null}},g={render:()=>(0,m.jsx)(`div`,{className:`w-80`,children:(0,m.jsxs)(s,{"aria-label":`Name`,children:[(0,m.jsx)(i,{variant:`inline`,"aria-label":`First name`,placeholder:`Placeholder`}),(0,m.jsx)(i,{variant:`inline`,"aria-label":`Middle name`,placeholder:`Placeholder`}),(0,m.jsx)(i,{variant:`inline`,"aria-label":`Last name`,placeholder:`Placeholder`})]})})},_={render:()=>(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-(--space-xl)`,children:[(0,m.jsxs)(s,{"aria-label":`Amount`,children:[(0,m.jsx)(i,{variant:`inline`,"aria-label":`Amount`,defaultValue:`12,5`,isInvalid:!0}),(0,m.jsxs)(p,{variant:`inline`,"aria-label":`Currency`,defaultValue:`usd`,children:[(0,m.jsx)(n,{id:`usd`,children:`USD`}),(0,m.jsx)(n,{id:`eur`,children:`EUR`})]})]}),(0,m.jsxs)(s,{"aria-label":`Price`,children:[(0,m.jsxs)(p,{variant:`inline`,"aria-label":`Currency`,defaultValue:`usd`,children:[(0,m.jsx)(n,{id:`usd`,children:`USD`}),(0,m.jsx)(n,{id:`eur`,children:`EUR`})]}),(0,m.jsx)(i,{variant:`inline`,"aria-label":`Price`,defaultValue:`120`})]})]})},v={render:()=>(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-(--space-xl)`,children:[(0,m.jsx)(u,{}),(0,m.jsx)(u,{defaultValue:{street1:`1200 Main St`,city:`Austin`,state:`TX`,zip:`7870`},invalidFields:[`zip`]}),(0,m.jsx)(u,{label:`Service address`,errorMessage:`Enter a 5-digit zip`,defaultValue:{zip:`7870`},invalidFields:[`zip`]})]})},y={render:()=>(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-(--space-xl)`,children:[(0,m.jsx)(d,{}),(0,m.jsx)(d,{defaultValue:`5125550147`,defaultType:`Work`}),(0,m.jsx)(d,{label:`Phone`,isRequired:!0,description:`US numbers only`})]})},b=[`Playground`,`Mixed`,`Address`,`Phone`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">
      <InputGroup aria-label="Name">
        <Input variant="inline" aria-label="First name" placeholder="Placeholder" />
        <Input variant="inline" aria-label="Middle name" placeholder="Placeholder" />
        <Input variant="inline" aria-label="Last name" placeholder="Placeholder" />
      </InputGroup>
    </div>
}`,...g.parameters?.docs?.source},description:{story:`Figma Group Input: three inline fields with shared borders, outer corners only.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-80 flex-col gap-(--space-xl)">
      <InputGroup aria-label="Amount">
        <Input variant="inline" aria-label="Amount" defaultValue="12,5" isInvalid />
        <Select variant="inline" aria-label="Currency" defaultValue="usd">
          <ListBoxItem id="usd">USD</ListBoxItem>
          <ListBoxItem id="eur">EUR</ListBoxItem>
        </Select>
      </InputGroup>
      <InputGroup aria-label="Price">
        <Select variant="inline" aria-label="Currency" defaultValue="usd">
          <ListBoxItem id="usd">USD</ListBoxItem>
          <ListBoxItem id="eur">EUR</ListBoxItem>
        </Select>
        <Input variant="inline" aria-label="Price" defaultValue="120" />
      </InputGroup>
    </div>
}`,..._.parameters?.docs?.source},description:{story:`An invalid item and an item with a Select: the invalid one sits above its neighbours.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-80 flex-col gap-(--space-xl)">
      <AddressInput />
      <AddressInput defaultValue={{
      street1: '1200 Main St',
      city: 'Austin',
      state: 'TX',
      zip: '7870'
    }} invalidFields={['zip']} />
      <AddressInput label="Service address" errorMessage="Enter a 5-digit zip" defaultValue={{
      zip: '7870'
    }} invalidFields={['zip']} />
    </div>
}`,...v.parameters?.docs?.source},description:{story:`Figma Address.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-80 flex-col gap-(--space-xl)">
      <PhoneInput />
      <PhoneInput defaultValue="5125550147" defaultType="Work" />
      <PhoneInput label="Phone" isRequired description="US numbers only" />
    </div>
}`,...y.parameters?.docs?.source},description:{story:`Figma Phone Number.`,...y.parameters?.docs?.description}}}})))()}x();export{v as Address,_ as Mixed,y as Phone,g as Playground,b as __namedExportsOrder,h as default};