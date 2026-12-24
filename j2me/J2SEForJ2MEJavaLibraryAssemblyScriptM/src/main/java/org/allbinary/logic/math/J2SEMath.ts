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
// package org.allbinary.logic.math

@global export class J2SEMath extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.J2SEMath";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (J2SEMath.jclinitDone) return;
        const jsaved = JThrowable.take(); J2SEMath.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        J2SEMath.jclinitDone = true;
        J2SEMath.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: J2SEMath | null = null;
    static get instance(): J2SEMath | null {
        J2SEMath.jclinit();
        return J2SEMath.jv_instance;
    }
    static set instance(value: J2SEMath | null) {
        J2SEMath.jclinit();
        J2SEMath.jv_instance = value;
    }
    static jclinit_instance(): void {
        J2SEMath.jv_instance = new J2SEMath().jinit_J2SEMath_0();
    }

    jinit_J2SEMath_0(): J2SEMath {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): J2SEMath | null {
        return J2SEMath.instance;
    }
    

    round(value: f32): i32 {
        if (JThrowable.pending !== null) return 0;
        return JMath.roundf(value);
    }
    

    abs(value: f32): f32 {
        if (JThrowable.pending !== null) return 0.0;
        return ((value < (<f32>0.0)) ? -value : value);
    }
    

    absdouble(value: f64): f64 {
        if (JThrowable.pending !== null) return 0.0;
        return ((value < 0.0) ? -value : value);
    }
}

