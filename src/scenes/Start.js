class Start extends Phaser.Scene{

    preload(){
        this.load.image('fly', 'assets/fly.png');
        this.load.image('player', 'assets/cooks.png');
        this.load.image('swatter', 'assets/swat.png');
        this.load.image('burger', 'assets/burger.png');
    }

    create(){
        this.flies = this.physics.add.group();
        
        // creating player at the bottom center of the screen
        this.player = this.physics.add.sprite(
            this.scale.width / 2,
            this.scale.height - 50,
            'player'
        );
        this.player.setScale(0.3);

        //create burgers at the bottom of the screen
        this.burgers = this.physics.add.group();
        for (let i = 0; i < 3; i++) {
            let burger = this.burgers.create(100 + (i * 250), this.scale.height - 20, 'burger'
        );
        burger.setImmovable(true);
        burger.body.allowGravity = false;
        }



        // Prevent player from leaving the screen
        this.player.setCollideWorldBounds(true);

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();

        // Group for projectiles
        this.swatters = this.physics.add.group();

        //detect collision between flies and swatters
        this.physics.add.overlap(
            this.flies,
            this.swatters,
            this.hitFly,
            null,
            this
        );

        //detect collision between flies and burgers
        this.physics.add.overlap(
            this.flies,
            this.burgers,
            this.hitFly,
            null,
            this
        );


        // Spacebar shooting control
        this.shootKey = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.SPACE
        );

        //time between fly spawning
        this.time.addEvent({
            delay: 700,
            callback: this.spawnFly,
            callbackScope: this,
            loop: true
        });
        
    }

    update(){
        // Player movement
        this.player.setVelocityX(0);

        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-250);
        }
        else if (this.cursors.right.isDown) {
            this.player.setVelocityX(250);
        }

        // Shoot when spacebar is pressed
        if (Phaser.Input.Keyboard.JustDown(this.shootKey)) {
            this.shoot();
        }

        //removes fly after reaches end of the screen
        this.flies.children.each((fly) => {
            if (fly.y > this.scale.height + 20) {
                fly.destroy();
            }
        });

        // Remove swatters after they leave the screen
        this.swatters.children.each((swatter) => {
            if (swatter.y < -20) {
                swatter.destroy();
            }
        });
    
    }

    spawnFly() {
        let x = Phaser.Math.Between(0, this.scale.width);
        let fly = this.flies.create(x, -20, 'fly');
        fly.setVelocityY(150);
        fly.setScale(0.025);
    }

    shoot() {
    let swatter = this.swatters.create(
        this.player.x,
        this.player.y - 20,
        'swatter'
    );

    swatter.setVelocityY( -400);
    swatter.setScale(0.040);
    }
    hitFly(fly, swatter){
        fly.destroy();
        swatter.destroy();
    }
    flyHitBurger(fly, burger){
        burger.destroy();
        fly.destroy();
    }
}