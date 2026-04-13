let txtOutput = document.getElementById('txtOutput');

function cleartxt()
{   
    txtOutput.value = '0';

}

function del(){
    txtOutput.value = txtOutput.value.slice(0, -1);
    if(txtOutput.value.length == 0){
        txtOutput.value = 0;
    }

}

function display(value) {

   if(value == 'sqr'){
        if(txtOutput.value != '0' && !txtOutput.value.includes('sqr') && !txtOutput.value.includes('cub') && !txtOutput.value.includes('√')){
        txtOutput.value = 'sqr('+txtOutput.value+')';
            }
    }else if(value == 'cub'){
        if(txtOutput.value != '0' && !txtOutput.value.includes('cub') && !txtOutput.value.includes('sqr') && !txtOutput.value.includes('√')){
        txtOutput.value = 'cub('+txtOutput.value+')';
            }
    } else if(value == '√'){
        if(txtOutput.value != '0' && !txtOutput.value.includes('cub') && !txtOutput.value.includes('sqr') && !txtOutput.value.includes('√')){
        txtOutput.value = '√'+txtOutput.value;
            }
    }
     else if(value == '1/x'){
        if(txtOutput.value != '0' && !txtOutput.value.includes('cub') && !txtOutput.value.includes('sqr') && !txtOutput.value.includes('√')){
        txtOutput.value = '1/'+txtOutput.value;
            }
    }
    else if ((txtOutput.value == '0' || txtOutput.value =='error' || txtOutput.value =='NaN') && value != 'neg') {
       if (value == '.'  && txtOutput.value == 0) {       
        txtOutput.value += value;
        
       } else {
        txtOutput.value = value;
       }        
    } else if(value == '.'){    
        if(!txtOutput.value.includes('.')){
            txtOutput.value += value;
        }
    } else if(value == 'neg'){ 
        if(Number(txtOutput.value) >0)
        {
            txtOutput.value = '-'+txtOutput.value;
        } else if (Number(txtOutput.value) < 0) {
            txtOutput.value = getNumber(txtOutput.value,1,false);
        }
    }
    else {         
        txtOutput.value += value;         
    } 
}

function calculate(){
try{
    if(txtOutput.value.includes('sqr'))
    {
        const calNum = eval(getNumber(txtOutput.value,4,true));        
        txtOutput.value = eval(calNum * calNum);

    } else if(txtOutput.value.includes('cub'))
    {
        const calNum = eval(getNumber(txtOutput.value,4,true));
        txtOutput.value = eval(calNum * calNum * calNum);

    } else if(txtOutput.value.includes('√'))
    {
        const calNum = eval(getNumber(txtOutput.value,1,false));
        txtOutput.value = Math.sqrt(calNum);

    } 
     else {
    txtOutput.value = eval(txtOutput.value);
    }
} catch (error){
    alert(error);
 txtOutput.value = 'error';
}
}

function getNumber(value, subLen, isBracket){

    let len = value.length;
    len = isBracket == true ? len-1 : len;
    const number = value.substring(subLen , len);
    return number;
}