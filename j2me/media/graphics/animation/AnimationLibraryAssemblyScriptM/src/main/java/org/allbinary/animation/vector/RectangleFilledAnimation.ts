/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.animation.vector
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.ColorCompositeInterface

@global export class RectangleFilledAnimation extends Animation implements ColorCompositeInterface {

    jclassName(): string {
        return "org.allbinary.animation.vector.RectangleFilledAnimation";
    }
    widthP: i32 = 0;
    heightP: i32 = 0;

    jfields_RectangleFilledAnimation(): void {
    
    
    }
    

    jinit_RectangleFilledAnimation_3(width: i32, height: i32, basicColor: BasicColor | null): RectangleFilledAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_Animation_0();
        this.jfields_RectangleFilledAnimation();
        this.widthP = width;
        this.heightP = height;
        this.setBasicColorP(basicColor); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    nextFrame(): void {
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.basicSetColorUtil!.setBasicColorP3(graphics, this.getBasicColorP(), this.getColor()); if (JThrowable.pending !== null) return;
        graphics!.fillRect(x, y, this.widthP, this.heightP); if (JThrowable.pending !== null) return;
    }
    

    setWidth(width: i32): void {
        if (JThrowable.pending !== null) return;
        this.widthP = width;
    }
    

    setHeight(height: i32): void {
        if (JThrowable.pending !== null) return;
        this.heightP = height;
    }
    

    getBasicColorP(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return super.getBasicColorP();
    }
    

    setBasicColorP(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        super.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
    }
}

