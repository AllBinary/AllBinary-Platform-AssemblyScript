/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.animation.image
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import org.allbinary.animation.AnimationBehavior

@global export class AdjustedImageAnimation extends ImageAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.AdjustedImageAnimation";
    }
    dx: i32 = 0;
    dy: i32 = 0;

    jfields_AdjustedImageAnimation(): void {
    this.dx = 0;
    this.dy = 0;
    }
    

    jinit_AdjustedImageAnimation_4(image: Image | null, dx: i32, dy: i32, animationBehavior: AnimationBehavior | null): AdjustedImageAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_ImageAnimation_2(image, animationBehavior);
        this.jfields_AdjustedImageAnimation();
        this.init(dx, dy); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        this.setDx(dx); if (JThrowable.pending !== null) return;
        this.setDy(dy); if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        super.paintXY(graphics, x + this.dx, y + this.dy); if (JThrowable.pending !== null) return;
    }
    

    setDx(dx: i32): void {
        if (JThrowable.pending !== null) return;
        this.dx = dx;
    }
    

    getDx(): i32 {
        return this.dx;
    }
    

    setDy(dy: i32): void {
        if (JThrowable.pending !== null) return;
        this.dy = dy;
    }
    

    getDy(): i32 {
        return this.dy;
    }
}

