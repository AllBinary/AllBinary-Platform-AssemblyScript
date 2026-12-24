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
// package org.allbinary.media

@global export class AllBinaryNoVibration extends AllBinaryVibrationME {

    jclassName(): string {
        return "org.allbinary.media.AllBinaryNoVibration";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AllBinaryNoVibration.jclinitDone) return;
        const jsaved = JThrowable.take(); AllBinaryNoVibration.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AllBinaryNoVibration.jclinitDone = true;
        AllBinaryNoVibration.jclinit_NO_VIBRATION(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NO_VIBRATION: AllBinaryVibrationME | null = null;
    static get NO_VIBRATION(): AllBinaryVibrationME | null {
        AllBinaryNoVibration.jclinit();
        return AllBinaryNoVibration.jv_NO_VIBRATION;
    }
    static set NO_VIBRATION(value: AllBinaryVibrationME | null) {
        AllBinaryNoVibration.jclinit();
        AllBinaryNoVibration.jv_NO_VIBRATION = value;
    }
    static jclinit_NO_VIBRATION(): void {
        AllBinaryNoVibration.jv_NO_VIBRATION = new AllBinaryNoVibration().jinit_AllBinaryNoVibration_0();
    }

    jinit_AllBinaryNoVibration_0(): AllBinaryNoVibration {
        super.jinit_AllBinaryVibrationME_0();
        return this;
    }
    

    vibrate(duration: i32, type: i32, volume: i32): void {
    }
}

