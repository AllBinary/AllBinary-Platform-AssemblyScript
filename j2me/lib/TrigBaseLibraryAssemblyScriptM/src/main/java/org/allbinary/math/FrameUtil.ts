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
// package org.allbinary.math
// import jsinterop.annotations.JsType
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsConstructor

@global export class FrameUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.math.FrameUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FrameUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); FrameUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FrameUtil.jclinitDone = true;
        FrameUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FrameUtil | null = null;
    static get instance(): FrameUtil | null {
        FrameUtil.jclinit();
        return FrameUtil.jv_instance;
    }
    static set instance(value: FrameUtil | null) {
        FrameUtil.jclinit();
        FrameUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        FrameUtil.jv_instance = new FrameUtil().jinit_FrameUtil_0();
    }
    

    static getInstance(): FrameUtil | null {
        return FrameUtil.instance;
    }
    

    jinit_FrameUtil_0(): FrameUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getFrameForAngle(angle: i16, angleIncrement: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return jidiv(<i32>(this.adjustAngleToFrameAngle((<i32>(angle)))), <i32>(angleIncrement));
    }
    

    getFrameAngle(frame: i32, angleIncrement: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let frameAngle: i32 = angleIncrement * frame - 90;
        return this.adjustAngleToFrameAngle(frameAngle);
    }
    

    adjustAngleToFrameAngle(currentAngle: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let angleFactory: AngleFactory | null = AngleFactory.getInstance(); if (JThrowable.pending !== null) return 0;
        if (currentAngle > 359) {
            currentAngle = (currentAngle - (<i32>(angleFactory!.TOTAL_ANGLE)));
            while (currentAngle > 359) {
                currentAngle = (currentAngle - (<i32>(angleFactory!.TOTAL_ANGLE)));
            }
        }
        if (currentAngle < 0) {
            currentAngle = (currentAngle + (<i32>(angleFactory!.TOTAL_ANGLE)));
            while (currentAngle < 0) {
                currentAngle = (currentAngle + (<i32>(angleFactory!.TOTAL_ANGLE)));
            }
        }
        return currentAngle;
    }
}

