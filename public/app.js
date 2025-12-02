document.getElementById("signupForm").addEventListener("submit", async(e)=>{
  e.preventDefault();
  const formData = new FormData(e.target);
  const res = await fetch("/api/signup",{method:"POST",body:formData});
  const data = await res.json();
  alert(JSON.stringify(data));
});