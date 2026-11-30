"use strict"

let config = {
    type: Phaser.AUTO,
    width: 700,
    height: 650,
    render: {
        pixelArt: true
    },
    physics: {
        default: 'arcade', 
        arcade: {
            debug: true,
        }
    },
    scene: [ Start ]
};

let game = new Phaser.Game(config)

let cursors
let { height, width } = game.config
let centerX = game.config.width / 2
let centerY = game.config.height/ 2