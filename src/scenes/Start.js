class Start extends Phaser.Scene{

    preload(){
        this.load.image('fly', 'assets/fly.png');
    }

    create(){
        this.flies = this.physics.add.group();
        
        //time between fly spawning
        this.time.addEvent({
            delay: 700,
            callback: this.spawnFly,
            callbackScope: this,
            loop: true
        });
    }

    update(){
        //removes fly after reaches end of the screen
        this.flies.children.each((fly) => {
            if (fly.y > this.scale.height + 20) {
                fly.destroy();
            }
        });
    }

    spawnFly() {
        let x = Phaser.Math.Between(0, this.scale.width);
        let fly = this.flies.create(x, -20, 'fly');
        fly.setVelocityY(150);
        fly.setScale(0.2);
    }
}