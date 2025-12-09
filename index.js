function handleSubmit(e) {
e.preventDefault();


const Email=document.getElementById('email').value.trim();
const Password=document.getElementById('password').value.trim();
const ConfirmPassword=document.getElementById('confirm_password').value.trim();
    
    
    if(Email===""){
        alert("Email is required!");
        return
    }
    if(Password===""){
        alert("Password is required!");
        return
    }       
    if(ConfirmPassword===""){
        alert("Confirm Password is required!");
        return
    }



    if (Password !== ConfirmPassword) {
        alert("Passwords do not match!");
        return
    } 

    alert('Logged In Succesfully');
}

