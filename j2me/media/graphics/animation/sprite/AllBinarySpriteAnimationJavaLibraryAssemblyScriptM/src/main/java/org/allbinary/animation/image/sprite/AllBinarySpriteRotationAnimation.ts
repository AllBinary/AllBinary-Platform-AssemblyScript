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
// package org.allbinary.animation.image.sprite
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.game.Sprite
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.direction.Direction
// import org.allbinary.math.Angle
// import org.allbinary.math.AngleFactory
// import org.allbinary.math.AngleInfo

@global export class AllBinarySpriteRotationAnimation extends HackRotationSpriteIndexedAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.sprite.AllBinarySpriteRotationAnimation";
    }
    

    jinit_AllBinarySpriteRotationAnimation_3(sprite: Sprite | null, image: Image | null, animationBehavior: AnimationBehavior | null): AllBinarySpriteRotationAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_HackRotationSpriteIndexedAnimation_4(sprite, image, AngleInfo.getInstance1((<i16>((jidiv(<i32>((<i32>(jnp<AngleFactory | null>(AngleFactory.getInstance()).TOTAL_ANGLE))), <i32>(sprite!.getRawFrameCount())))))), animationBehavior); if (JThrowable.pending !== null) return this;
        this.angleInfo!.adjustAngle(this.sprite!.getFrame()); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    nextRotation(): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.nextFrame(); if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(this.sprite!.getFrame()); if (JThrowable.pending !== null) return;
    }
    

    previousRotation(): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.prevFrame(); if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(this.sprite!.getFrame()); if (JThrowable.pending !== null) return;
    }
    

    setFrameByDirection(direction: Direction | null): void {
        if (JThrowable.pending !== null) return;
        let angle: Angle | null = this.directionUtil!.getFrameAngle(direction); if (JThrowable.pending !== null) return;
        this.adjustFrameToAngle(angle); if (JThrowable.pending !== null) return;
    }
    

    setFrameToAngle(angle: Angle | null): void {
        if (JThrowable.pending !== null) return;
        this.adjustFrameToAngle(angle); if (JThrowable.pending !== null) return;
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.setFrame(index); if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(this.getFrame()); if (JThrowable.pending !== null) return;
    }
    

    adjustFrameToAngle(angle: Angle | null): void {
        if (JThrowable.pending !== null) return;
        this.adjustFrame(angle!.getValue()); if (JThrowable.pending !== null) return;
    }
    

    adjustFrame(angle: i16): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(this.frameUtil!.getFrameForAngle(angle, (<i32>(jnp(this.angleInfo!.getAngleIncrementInfo()).getAngleIncrement())))); if (JThrowable.pending !== null) return;
    }
}

