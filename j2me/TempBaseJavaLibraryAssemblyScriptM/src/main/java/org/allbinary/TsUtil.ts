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
// package org.allbinary

//TempBase
@global export class TsUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.TsUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TsUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); TsUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TsUtil.jclinitDone = true;
        TsUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TsUtil | null = null;
    static get instance(): TsUtil | null {
        TsUtil.jclinit();
        return TsUtil.jv_instance;
    }
    static set instance(value: TsUtil | null) {
        TsUtil.jclinit();
        TsUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        TsUtil.jv_instance = new TsUtil().jinit_TsUtil_0();
    }

    jinit_TsUtil_0(): TsUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): TsUtil | null {
        return TsUtil.instance;
    }
    

    longBitsToDouble(bits: i64): f64 {
        if (JThrowable.pending !== null) return 0.0;
        return JDouble.longBitsToDouble(bits);
    }
    

    intBitsToFloat(bits: i32): f32 {
        if (JThrowable.pending !== null) return 0.0;
        return JFloat.intBitsToFloat(bits);
    }
    

    hashCode1(anyType: Object | null): i32 {
        if (JThrowable.pending !== null) return 0;
        return JObject.jhashCode(anyType);
    }
    

    waitFor(any: Object | null, timeoutMillis: i64): void {
        if (JThrowable.pending !== null) return;
        let anyType: Object | null = changetype<Object | null>(any);
        JObject.jwait(anyType); if (JThrowable.pending !== null) return;
    }
    

    compareTo(a: string | null, b: string | null): i32 {
        if (JThrowable.pending !== null) return 0;
        return JString.compareTo1(a, b);
    }
}

