import Phaser from "phaser";

export class GameScene extends Phaser.Scene {
    private player!: Phaser.Physics.Arcade.Sprite;

    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

    private trashGroup!: Phaser.Physics.Arcade.Group;

    private trashCollected = 0;

    private trashText!: Phaser.GameObjects.Text;

    constructor() {
        super("GameScene");
    }

    create() {

        this.cameras.main.setBackgroundColor("#A8E6CF");
        // Jugador
        this.player = this.physics.add.sprite(
            200,
            400,
            ""
        );

        this.player.setDisplaySize(50, 70);
        this.player.setTint(0x2E7D32);

        this.player.setBounce(0.1);
        this.player.setCollideWorldBounds(true);

        // Piso
        const ground = this.add.rectangle(
            640,
            680,
            2000,
            80,
            0x4caf50
        );

        const platform1 = this.add.rectangle(
            500,
            500,
            200,
            30,
            0x795548
        );

        this.physics.add.existing(
            platform1,
            true
        );

        const platform2 = this.add.rectangle(
            900,
            350,
            200,
            30,
            0x795548
        );

        this.physics.add.existing(
            platform2,
            true
        );

        this.physics.add.collider(
            this.player,
            platform1
        );

        this.physics.add.collider(
            this.player,
            platform2
        );

        this.physics.add.existing(ground, true);
        //Cesped
        this.add.rectangle(
            1000,
            630,
            2200,
            40,
            0x66BB6A
        );

        // Colisión con el piso
        this.physics.add.collider(
            this.player,
            ground
        );

        // Controles
        this.cursors =
            this.input.keyboard!.createCursorKeys();

        // Mundo más grande
        this.physics.world.setBounds(
            0,
            0,
            2000,
            1000
        );

        // Cámara
        this.cameras.main.setBounds(
            0,
            0,
            2000,
            1000
        );

        this.cameras.main.startFollow(
            this.player,
            true
        );

        //Grupo de basura
        this.trashGroup =
            this.physics.add.group();
        //Generar basura
        this.createTrash(
            400,
            600,
            0x2196F3
        );

        this.createTrash(
            700,
            450,
            0xFFC107
        );

        this.createTrash(
            1000,
            300,
            0x4CAF50
        );

        this.createTrash(
            1400,
            600,
            0x795548
        );
        //Contador
        this.trashText =
            this.add.text(
                20,
                20,
                "Basura: 0",
                {
                    fontSize: "24px",
                    color: "#000"
                }
            );

        //Fijar HUD a la cámara
        this.trashText.setScrollFactor(0);

        //Detectar recolección
        this.physics.add.overlap(
            this.player,
            this.trashGroup,
            (_, trash) => {

                trash.destroy();

                this.trashCollected++;

                this.trashText.setText(
                    `Basura: ${this.trashCollected}`
                );

            }
        );

        //Agregar árboles decorativos
        this.add.circle(
            300,
            550,
            40,
            0x2E7D32
        );

        this.add.circle(
            1200,
            550,
            40,
            0x2E7D32
        );

        this.add.circle(
            1700,
            550,
            40,
            0x2E7D32
        );

    }

    //Funcion de generar basura
    private createTrash(
        x: number,
        y: number,
        color: number
    ) {

        const trash =
            this.add.circle(
                x,
                y,
                12,
                color
            );

        this.physics.add.existing(trash);

        this.trashGroup.add(trash);

    }



    update() {
        const speed = 250;

        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-speed);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(speed);
        } else {
            this.player.setVelocityX(0);
        }

        if (
            this.cursors.up.isDown &&
            this.player.body?.touching.down
        ) {
            this.player.setVelocityY(-500);
        }
    }
}