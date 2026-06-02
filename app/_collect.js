var items = document.querySelectorAll(".hero");

items.forEach(function(hero){
    let id = hero.getAttribute("id");

    let checktype = game.collection.hero;
    if(checktype){

        let checkid = game.collection.hero[id];
        if (checkid) {
            hero.remove();
        }    
    }
    
});





var list = document.querySelectorAll(".hero");

list.forEach(function(hero){
    hero.addEventListener("click",function(){
    	let id = hero.getAttribute("id");
        collect(id,"hero");
    });
});


function collect(id,type){

    let t = game.collection[type];
    if(!t){
        game.collection[type] = {};
    }

    game.collection[type][id] = {};

    //save
    save("game",game);
    
    //remove
    document.querySelector("#"+id).remove();

}