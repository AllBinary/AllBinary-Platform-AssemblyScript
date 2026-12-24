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
// import org.allbinary.direction.Direction
// import org.allbinary.direction.DirectionUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.math.Angle
// import org.allbinary.math.AngleInfo
// import org.allbinary.math.FrameUtil
// import org.allbinary.util.CircularIndexUtil

@global export class RotationAnimation extends IndexedAnimation implements RotationAnimationInterface, DirectionalInterface {

    jclassName(): string {
        return "org.allbinary.animation.RotationAnimation";
    }
    frameUtil: FrameUtil | null = null;
    directionUtil: DirectionUtil | null = null;
    angleInfo: AngleInfo | null = null;
    circularIndexUtil: CircularIndexUtil | null = null;

    jfields_RotationAnimation(): void {
    this.frameUtil = FrameUtil.getInstance();
    this.directionUtil = DirectionUtil.getInstance();
    
    
    }
    

    jinit_RotationAnimation_3(angleInfo: AngleInfo | null, circularIndexUtil: CircularIndexUtil | null, animationBehavior: AnimationBehavior | null): RotationAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_IndexedAnimation_1(animationBehavior);
        this.jfields_RotationAnimation();
        this.angleInfo = angleInfo;
        this.circularIndexUtil = circularIndexUtil;
        return this;
    }
    

    nextRotationX(): void {
    }
    

    previousRotationX(): void {
    }
    

    nextRotation(): void {
        if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(this.circularIndexUtil!.next()); if (JThrowable.pending !== null) return;
    }
    

    previousRotation(): void {
        if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(this.circularIndexUtil!.previous()); if (JThrowable.pending !== null) return;
    }
    

    nextRotationZ(): void {
    }
    

    previousRotationZ(): void {
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        this.circularIndexUtil!.setIndex(index); if (JThrowable.pending !== null) return;
        let newFrame: i32 = this.circularIndexUtil!.getIndex(); if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(newFrame); if (JThrowable.pending !== null) return;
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
    

    adjustFrameToAngle(angle: Angle | null): void {
        if (JThrowable.pending !== null) return;
        this.adjustFrame(angle!.getValue()); if (JThrowable.pending !== null) return;
    }
    

    adjustFrame(angle: i16): void {
        if (JThrowable.pending !== null) return;
        this.setFrame(this.frameUtil!.getFrameForAngle(angle, (<i32>(jnp<AngleIncrementInfo | null>(this.angleInfo!.getAngleIncrementInfo()).getAngleIncrement())))); if (JThrowable.pending !== null) return;
    }
    

    getFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.circularIndexUtil!.getIndex();
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.circularIndexUtil!.getSize();
    }
    

    getAngleInfoP(): AngleInfo | null {
        return this.angleInfo;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(super.toString())).append("circularIndexUtil: ")).append(JObject.jtoString(this.circularIndexUtil))).append("angleInfo: ")).append(JObject.jtoString(this.angleInfo)));
    }
}

