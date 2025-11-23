///<reference types="../@types/jquery" />;

$('.fa-list').on('click' , function(){
  $('.side-bar').animate({width:'toggle'} , 500)
  $('.side-bar').removeClass('d-none')
})
  
$('.fa-xmark').on('click'  ,function(){
    $('.side-bar').animate({width:'toggle'} , 500 )

})