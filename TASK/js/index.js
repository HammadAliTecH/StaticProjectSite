document.addEventListener('DOMContentLoaded', function() {
// index_1 PAGE JS
//Change button colors
var bu_colors = document.querySelectorAll('.op_button');
if(bu_colors.length > 0){
bu_colors.forEach(function(btn){
    if(btn.value === "4"){ 
        btn.style.backgroundColor = 'darkgray';
        btn.style.color = 'white';
        btn.style.fontWeight = 'bold';
    }
});
bu_colors.forEach(function(btn_c){
btn_c.addEventListener('click', function(){
bu_colors.forEach(function(btn){
            btn.style.backgroundColor = 'transparent';
            btn.style.color = 'black';
            btn.style.fontWeight = 'normal';
        });
        this.style.backgroundColor = 'darkgray';
        this.style.color = 'white';
        this.style.fontWeight = 'bold';
    });
});
//Change Pages Content
var button = document.querySelectorAll('button');
var animal_buttons = document.querySelectorAll('#animal_buttons');
var display_text = document.getElementById('display_text');
var display_pic = document.getElementById('display_image');
//Default Content
display_text.innerText='📍Welcome To Home Page';
display_pic.src='imges/welcome.png';
//User demand content
button.forEach(function(btn) {
btn.addEventListener('click', function() {
var value = this.value;
switch(value)
{
    // SHOW BAG
    case "1":
    display_text.innerText='🤑WOW! You found a Bag of Gold';
    display_pic.src='imges/gold.png';
    document.getElementById('other_pic').style.display='block';
    document.getElementById('option_2').style.display='none';
    break;
    // NESTED CHALLANGE
    case "2":
    document.getElementById('1').style.display='none';
    document.getElementById('3').style.display='none';
    document.getElementById('other_pic').style.display='none';
    document.getElementById('nested_option').style.display='block';
    display_text.innerText='🙂YOU CHOOSE A PET';
    document.getElementById('option_2').style.display='block';
    display_option_text = 'WHICH PET YOU WANT tO GET';
    animal_buttons.forEach(function(animal){
    animal.addEventListener('click' , function(){
    var value_1 = this.value;
    switch(value_1)
    {
      // SHOW DOG
      case "dog":
      document.getElementById('other_pic').style.display='block';
      display_text.innerText='🐶WOW! You found a DOG';
      display_pic.src='imges/dog.png';
      break;
      // SHOW CAT
      case 'cat':
         document.getElementById('other_pic').style.display='block';
      display_text.innerText='🐱WOW! You found a CAT';
      display_pic.src='imges/cat.png';
      break;
      case 'not_interested':
     document.getElementById('other_pic').style.display='block';
      display_text.innerText='😅He He Hamster come';
      display_pic.src='imges/hamster.png';
      break;
      // SHOW GHOST
      default:
      display_text.innerText='--------------------------';
      display_pic.src='......';
    }
    });
    });
    break;
    // SHOW GHOST 
    case "3":
    display_text.innerText='😯OH NO! A Ghost jumped out!';
    display_pic.src='imges/ghost.png';
    document.getElementById('other_pic').style.display='block';
    document.getElementById('option_2').style.display='none';
    break;
    // SHOW HOME
    case "4":
    document.getElementById('1').style.display='block';
    document.getElementById('3').style.display='block';
    document.getElementById('nested_option').style.display='none';
    display_text.innerText='📍Welcome To Home Page';
    display_pic.src='imges/welcome.png';
    document.getElementById('other_pic').style.display='block';
    document.getElementById('option_2').style.display='none';
    break;
    default:
    display_text.innerText='📍Welcome To Home Page';
    display_pic.src='imges/welcome.png';
    document.getElementById('other_pic').style.display='block';
    document.getElementById('option_2').style.display='none';
}
});
});
}
// index_2 PAGE JS
//SHOW MARKS RESULT
 var marks = document.getElementById("marks");
 var result = document.getElementById("show_result");
 marks.addEventListener('input',function(){
    var value_num = parseFloat(marks.value);
    if(value_num >= 90 && value_num <= 100)
    {
        result.innerText = "👨‍🎓A+";
    }
    else if(value_num >= 80 && value_num < 90)
    {
        result.innerText = "🙂A";
    }
    else if(value_num >= 70 && value_num < 80)
    {
        result.innerText = "😌B";
    }
    else if(value_num >= 60 && value_num < 70)
    {
        result.innerText = "🙄C";
    }
    else if(value_num >= 40 && value_num < 60)
    {
        result.innerText = "😐D";
    }
    else if(value_num <=40 && value_num >= 0)
    {
        result.innerText = "😵F";
    }
    else 
    {
        result.innerText = "Unknown User";
    }
 });
});