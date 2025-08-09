scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
let mySprite = sprites.create(img`
    . . . . . c c c f f f . . . 
    . . . f f 5 5 5 5 5 5 f f . 
    . . f 5 5 5 5 5 5 5 5 5 f . 
    . c 5 5 5 5 5 5 5 5 5 5 5 f 
    . c 5 5 5 5 5 5 5 d b 5 5 f 
    f 5 5 5 5 5 5 5 b 4 4 d 5 f 
    f 5 5 5 5 5 c c 4 4 4 b 5 f 
    f b 5 5 5 b c b c 4 4 f f f 
    c b b b b b e 1 c d d f f . 
    c b b b b f 4 d d d d f . . 
    . c b b 4 e e e 4 4 4 f . . 
    . . f f 4 d d e 9 9 9 f . . 
    . . . f e d d e 9 9 9 f . . 
    . . . f b e e b 3 b 3 3 f . 
    . . . f f b 3 b 3 b 3 f f . 
    . . . . . f f b b f f . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 100)
scene.cameraFollowSprite(mySprite)
tiles.setCurrentTilemap(tilemap`level1`)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 7))
