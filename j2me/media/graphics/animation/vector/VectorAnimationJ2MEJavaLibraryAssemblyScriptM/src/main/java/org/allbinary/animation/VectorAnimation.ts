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
// package org.allbinary.animation
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.NullImage
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.math.PrimitiveIntUtil
// import org.allbinary.util.CircularIndexUtil

@global export class VectorAnimation extends IndexedAnimation implements VectorAnimationInterface, ColorCompositeInterface {

    jclassName(): string {
        return "org.allbinary.animation.VectorAnimation";
    }
    currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = null;
    circularIndexUtil: CircularIndexUtil | null = null;

    jfields_VectorAnimation(): void {
    this.currentPoints = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY_ARRAY;
    this.circularIndexUtil = CircularIndexUtil.createInstance(0);
    }
    

    static createVectorAnimation(currentPoints2: StaticArray<StaticArray<i32> | null> | null, basicColor: BasicColor | null, animationBehavior: AnimationBehavior | null): VectorAnimation | null {
        if (JThrowable.pending !== null) return null;
        let currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = JArrays.new3<i32>(1, currentPoints2!.length, 2);
        let size: i32 = currentPoints2!.length;
        for (let index: i32 = 0; index < size; index++) {
            JArrays.put(JArrays.get(JArrays.get(currentPoints, 0), index), 0, JArrays.get(JArrays.get(currentPoints2, index), 0)); if (JThrowable.pending !== null) return null;
            JArrays.put(JArrays.get(JArrays.get(currentPoints, 0), index), 1, JArrays.get(JArrays.get(currentPoints2, index), 1)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return new VectorAnimation().jinit_VectorAnimation_3(currentPoints, basicColor, animationBehavior);
    }
    

    jinit_VectorAnimation_3(currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null, basicColor: BasicColor | null, animationBehavior: AnimationBehavior | null): VectorAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_IndexedAnimation_1(animationBehavior);
        this.jfields_VectorAnimation();
        this.setPoints(currentPoints); if (JThrowable.pending !== null) return this;
        this.setBasicColorP(basicColor); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setBasicColorP(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        let changed: bool = false;
        if (this.getBasicColorP() == null || jnp(this.getBasicColorP()).intValue() != basicColor!.intValue()) { if (JThrowable.pending !== null) return;
            changed = true;
        } if (JThrowable.pending !== null) return;
        super.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
        if (changed) {
            this.updateModifiers(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    changeBasicColor(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        let changed: bool = false;
        if (this.getChangeBasicColor() == null || jnp(this.getChangeBasicColor()).intValue() != basicColor!.intValue()) { if (JThrowable.pending !== null) return;
            changed = true;
        } if (JThrowable.pending !== null) return;
        super.changeBasicColor(basicColor); if (JThrowable.pending !== null) return;
        if (changed) {
            this.updateModifiers(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setAlpha(alpha: i32): void {
        if (JThrowable.pending !== null) return;
        let changed: bool = false;
        if (this.alphaP != alpha) {
            changed = true;
        }
        super.setAlpha(alpha); if (JThrowable.pending !== null) return;
        if (changed) {
            this.updateModifiers(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setScale(scaleX: f32, scaleY: f32): void {
    }
    

    setMaxScale(maxScaleX: f32, maxScaleY: f32): void {
    }
    

    updateModifiers(): void {
    }
    

    getAnimationSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getSize();
    }
    

    getSize(): i32 {
        return this.currentPoints!.length;
    }
    

    setSequence(sequence: StaticArray<i32> | null): void {
    }
    

    getSequence(): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        return PrimitiveIntUtil.getArrayInstance();
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.next(); if (JThrowable.pending !== null) return;
    }
    

    previousFrame(): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.previous(); if (JThrowable.pending !== null) return;
    }
    

    paintVectors(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        do {
            let nextPointX: i32 = 0;
            let nextPointY: i32 = 0;
            let nextPoint: StaticArray<i32> | null = null;
            let point: StaticArray<i32> | null = null;
            let currentPointsFrame: StaticArray<StaticArray<i32> | null> | null = JArrays.getn(this.currentPoints, jnn(this.circularIndexUtil).getIndex()); if (JThrowable.pending !== null) break;
            let size: i32 = JArrays.len(currentPointsFrame); if (JThrowable.pending !== null) break;
            let index: i32 = size - 2;
            while (--index >= 0) {
                { const jt = JArrays.getn(currentPointsFrame, index); if (JThrowable.pending !== null) break; nextPoint = jt; }; if (JThrowable.pending !== null) break;
                { const jt = JArrays.getn(currentPointsFrame, index + 1); if (JThrowable.pending !== null) break; point = jt; }; if (JThrowable.pending !== null) break;
                { const jt = JArrays.getn(nextPoint, 0); if (JThrowable.pending !== null) break; nextPointX = jt; }; if (JThrowable.pending !== null) break;
                { const jt = JArrays.getn(nextPoint, 1); if (JThrowable.pending !== null) break; nextPointY = jt; }; if (JThrowable.pending !== null) break;
                if (nextPointX != 1000) {
                    jnn(graphics).drawLine(JArrays.getn(point, 0) + x, JArrays.getn(point, 1) + y, nextPointX + x, nextPointY + y); if (JThrowable.pending !== null) break;
                } else {
                    index--;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "paintVectors", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.basicSetColorUtil!.setBasicColorP(graphics, this.basicColor); if (JThrowable.pending !== null) return;
        this.paintVectors(graphics, x, y); if (JThrowable.pending !== null) return;
    }
    

    getFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.circularIndexUtil!.getIndex();
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.setIndex(index); if (JThrowable.pending !== null) return;
    }
    

    getPoints(frame: i32): StaticArray<StaticArray<i32> | null> | null {
        return JArrays.get(this.currentPoints, frame);
    }
    

    setPoints(currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null): void {
        if (JThrowable.pending !== null) return;
        this.currentPoints = currentPoints;
        { const jt = CircularIndexUtil.createInstance(currentPoints!.length); if (JThrowable.pending !== null) return; this.circularIndexUtil = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getBasicColorP(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return super.getBasicColorP();
    }
}

