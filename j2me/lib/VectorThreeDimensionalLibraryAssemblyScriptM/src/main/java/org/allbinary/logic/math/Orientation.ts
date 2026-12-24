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
// package org.allbinary.logic.math
// import org.allbinary.logic.string.StringMaker

@global export class Orientation extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.Orientation";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Orientation.jclinitDone) return;
        const jsaved = JThrowable.take(); Orientation.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Orientation.jclinitDone = true;
        Orientation.jclinit_NONE(); if (JThrowable.pending !== null) return;
        Orientation.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NONE: Orientation | null = null;
    static get NONE(): Orientation | null {
        Orientation.jclinit();
        return Orientation.jv_NONE;
    }
    static set NONE(value: Orientation | null) {
        Orientation.jclinit();
        Orientation.jv_NONE = value;
    }
    static jclinit_NONE(): void {
        Orientation.jv_NONE = new Orientation().jinit_Orientation_3(0, 0, 0);
    }
    @lazy static jv_SINGLETON: Orientation | null = null;
    static get SINGLETON(): Orientation | null {
        Orientation.jclinit();
        return Orientation.jv_SINGLETON;
    }
    static set SINGLETON(value: Orientation | null) {
        Orientation.jclinit();
        Orientation.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        Orientation.jv_SINGLETON = new Orientation().jinit_Orientation_3(0, 0, 0);
    }
    yaw: BasicDecimal | null = null;
    pitch: BasicDecimal | null = null;
    roll: BasicDecimal | null = null;

    jfields_Orientation(): void {
    this.yaw = new BasicDecimal().jinit_BasicDecimal_1(0);
    this.pitch = new BasicDecimal().jinit_BasicDecimal_1(0);
    this.roll = new BasicDecimal().jinit_BasicDecimal_1(0);
    }
    

    static getInstance3(yaw: i32, pitch: i32, roll: i32): Orientation | null {
        if (JThrowable.pending !== null) return null;
        Orientation.SINGLETON!.yaw!.setint(yaw); if (JThrowable.pending !== null) return null;
        Orientation.SINGLETON!.pitch!.setint(pitch); if (JThrowable.pending !== null) return null;
        Orientation.SINGLETON!.roll!.setint(roll); if (JThrowable.pending !== null) return null;
        return Orientation.SINGLETON;
    }
    

    jinit_Orientation_3(yaw: i32, pitch: i32, roll: i32): Orientation {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Orientation();
        this.yaw!.setint(yaw); if (JThrowable.pending !== null) return this;
        this.pitch!.setint(pitch); if (JThrowable.pending !== null) return this;
        this.roll!.setint(roll); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("Y: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.yaw)); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" P: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.pitch)); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" R: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.roll)); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

