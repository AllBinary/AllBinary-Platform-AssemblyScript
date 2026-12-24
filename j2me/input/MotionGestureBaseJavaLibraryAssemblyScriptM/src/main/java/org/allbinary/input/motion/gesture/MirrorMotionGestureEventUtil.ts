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
// package org.allbinary.input.motion.gesture
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory
// import org.allbinary.input.motion.gesture.observer.MotionEventCircularPool
// import org.allbinary.input.motion.gesture.observer.MotionGestureEvent

@global export class MirrorMotionGestureEventUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.gesture.MirrorMotionGestureEventUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MirrorMotionGestureEventUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); MirrorMotionGestureEventUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MirrorMotionGestureEventUtil.jclinitDone = true;
        MirrorMotionGestureEventUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: MirrorMotionGestureEventUtil | null = null;
    static get instance(): MirrorMotionGestureEventUtil | null {
        MirrorMotionGestureEventUtil.jclinit();
        return MirrorMotionGestureEventUtil.jv_instance;
    }
    static set instance(value: MirrorMotionGestureEventUtil | null) {
        MirrorMotionGestureEventUtil.jclinit();
        MirrorMotionGestureEventUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        MirrorMotionGestureEventUtil.jv_instance = new MirrorMotionGestureEventUtil().jinit_MirrorMotionGestureEventUtil_0();
    }
    motionEventCircularPool: MotionEventCircularPool | null = null;

    jfields_MirrorMotionGestureEventUtil(): void {
    
    }
    

    jinit_MirrorMotionGestureEventUtil_0(): MirrorMotionGestureEventUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_MirrorMotionGestureEventUtil();
        { const jt = MotionEventCircularPool.createPool(JInteger.MAX_VALUE); if (JThrowable.pending !== null) return this; this.motionEventCircularPool = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    mirrorVerticle(motionGestureEvent: MotionGestureEvent | null, halfWidth: i32): MotionGestureEvent | null {
        if (JThrowable.pending !== null) return null;
        let event: MotionGestureEvent | null = this.motionEventCircularPool!.getInstance1(motionGestureEvent!.getMotionGesture()); if (JThrowable.pending !== null) return null;
        let previousNewX: i32 = this.getNewX(jnp<GPoint | null>(motionGestureEvent!.getPreviousPoint()).getX(), halfWidth); if (JThrowable.pending !== null) return null;
        let currentNewX: i32 = this.getNewX(jnp<GPoint | null>(motionGestureEvent!.getCurrentPoint()).getX(), halfWidth); if (JThrowable.pending !== null) return null;
        let pointFactory: PointFactory | null = PointFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let mirroredPreviousPoint: GPoint | null = pointFactory!.createXY(previousNewX, jnp<GPoint | null>(motionGestureEvent!.getPreviousPoint()).getY()); if (JThrowable.pending !== null) return null;
        let mirroredCurrentPoint: GPoint | null = pointFactory!.createXY(currentNewX, jnp<GPoint | null>(motionGestureEvent!.getCurrentPoint()).getY()); if (JThrowable.pending !== null) return null;
        event!.setPreviousPoint(mirroredPreviousPoint); if (JThrowable.pending !== null) return null;
        event!.setCurrentPoint(mirroredCurrentPoint); if (JThrowable.pending !== null) return null;
        return event;
    }
    

    getNewX(x: i32, halfWidth: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let newX: i32 = 0;
        if (x > halfWidth) {
            newX = halfWidth - (x - halfWidth);
        } else {
            newX = halfWidth + (halfWidth - x);
        }
        return newX;
    }
    

    static getInstance(): MirrorMotionGestureEventUtil | null {
        return MirrorMotionGestureEventUtil.instance;
    }
}

