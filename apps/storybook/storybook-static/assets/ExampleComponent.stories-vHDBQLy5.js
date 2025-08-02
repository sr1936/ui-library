import{j as x}from"./jsx-runtime-CDt2p4po.js";import"./index-GiUgBvb1.js";const g=({text:d})=>x.jsx("div",{style:{padding:"20px",fontSize:"16px",fontFamily:"Arial, sans-serif"},children:d}),f={title:"Example/ExampleComponent",component:g,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{text:{control:"text",description:"The text to display in the component"}}},e={args:{text:"Hello, Storybook!"}},t={args:{text:"This is a longer text to demonstrate how the component handles different content lengths."}},o={args:{text:"🎉 Hello, World! 🚀"}};var r,s,n;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    text: 'Hello, Storybook!'
  }
}`,...(n=(s=e.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};var a,c,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    text: 'This is a longer text to demonstrate how the component handles different content lengths.'
  }
}`,...(i=(c=t.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var m,p,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    text: '🎉 Hello, World! 🚀'
  }
}`,...(l=(p=o.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};const y=["Primary","WithLongText","WithEmoji"];export{e as Primary,o as WithEmoji,t as WithLongText,y as __namedExportsOrder,f as default};
