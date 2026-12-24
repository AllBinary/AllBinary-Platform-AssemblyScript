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
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.math.PrimitiveIntUtil
// import org.allbinary.math.AngleInfo
// import org.allbinary.util.CircularIndexUtil

@global export class VectorBaseRotationAnimation extends RotationAnimation implements VectorAnimationInterface, ColorCompositeInterface {

    jclassName(): string {
        return "org.allbinary.animation.VectorBaseRotationAnimation";
    }
    currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null = null;

    jfields_VectorBaseRotationAnimation(): void {
    this.currentPoints = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY_ARRAY;
    }
    

    jinit_VectorBaseRotationAnimation_4(angleInfo: AngleInfo | null, currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null, basicColor: BasicColor | null, animationBehavior: AnimationBehavior | null): VectorBaseRotationAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_RotationAnimation_3(angleInfo, CircularIndexUtil.createInstance(jidiv(<i32>(360), <i32>((<i32>(jnp<AngleIncrementInfo | null>(angleInfo!.getAngleIncrementInfo()).getAngleIncrement()))))), animationBehavior);
        this.jfields_VectorBaseRotationAnimation(); if (JThrowable.pending !== null) return this;
        this.setPoints(currentPoints); if (JThrowable.pending !== null) return this;
        this.setBasicColorP(basicColor); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getAnimationSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.getSize();
    }
    

    getFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.circularIndexUtil!.getIndex();
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.setIndex(index); if (JThrowable.pending !== null) return;
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.next(); if (JThrowable.pending !== null) return;
    }
    

    previousFrame(): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.previous(); if (JThrowable.pending !== null) return;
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
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        this.basicSetColorUtil!.setBasicColorP(graphics, this.basicColor); if (JThrowable.pending !== null) return;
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
    

    getPoints(frame: i32): StaticArray<StaticArray<i32> | null> | null {
        return JArrays.get(this.currentPoints, frame);
    }
    

    setPoints(currentPoints: StaticArray<StaticArray<StaticArray<i32> | null> | null> | null): void {
        if (JThrowable.pending !== null) return;
        this.currentPoints = currentPoints;
        { const jt = CircularIndexUtil.createInstance(this.currentPoints!.length); if (JThrowable.pending !== null) return; this.circularIndexUtil = jt; }; if (JThrowable.pending !== null) return;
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

