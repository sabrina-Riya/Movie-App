let v=[];
const text=document.querySelector('#text');
const button=document.querySelector('#search');
const result=document.querySelector('#res');
const dis=document.querySelector('#err');
button.addEventListener(('click'),function(e){
  const store=text.value;
  v.push(store);
  text.value="";
  console.log(v);
  const url=`https://www.omdbapi.com/?apiKey=99111f50&t=${store}`;
  const fet= async ()=>{
    const response=await fetch(url);
    if (response.status!=200){
      console.log('Couldnot find The Movie');

    }
    const t=await response.json();
    if(t.response==='false'){
      throw new Error('couldnot fetch');
    } 
    return t;
  }
  fet().then((resolve)=>{
    //console.log('logged data',resolve);
    result.innerHTML='';
    dis.textContent='';
    const st1=document.createElement('h1');
    st1.textContent=`${resolve.Title}`;
    result.appendChild(st1);
    const st2=document.createElement('p');
    st2.textContent=`Year:${resolve.Year}`;
    result.appendChild(st2);
    st3=document.createElement('img');
    st3.src=resolve.Poster;
    st3.alt=resolve.Title;
    result.appendChild(st3);
  }).catch((err)=>{
    dis.textContent=err.message;
    //console.log('error',err);
    result.innerHTML='';
    console.log('error',err);
  })


})