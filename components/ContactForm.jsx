import {useState} from 'react';
import {profile} from '../data/content';
const empty={name:'',email:'',subject:'',message:''};
export default function ContactForm(){
  const [v,setV]=useState(empty),[status,setStatus]=useState({});
  const submit=e=>{
    e.preventDefault();
    if(Object.values(v).some(x=>!x.trim())) return setStatus({bad:true,text:'Fill in all four fields.'});
    if(!/^\S+@\S+\.\S+$/.test(v.email)) return setStatus({bad:true,text:'Enter a valid email address.'});
    // No backend yet: hand the message to the visitor's email app.
    location.href=`mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n${v.name} (${v.email})`)}`;
    setStatus({text:`Press send in your email app to finish. If nothing opened, write to ${profile.email}.`});
  };
  const field=(k,Tag='input')=><label className={k==='message'||k==='subject'?'full':''}>{k[0].toUpperCase()+k.slice(1)}
    <Tag value={v[k]} rows={Tag==='textarea'?5:undefined} onChange={e=>setV({...v,[k]:e.target.value})}/></label>;
  return <form className="form" onSubmit={submit} noValidate>
    {field('name')}{field('email')}{field('subject')}{field('message','textarea')}
    <button className="btn">Send message</button>
    <p role="status" className={status.bad?'full bad':'full'}>{status.text}</p>
  </form>;
}
