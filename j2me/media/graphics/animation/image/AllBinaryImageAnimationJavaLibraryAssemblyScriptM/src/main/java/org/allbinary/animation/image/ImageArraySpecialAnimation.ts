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
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.animation.special.SpecialAnimationInterface
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.time.GameTickTimeDelayHelperFactory
// import org.allbinary.time.TimeDelayHelper

@global export class ImageArraySpecialAnimation extends ImageArrayAnimation implements SpecialAnimationInterface {

    jclassName(): string {
        return "org.allbinary.animation.image.ImageArraySpecialAnimation";
    }
    timeDelayHelper: TimeDelayHelper | null = null;
    loopCount: i32 = 0;
    loopCountTotal: i32 = 0;

    jfields_ImageArraySpecialAnimation(): void {
    this.timeDelayHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(270);
    this.loopCount = 0;
    this.loopCountTotal = 1;
    }
    

    jinit_ImageArraySpecialAnimation_2(imageArray: StaticArray<Image | null> | null, animationBehavior: AnimationBehavior | null): ImageArraySpecialAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_ImageArrayAnimation_2(imageArray, animationBehavior);
        this.jfields_ImageArraySpecialAnimation();
        this.reset(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getLoopCount(): i32 {
        return this.loopCount;
    }
    

    setLastFrame(): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.setIndex(this.circularIndexUtil!.getSize() - 1); if (JThrowable.pending !== null) return;
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(this.getSize() - 1); if (JThrowable.pending !== null) return;
        this.loopCount = 0;
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        if (this.getFrame() > 0) { if (JThrowable.pending !== null) return;
            if (this.timeDelayHelper!.isTime(jnp<GameTickTimeDelayHelper | null>(GameTickTimeDelayHelperFactory.getInstance()).startTime)) { if (JThrowable.pending !== null) return;
                this.previousFrame(); if (JThrowable.pending !== null) return;
                if (this.getFrame() == 0) { if (JThrowable.pending !== null) return;
                    this.loopCount++;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isComplete(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.loopCount < this.loopCountTotal || this.getFrame() != 0) { if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        { const jt = jnp<DisplayInfoSingleton | null>(DisplayInfoSingleton.getInstance()).getLastHalfWidth() - (jnp(this.getImage(this.circularIndexUtil!.getIndex())).getWidth() >> 1); if (JThrowable.pending !== null) return; x = jt; }; if (JThrowable.pending !== null) return;
        y = 5;
        super.paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
    }
}

