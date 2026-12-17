import Rectangle = require("Rectangle");
import ScreenInfo = require("ScreenInfo");
import { direction } from "./Direction";

class BaseObject {

    private readonly hitOffsetX = 10;
    private readonly hitW = 64;
    private readonly hitH = 64;

    private velocityX = -120;
    private velocityY = 90;
    private dt = 0.016;
    private screen;

    protected m_texture: HTMLCanvasElement;
    protected m_walls: Array<Rectangle> = [];
    protected m_edibleWalls: Array<Rectangle> = [];
    protected m_x: number;
    protected m_y: number;
    protected m_width: number;
    protected m_height: number;
    protected m_frame: number;
    protected m_offsetX: number;
    protected m_offsetY: number;
    protected m_animTimer: number;
    protected m_charlieX: number = 0;
    protected m_charlieY: number = 0;
    protected m_speedX: number = 1.0;
    protected m_speedY: number = 1.0;
    protected m_wide: number = 64;
    protected m_high: number = 69;
    protected m_direction: direction = direction.FACE_RIGHT;
    protected m_debug: boolean = false;
    protected m_name: string;
    protected m_screen: ScreenInfo;

    constructor(
        texture: HTMLCanvasElement,
        screenInfo: ScreenInfo
    ) {
        this.m_texture = texture;
        this.m_screen = screenInfo;
        this.m_x = 0;
        this.m_y = 0;
        this.m_width = 0;
        this.m_height = 0;
        this.m_frame = 0;
        this.m_offsetX = 0;
        this.m_offsetY = 0;
        this.m_animTimer = 0;
        this.m_name = "";
        this.screen = new Rectangle(0, 0, 800, 500 - this.m_height);
    }

    public Reset(): void {
        this.m_x = 400;
        this.m_y = 50;
    }

    protected CollisionChecks(){
        // ---- Horizontal ----
        this.m_x += this.velocityX * this.dt;
        for (const wall of this.m_walls) {
            if (!this.ColliderBox.Intersects(wall)) continue;
            // console.log('before', this.m_x, this.m_y,
            //     'wall', wall.left, wall.right, wall.top, wall.bottom);
            if (this.velocityX > 0) {
                // moving right, hit wall's left side
                this.m_x = wall.left - this.hitW - this.hitOffsetX;
                this.velocityX = -Math.abs(this.velocityX);
            } else {
                // moving left, hit wall's right side
                this.m_x = wall.right - this.hitOffsetX;
                this.velocityX = Math.abs(this.velocityX);
            }
            // console.log('after', this.m_x);
        }

        // ---- Vertical ----
        this.m_y += this.velocityY * this.dt;
        for (const wall of this.m_walls) {
            if (!this.ColliderBox.Intersects(wall)) continue;

            if (this.velocityY > 0) {
                // moving down, hit top of obstacle
                this.m_y = wall.top - this.hitH;
                this.velocityY = -Math.abs(this.velocityY);
            } else {
                // moving up, hit underside of obstacle
                this.m_y = wall.bottom;
                this.velocityY = Math.abs(this.velocityY);
            }
        }

        // ---- Screen bounds ----
        if (this.m_y < this.screen.top) {
            this.m_y = this.screen.top;
            this.velocityY = Math.abs(this.velocityY);
        } else if (this.m_y + this.hitH > this.screen.bottom) {
            this.m_y = this.screen.bottom - this.hitH;
            this.velocityY = -Math.abs(this.velocityY);
        }

        if (this.m_x + this.hitOffsetX < this.screen.left) {
            this.m_x = this.screen.left - this.hitOffsetX;
            this.velocityX = Math.abs(this.velocityX);
        } else if (this.m_x + this.hitOffsetX + this.hitW > this.screen.right) {
            this.m_x = this.screen.right - this.hitOffsetX - this.hitW;
            this.velocityX = -Math.abs(this.velocityX);
        }

        // // Keep the public rectangle in sync for drawing / other code
        // this.m_rectangle = this.hitbox;
    }


    public Draw(ctx: CanvasRenderingContext2D): void { /* TODO document why this method 'Update' is empty */ }

    protected DrawDebugRectangle(ctx: CanvasRenderingContext2D): void {
        if (this.m_debug) {
            ctx.lineWidth = 1;
            ctx.strokeStyle = "green";
            ctx.rect(this.BoundingRectangle.left, this.BoundingRectangle.top, this.BoundingRectangle.Width, this.BoundingRectangle.Height);
            ctx.stroke();
        }
    }

    public set Debug(value: boolean) { this.m_debug = value; }
    public get X(): number { return this.m_x; }
    public set CharlieX(value: number) { this.m_charlieX = value; }
    public get Y(): number { return this.m_y; }
    public set CharlieY(value: number) { this.m_charlieY = value; }
    public set EdibleWalls(value: Array<Rectangle>) { this.m_edibleWalls = value; }
    public get BoundingRectangle(): Rectangle {
        return new Rectangle(this.m_x + 10, this.m_y, this.m_width, this.m_height, this.m_name);
    }
    protected get ColliderBox(): Rectangle {
        return new Rectangle(this.m_x + this.hitOffsetX, this.m_y, this.hitW, this.hitH, this.m_name);
    }
}

export = BaseObject;