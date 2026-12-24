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
// import org.allbinary.animation.IndexedAnimation
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.color.ColorCompositeInterface
// import org.allbinary.logic.math.PrimitiveIntUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonLabels

@global export class SpriteIndexedAnimation extends IndexedAnimation implements ColorCompositeInterface {

    jclassName(): string {
        return "org.allbinary.animation.image.sprite.SpriteIndexedAnimation";
    }
    sprite: Sprite | null = null;
    image: Image | null = null;
    basicColorArray: StaticArray<BasicColor | null> | null = null;

    jfields_SpriteIndexedAnimation(): void {
    
    
    
    }
    

    jinit_SpriteIndexedAnimation_4(sprite: Sprite | null, image: Image | null, basicColorArray: StaticArray<BasicColor | null> | null, animationBehavior: AnimationBehavior | null): SpriteIndexedAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_IndexedAnimation_1(animationBehavior);
        this.jfields_SpriteIndexedAnimation();
        this.sprite = sprite;
        this.image = image;
        this.basicColorArray = basicColorArray;
        if (this.basicColorArray!.length != 0 && this.getSize() != this.basicColorArray!.length) { if (JThrowable.pending !== null) return this;
            { JThrowable.raise(new JException().jinit_JException_1(JObject.jtoString(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).TOTAL_LABEL)).appendint(this.getSize())).append("!=")).appendint(this.basicColorArray!.length)))); return this; }
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getAnimationSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getSize();
    }
    

    setBasicColorP(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < this.basicColorArray!.length; index++) {
            if (basicColor == JArrays.get(this.basicColorArray, index)) { if (JThrowable.pending !== null) return;
                this.setFrame(index); if (JThrowable.pending !== null) return;
                break;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getBasicColorP(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        if (this.basicColorArray!.length < this.getFrame()) { if (JThrowable.pending !== null) return null;
            return JArrays.get(this.basicColorArray, this.getFrame());
        } else { if (JThrowable.pending !== null) return null;
            return jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    paintFrame(graphics: Graphics | null, frame: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(frame); if (JThrowable.pending !== null) return;
        this.sprite!.setPosition(x, y); if (JThrowable.pending !== null) return;
        this.sprite!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.setPosition(x, y); if (JThrowable.pending !== null) return;
        this.sprite!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.paint(graphics); if (JThrowable.pending !== null) return;
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        this.sprite!.nextFrame(); if (JThrowable.pending !== null) return;
    }
    

    previousFrame(): void {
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
    

    isLastFrame(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.sprite!.getFrame() == this.getSize() - 1) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getLastFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getSize();
    }
    

    setSequence(sequence: StaticArray<i32> | null): void {
    }
    

    getSequence(): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        return PrimitiveIntUtil.getArrayInstance();
    }
    

    close(): void {
    }
    

    finalize(): void {
    }
}

