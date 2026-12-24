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
// package org.allbinary.input.motion
// import org.allbinary.graphics.CustomGPoint
// import org.allbinary.graphics.GPointCircularPool
// import org.allbinary.input.motion.gesture.MotionGestureRecognizer

@global export class GestureOnlyMotionRecognizer extends MotionRecognizer {

    jclassName(): string {
        return "org.allbinary.input.motion.GestureOnlyMotionRecognizer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GestureOnlyMotionRecognizer.jclinitDone) return;
        const jsaved = JThrowable.take(); GestureOnlyMotionRecognizer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GestureOnlyMotionRecognizer.jclinitDone = true;
        GestureOnlyMotionRecognizer.jclinit_index(); if (JThrowable.pending !== null) return;
        GestureOnlyMotionRecognizer.jclinit_pointCircularPool(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_index: i32 = 0;
    static get index(): i32 {
        GestureOnlyMotionRecognizer.jclinit();
        return GestureOnlyMotionRecognizer.jv_index;
    }
    static set index(value: i32) {
        GestureOnlyMotionRecognizer.jclinit();
        GestureOnlyMotionRecognizer.jv_index = value;
    }
    static jclinit_index(): void {
        GestureOnlyMotionRecognizer.jv_index = 0;
    }
    @lazy static jv_pointCircularPool: GPointCircularPool | null = null;
    static get pointCircularPool(): GPointCircularPool | null {
        GestureOnlyMotionRecognizer.jclinit();
        return GestureOnlyMotionRecognizer.jv_pointCircularPool;
    }
    static set pointCircularPool(value: GPointCircularPool | null) {
        GestureOnlyMotionRecognizer.jclinit();
        GestureOnlyMotionRecognizer.jv_pointCircularPool = value;
    }
    static jclinit_pointCircularPool(): void {
        GestureOnlyMotionRecognizer.jv_pointCircularPool = new GPointCircularPool().jinit_GPointCircularPool_1(40);
    }
    motionGestureRecognizer: MotionGestureRecognizer | null = null;
    id: i32 = 0;

    jfields_GestureOnlyMotionRecognizer(): void {
    
    
    }
    

    jinit_GestureOnlyMotionRecognizer_0(): GestureOnlyMotionRecognizer {
        if (JThrowable.pending !== null) return this;
        super.jinit_MotionRecognizer_0();
        this.jfields_GestureOnlyMotionRecognizer();
        this.id = GestureOnlyMotionRecognizer.index++;
        { const jt = new MotionGestureRecognizer().jinit_MotionGestureRecognizer_1(this.id); if (JThrowable.pending !== null) return this; this.motionGestureRecognizer = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    processStartMotionEvent(x: i32, y: i32, deviceId: i32, modifiers: i32): void {
        if (JThrowable.pending !== null) return;
        let point: CustomGPoint | null = changetype<CustomGPoint | null>(GestureOnlyMotionRecognizer.pointCircularPool!.getNextInstance()); if (JThrowable.pending !== null) return;
        point!.setX(x); if (JThrowable.pending !== null) return;
        point!.setY(y); if (JThrowable.pending !== null) return;
        this.motionGestureRecognizer!.processPressedMotionEvent(point, deviceId, modifiers); if (JThrowable.pending !== null) return;
    }
    

    processEndMotionEvent(x: i32, y: i32, deviceId: i32, modifiers: i32): void {
        if (JThrowable.pending !== null) return;
        let point: CustomGPoint | null = changetype<CustomGPoint | null>(GestureOnlyMotionRecognizer.pointCircularPool!.getNextInstance()); if (JThrowable.pending !== null) return;
        point!.setX(x); if (JThrowable.pending !== null) return;
        point!.setY(y); if (JThrowable.pending !== null) return;
        this.motionGestureRecognizer!.processReleasedMotionEvent(point, deviceId, modifiers); if (JThrowable.pending !== null) return;
    }
    

    processDraggedMotionEvent(x: i32, y: i32, deviceId: i32, modifiers: i32): void {
        if (JThrowable.pending !== null) return;
        let point: CustomGPoint | null = changetype<CustomGPoint | null>(GestureOnlyMotionRecognizer.pointCircularPool!.getNextInstance()); if (JThrowable.pending !== null) return;
        point!.setX(x); if (JThrowable.pending !== null) return;
        point!.setY(y); if (JThrowable.pending !== null) return;
        this.motionGestureRecognizer!.processDraggedMotionEvent(point, deviceId, modifiers); if (JThrowable.pending !== null) return;
    }
}

