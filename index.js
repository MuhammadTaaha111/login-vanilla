function handleSubmit(e)
{
    e.preventDefault();

    let Email=document.getElementById("email").value.trim();
    let Password=document.getElementById("password").value.trim();
    console.log("Email"+Email);

    if(Email === "")
    {
        alert("Enter email please !");
        return
    }
    if(Password === "")
    {
        alert("Enter Password please !");
        return
    }

    if(Password.length<6)
    {
        alert("Create with a new password");
        return
    }

    alert("Account Created Successfully !");
}