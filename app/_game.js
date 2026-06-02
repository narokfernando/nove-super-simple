var game = {
    "collection":{},
    "url":{
        "world":"outland",
        "region":"greenwoods",
        "scene":"entry",
        "step":"s2"
    },
    "settings":{
        "theme":"light",
        "sound":"off",
        "t":400
    }
}

function loadGame(){
    let raw = localStorage.getItem('game');
    if(raw){
        game = JSON.parse(raw);
    } else {
        save('game',game);
    }
}
loadGame();
    