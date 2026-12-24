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
// package org.allbinary.animation.image
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.game.Sprite
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.graphics.Anchor

@global export class TopToBottomImageAnimation extends ImageSegmentAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.TopToBottomImageAnimation";
    }
    currentHeight: i32 = 0;
    anchor_TopToBottomImageAnimation: i32 = 0;

    jfields_TopToBottomImageAnimation(): void {
    
    this.anchor_TopToBottomImageAnimation = Anchor.TOP_LEFT;
    }
    

    jinit_TopToBottomImageAnimation_3(image: Image | null, sequenceArray: StaticArray<i32> | null, animationBehavior: AnimationBehavior | null): TopToBottomImageAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_ImageSegmentAnimation_3(image, sequenceArray, animationBehavior);
        this.jfields_TopToBottomImageAnimation();
        this.currentHeight = 0;
        if (JArrays.get(this.getSequence(), 0) == -1) { if (JThrowable.pending !== null) return this;
            this.setFrame(this.getSize() - 1); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        if (JArrays.get(this.getSequence(), 0) == -1) { if (JThrowable.pending !== null) return;
            super.previousFrame(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            super.nextFrame(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.update(); if (JThrowable.pending !== null) return;
    }
    

    previousFrame(): void {
        if (JThrowable.pending !== null) return;
        if (JArrays.get(this.getSequence(), 0) == -1) { if (JThrowable.pending !== null) return;
            super.nextFrame(); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            super.previousFrame(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.update(); if (JThrowable.pending !== null) return;
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        super.setFrame(index); if (JThrowable.pending !== null) return;
        this.update(); if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        { const jt = jidiv(<i32>(this.getDrawHeight() * this.getFrame()), <i32>(this.getSize())); if (JThrowable.pending !== null) return; this.currentHeight = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        graphics!.drawRegion(this.getImage(), this.getStartX(), this.getStartY(), this.getDrawWidth(), this.currentHeight, Sprite.TRANS_NONE, x, y, this.anchor_TopToBottomImageAnimation); if (JThrowable.pending !== null) return;
    }
}

