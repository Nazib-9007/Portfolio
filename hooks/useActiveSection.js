import {useEffect,useState} from 'react';
export default function useActiveSection(ids){
  const [active,setActive]=useState(ids[0]);
  useEffect(()=>{
    const onScroll=()=>{
      const end=window.innerHeight+window.scrollY>=document.body.scrollHeight-2;
      setActive(end?ids.at(-1):ids.filter(id=>document.getElementById(id)?.getBoundingClientRect().top<=140).at(-1)||ids[0]);
    };
    onScroll();window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>window.removeEventListener('scroll',onScroll);
  },[ids]);
  return active;
}
