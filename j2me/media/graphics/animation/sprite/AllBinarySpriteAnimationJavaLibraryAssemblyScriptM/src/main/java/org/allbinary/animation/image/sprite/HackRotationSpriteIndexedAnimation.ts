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
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.game.Sprite
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.animation.RotationAnimation
// import org.allbinary.logic.math.PrimitiveIntUtil
// import org.allbinary.math.AngleInfo
// import org.allbinary.util.CircularIndexUtil

@global export class HackRotationSpriteIndexedAnimation extends RotationAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.sprite.HackRotationSpriteIndexedAnimation";
    }
    sprite: Sprite | null = null;
    image: Image | null = null;

    jfields_HackRotationSpriteIndexedAnimation(): void {
    
    
    }
    

    jinit_HackRotationSpriteIndexedAnimation_4(sprite: Sprite | null, image: Image | null, angleInfo: AngleInfo | null, animationBehavior: AnimationBehavior | null): HackRotationSpriteIndexedAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_RotationAnimation_3(angleInfo, CircularIndexUtil.createInstance(jidiv(<i32>(360), <i32>((<i32>(jnp<AngleIncrementInfo | null>(angleInfo!.getAngleIncrementInfo()).getAngleIncrement()))))), animationBehavior);
        this.jfields_HackRotationSpriteIndexedAnimation(); if (JThrowable.pending !== null) return this;
        this.sprite = sprite;
        this.image = image;
        return this;
    }
    

    getAnimationSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getSize();
    }
    

    paintFrame(g: Graphics | null, frame: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(frame); if (JThrowable.pending !== null) return;
        this.paintXY(g, x, y); if (JThrowable.pending !== null) return;
    }
    

    paintXY(g: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.setPosition(x, y); if (JThrowable.pending !== null) return;
        this.paint(g); if (JThrowable.pending !== null) return;
    }
    

    paint(g: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.paint(g); if (JThrowable.pending !== null) return;
    }
    

    nextRotation(): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.nextFrame(); if (JThrowable.pending !== null) return;
    }
    

    previousRotation(): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.prevFrame(); if (JThrowable.pending !== null) return;
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.sprite!.getRawFrameCount();
    }
    

    setFrame(frame: i32): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.setFrame(frame); if (JThrowable.pending !== null) return;
    }
    

    getFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.sprite!.getFrame();
    }
    

    setSequence(sequence: StaticArray<i32> | null): void {
    }
    

    getSequence(): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        return PrimitiveIntUtil.getArrayInstance();
    }
}

