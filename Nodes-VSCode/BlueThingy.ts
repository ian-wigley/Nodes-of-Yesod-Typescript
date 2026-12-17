import NonDirectionalEnemy = require("NonDirectionalEnemy");
import Rectangle = require("Rectangle");
import ScreenInfo = require("ScreenInfo");

class BlueThingy extends NonDirectionalEnemy {

    constructor(
        x: number,
        y: number,
        speed: number,
        gameSprites: HTMLCanvasElement,
        wall: Array<Rectangle>,
        screenInfo: ScreenInfo
    ) {
        super(x, y, speed, gameSprites, wall, screenInfo);
        this.m_name = "BlueThingy";
        this.m_offsetX = 0;
        this.m_offsetY = 21 * this.m_high;
        this.m_width = 34;
        this.m_height = this.m_high;
    }

    public Update(): void {
        this.m_animTimer += 0.1;
        this.m_offsetX = this.m_frame * this.m_wide;
        if (this.m_animTimer > 0.4) {
            this.m_frame = (this.m_frame + 1) % 7;
            this.m_animTimer = 0;
        }
        this.CollisionChecks();
        this.m_rectangle = this.ColliderBox;
    }
}

export = BlueThingy;