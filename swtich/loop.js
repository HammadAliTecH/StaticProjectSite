
var button = document.querySelectorAll('button');
var animal_buttons = document.querySelectorAll('.animal_buttons');
var display_text = document.getElementById('display_text');
var display_pic = document.getElementById('display_image');

button.forEach(function(btn) {
btn.addEventListener('click', function() {
var value = this.value;
switch(value)
{
    // SHOW BAG
    case "1":
    display_text.innerText='WOW! You found a Bag of Gold';
    display_pic.src='......';
    break;
    // NESTED CHALLANGE
    case "2":
    display_text.innerText='YOU CHOOSE A PET';
    display_pic.src='......';
    display_option_text = 'WHICH PET YOU WANT tO GET';
    dog_bu.style.display=  'block';
    cat_bu.style.display=  'block';
    animal_buttons.forEach(function(animal){
    animal.addEventListener('click' , function(){
    var value_1 = this.value;
    switch(value_1)
    {
      // SHOW DOG
      case 'dog':
      display_text.innerText='WOW! You found a Bag of Gold';
      display_pic.src='......';
      break;
      // SHOW CAT
      case 'cat':
      display_text.innerText='WOW! You found a Bag of Gold';
      display_pic.src='......';
      break;
      // SHOW GHOST
      default:
      display_text.innerText='WOW! You found a Bag of Gold';
      display_pic.src='......';
    }
    });
    });
    break;
    // SHOW GHOST 
    case "3":
    display_text.innerText='WOW! You found a Bag of Gold';
    display_pic.src='......';
    break;
}
});



});