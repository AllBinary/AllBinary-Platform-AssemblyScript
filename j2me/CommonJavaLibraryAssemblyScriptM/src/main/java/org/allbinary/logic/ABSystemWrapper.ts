/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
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
// package org.allbinary.logic
// import jsinterop.annotations.JsType

@global export class ABSystemWrapper extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.ABSystemWrapper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ABSystemWrapper.jclinitDone) return;
        const jsaved = JThrowable.take(); ABSystemWrapper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ABSystemWrapper.jclinitDone = true;
        ABSystemWrapper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ABSystemWrapper | null = null;
    static get instance(): ABSystemWrapper | null {
        ABSystemWrapper.jclinit();
        return ABSystemWrapper.jv_instance;
    }
    static set instance(value: ABSystemWrapper | null) {
        ABSystemWrapper.jclinit();
        ABSystemWrapper.jv_instance = value;
    }
    static jclinit_instance(): void {
        ABSystemWrapper.jv_instance = new ABSystemWrapper().jinit_ABSystemWrapper_0();
    }

    jinit_ABSystemWrapper_0(): ABSystemWrapper {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ABSystemWrapper | null {
        return ABSystemWrapper.instance;
    }
    

    arraycopy(src: Object | null, srcPos: i32, dest: Object | null, destPos: i32, length: i32): void {
        if (JThrowable.pending !== null) return;
        JSystem.arraycopy(src, srcPos, dest, destPos, length); if (JThrowable.pending !== null) return;
    }
    

    currentTimeMillis(): i64 {
        if (JThrowable.pending !== null) return 0;
        return JSystem.currentTimeMillis();
    }
}

