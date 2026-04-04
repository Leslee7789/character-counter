const wordCounter = document.getElementById('wordCounter');
const Totalwords = document.getElementById('Totalwords');
const TotalCharWithSpace = document.getElementById('TotalCharWithSpace');
const TotalCharWithoutSpace = document.getElementById('TotalCharWithoutSpace');
const TotalSpecialChar = document.getElementById('TotalSpecialChar');
const TotalReadTime = document.getElementById('TotalReadTime');

wordCounter.addEventListener('keyup', function(e){
 let countValue = e.target.value;
  Totalwords.innerText = getTotalwords(countValue);
    TotalCharWithSpace.innerText = getTotalCharWithSpace(countValue);
    TotalCharWithoutSpace.innerText = getTotalCharWithoutSpace(countValue);
    TotalSpecialChar.innerText = getTotalSpecialChar(countValue);
    TotalReadTime.innerText = getTotalReadTime(countValue);
});

function getTotalwords(text){
if (text.trim()==='') return 0;
 return text.trim().split(/\s+/).length;
}

function getTotalCharWithSpace(text){
return text.length;
}

function getTotalCharWithoutSpace(){
    return text.replace(/\s/g, '').length;
}


function getTotalSpecialChar(text) {
    return (text.match(/[^a-zA-Z0-9\s]/g) || []).length;
}

function getTotalReadTime(text) {
    let words = getTotalWords(text);
    return Math.ceil(words / 200) + ' min read';
}