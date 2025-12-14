const nompr=document.body.querySelector("#nomprd");
const quantiteprd=document.body.querySelector("#qtprd");
const btnajt=document.body.querySelector("#btnajouter");
const ulprd=document.body.querySelector("#ulprd");
const msg=document.body.querySelector("#msgvide");
const total=document.body.querySelector("#totalprd");
let count=0;
btnajt.addEventListener("click",function ajouter(){
    if (nompr.value==""){
        alert("veuillez entrer un produit");
    }
    else{
        const qp=quantiteprd.value;
        count=+count+(+qp);
        total.innerHTML=count;
        msg.innerHTML="";
        const liprd=document.createElement("li");
        liprd.textContent=nompr.value;
        const btplus=document.createElement("button");
        btplus.textContent="+";
        const btmoin=document.createElement("button");
         btmoin.textContent="-";
        const btsupp=document.createElement("button");
         btsupp.textContent="x";
         const modifq=document.createElement("input");
         modifq.type = "text";
         modifq.value=quantiteprd.value;
          btplus.addEventListener("click",function plus(){
          modifq.value = +modifq.value + 1;
          count++;
          total.textContent=count;
        })
          btmoin.addEventListener("click",function moin(){
            if(+modifq.value>1){
           modifq.value = +modifq.value - 1;
          count--;
          total.textContent=count;
        }
        })
         btsupp.addEventListener("click",function supprime(){
           liprd.remove();
           count= +count-(+modifq.value);
           total.textContent=count;
        })

        liprd.appendChild(btplus);
        liprd.appendChild(btmoin);
        liprd.appendChild(btsupp);
        liprd.appendChild(modifq);
        ulprd.appendChild(liprd);
  
    }
   
})