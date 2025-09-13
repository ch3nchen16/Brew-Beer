function message(){
    var firstname =document.getElementById('firstname');
    var surname =document.getElementById('surname');
    var dob  =document.getElementById('dob');
    var people=document.getElementById('people');
    var date=document.getElementById('date');
    var email=document.getElementById('email');
    var phone=document.getElementById('phone');
    var card=document.getElementById('card');
    var expire=document.getElementById('expire');
    var cvv=document.getElementById('cvv');
    const success =document.getElementById('success');
    const fail =document.getElementById('fail');

    if (firstname.value === '' || surname.value=== '' || dob.value === '' || people.value === '' || date.value === '' || email.value === '' || phone.value === '' || card.value === '' || expire.value === '' || cvv.value === '' ){
        fail.style.display = 'block';
        success.style.display = 'none';
    }

    else{
    setTimeout(() => {
        firstname.value = '';
        surname.value = '';
        dob.value = '';
        people.value = '';
        date.value = '';
        email.value = '';
        phone.value = '';
        card.value = '';
        expire.value = '';
        cvv.value = '';
        success.style.display = 'block';
        fail.style.display= 'none'

    }, 2000);

    
    }

    


} 
     
function message(){
    var firstname =document.getElementById('firstname');
    var email=document.getElementById('email');
    var subject=document.getElementById('subject');
    var description=document.getElementById('description');
    const success =document.getElementById('success');
    const fail =document.getElementById('fail');

    if (firstname.value === '' || email.value === '' || subject.value === '' || description.value === '' ){
        fail.style.display = 'block';
        success.style.display = 'none';
    }

    else{
    setTimeout(() => {
        firstname.value = '';
        email.value = '';
        subject.value = '';
        description.value = '';
        success.style.display = 'block';
        fail.style.display= 'none'

    }, 2000);

    
    }

    


} 

