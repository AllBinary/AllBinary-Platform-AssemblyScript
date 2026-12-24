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
// package org.allbinary.animation.special
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.animation.IndexedAnimation
// import org.allbinary.animation.IndexedAnimationBehavior
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.logic.ABSystemWrapper
// import org.allbinary.logic.math.PrimitiveIntUtil

@global export class TitleAnimation extends SpecialAnimation {

    jclassName(): string {
        return "org.allbinary.animation.special.TitleAnimation";
    }
    systemWrapper: ABSystemWrapper | null = null;
    deltaX: f32 = 0.0;
    deltaY: f32 = 0.0;
    deltaZ: f32 = 0.0;
    basicColorArray: StaticArray<BasicColor | null> | null = null;
    dxArray: StaticArray<i32> | null = null;
    dyArray: StaticArray<i32> | null = null;
    widthP: i32 = 0;
    animationInterfaceArray: StaticArray<IndexedAnimation | null> | null = null;
    sizeP: i32 = 0;
    y: i32 = 0;
    lastFrameStartTime: i64 = 0;
    displayInfoSingleton: DisplayInfoSingleton | null = null;
    CLEAR_COLOR: BasicColor | null = null;

    jfields_TitleAnimation(): void {
    this.systemWrapper = ABSystemWrapper.getInstance();
    this.deltaX = 0.0;
    this.deltaY = 0.0;
    this.deltaZ = 0.0;
    
    
    
    
    
    
    
    
    this.displayInfoSingleton = DisplayInfoSingleton.getInstance();
    this.CLEAR_COLOR = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).CLEAR_COLOR;
    }
    

    static createAnimation(animationInterfaceArray: StaticArray<IndexedAnimation | null> | null, basicColorArray: StaticArray<BasicColor | null> | null, dxArray: StaticArray<i32> | null, dyArray: StaticArray<i32> | null, y: i32, width: i32): TitleAnimation | null {
        if (JThrowable.pending !== null) return null;
        return new TitleAnimation().jinit_TitleAnimation_7(animationInterfaceArray, basicColorArray, dxArray, dyArray, y, width, new IndexedAnimationBehavior().jinit_IndexedAnimationBehavior_2(1, 250));
    }
    

    jinit_TitleAnimation_7(animationInterfaceArray: StaticArray<IndexedAnimation | null> | null, basicColorArray: StaticArray<BasicColor | null> | null, dxArray: StaticArray<i32> | null, dyArray: StaticArray<i32> | null, y: i32, width: i32, animationBehavior: AnimationBehavior | null): TitleAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_SpecialAnimation_1(animationBehavior);
        this.jfields_TitleAnimation();
        { const jt = this.systemWrapper!.currentTimeMillis(); if (JThrowable.pending !== null) return this; this.lastFrameStartTime = jt; }; if (JThrowable.pending !== null) return this;
        this.animationInterfaceArray = animationInterfaceArray;
        this.sizeP = this.animationInterfaceArray!.length;
        this.basicColorArray = basicColorArray;
        this.dxArray = dxArray;
        this.dyArray = dyArray;
        this.y = y;
        this.widthP = width;
        this.reset(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        let currentTime: i64 = this.systemWrapper!.currentTimeMillis(); if (JThrowable.pending !== null) return;
        let totalTimeElapsed: i64 = currentTime - this.lastFrameStartTime;
        let indexedAnimationBehavior: IndexedAnimationBehavior | null = changetype<IndexedAnimationBehavior | null>(this.getAnimationBehavior()); if (JThrowable.pending !== null) return;
        if (totalTimeElapsed > indexedAnimationBehavior!.frameDelayTime) {
            this.previousFrame(); if (JThrowable.pending !== null) return;
            this.lastFrameStartTime = currentTime;
        } if (JThrowable.pending !== null) return;
        if (jnp(JArrays.get(this.animationInterfaceArray, 0)).getFrame() == 0) { if (JThrowable.pending !== null) return;
            indexedAnimationBehavior!.loopIndex++;
        } if (JThrowable.pending !== null) return;
    }
    

    isComplete(): bool {
        if (JThrowable.pending !== null) return false;
        let indexedAnimationBehavior: IndexedAnimationBehavior | null = changetype<IndexedAnimationBehavior | null>(this.getAnimationBehavior()); if (JThrowable.pending !== null) return false;
        if (indexedAnimationBehavior!.loopTotal == -1 || indexedAnimationBehavior!.loopIndex < indexedAnimationBehavior!.loopTotal || this.getFrame() != 0) { if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    setSequence(sequence: StaticArray<i32> | null): void {
    }
    

    getSequence(): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        return PrimitiveIntUtil.getArrayInstance();
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return jnp(JArrays.get(this.animationInterfaceArray, 0)).getSize();
    }
    

    getFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return jnp(JArrays.get(this.animationInterfaceArray, 0)).getFrame();
    }
    

    setFrame(frame: i32): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < this.sizeP; index++) {
            jnp(JArrays.get(this.animationInterfaceArray, index)).setFrame(frame); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setLastFrame(): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(this.getSize() - 1); if (JThrowable.pending !== null) return;
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        this.setLastFrame(); if (JThrowable.pending !== null) return;
        let indexedAnimationBehavior: IndexedAnimationBehavior | null = (changetype<IndexedAnimationBehavior | null>(this.getAnimationBehavior())); if (JThrowable.pending !== null) return;
        indexedAnimationBehavior!.reset(); if (JThrowable.pending !== null) return;
    }
    

    previousFrame(): void {
        if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < this.sizeP; index++) {
            jnp(JArrays.get(this.animationInterfaceArray, index)).previousFrame(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    paintFrameXY(graphics: Graphics | null, frame: i32, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(frame); if (JThrowable.pending !== null) return;
        this.paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, ax: i32, ay: i32): void {
        if (JThrowable.pending !== null) return;
        let x: i32 = 0;
        if (this.widthP != JInteger.MIN_VALUE) {
            { const jt = ((this.displayInfoSingleton!.getLastWidth() - this.widthP) / 2); if (JThrowable.pending !== null) return; x = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let deltaX: i32 = 0;
        let deltaY: i32 = 0;
        for (let index: i32 = 0; index < this.sizeP; index++) {
            deltaX = JArrays.get(this.dxArray, index) + x; if (JThrowable.pending !== null) return;
            deltaY = JArrays.get(this.dyArray, index) + this.y; if (JThrowable.pending !== null) return;
            if (JArrays.get(this.basicColorArray, index) != this.CLEAR_COLOR) { if (JThrowable.pending !== null) return;
                this.basicSetColorUtil!.setBasicColorP(graphics, JArrays.get(this.basicColorArray, index)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            jnp(JArrays.get(this.animationInterfaceArray, index)).paintXY(graphics, deltaX, deltaY); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

