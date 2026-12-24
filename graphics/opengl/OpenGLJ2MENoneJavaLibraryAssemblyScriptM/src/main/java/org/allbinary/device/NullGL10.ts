/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.device
// import javax.microedition.khronos.opengles.GL10

@global export class NullGL10 extends JObject implements GL10 {

    jclassName(): string {
        return "org.allbinary.device.NullGL10";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullGL10.jclinitDone) return;
        const jsaved = JThrowable.take(); NullGL10.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullGL10.jclinitDone = true;
        NullGL10.jclinit_NULL_GL10(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GL10: NullGL10 | null = null;
    static get NULL_GL10(): NullGL10 | null {
        NullGL10.jclinit();
        return NullGL10.jv_NULL_GL10;
    }
    static set NULL_GL10(value: NullGL10 | null) {
        NullGL10.jclinit();
        NullGL10.jv_NULL_GL10 = value;
    }
    static jclinit_NULL_GL10(): void {
        NullGL10.jv_NULL_GL10 = new NullGL10().jinit_NullGL10_0();
    }

    jinit_NullGL10_0(): NullGL10 {
        super.jinit_JObject_0();
        return this;
    }
}

