

function grade_converter(){
max = document.getElementById("collect").value;
max = Number(max);
if(max<0){
    document.getElementById("graderesult").innerText="invalid";
    document.getElementById("comment").innerText = "comment";
}
else if(max<30){
    document.getElementById("graderesult").innerText=" E";
    document.getElementById("comment").innerText = "you have really failed,try to work hard and smart"
}
else if(max<35){
    document.getElementById("graderesult").innerText="D-";
    document.getElementById("comment").innerText = "you are far far behind ,work hard and smart"
}
else if(max<40){
    document.getElementById("graderesult").innerText="D";
    document.getElementById("comment").innerText = "you are far behind ,work hard and smart"
}
else if(max<45){
    document.getElementById("graderesult").innerText="D+";
    document.getElementById("comment").innerText = "you are far behind ,but still you can improve"
}
else if(max<50){
    document.getElementById("graderesult").innerText="C-";
    document.getElementById("comment").innerText = "you are far far behind ,work hard and smart"
}
else if(max<55){
    document.getElementById("graderesult").innerText="C";
    document.getElementById("comment").innerText = "you are behind, keep improving"
}
else if(max<60){
    document.getElementById("graderesult").innerText="C+";
    document.getElementById("comment").innerText = "average performance, you can do better"
}
else if(max<65){
    document.getElementById("graderesult").innerText="B-";
    document.getElementById("comment").innerText = "good effort, aim higher"
}
else if(max<70){
    document.getElementById("graderesult").innerText="B";
    document.getElementById("comment").innerText = "well done, keep it up"
}
else if(max<75){
    document.getElementById("graderesult").innerText="B+";
    document.getElementById("comment").innerText = "very good, almost excellent"
}
else if(max<80){
    document.getElementById("graderesult").innerText="A-";
    document.getElementById("comment").innerText = "great job, just a bit more for excellence";
}
else if(max<=100){
    document.getElementById("graderesult").innerText="A";
    document.getElementById("comment").innerText = "excellent work!"
}
else{
    document.getElementById("graderesult").innerText="invalid";
    document.getElementById("comment").innerText = "comment";
}
}