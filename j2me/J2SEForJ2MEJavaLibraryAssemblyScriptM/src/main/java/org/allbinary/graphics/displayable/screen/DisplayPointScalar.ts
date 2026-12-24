/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.graphics.displayable.screen
// import org.allbinary.graphics.GPoint

@global export class DisplayPointScalar extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.screen.DisplayPointScalar";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DisplayPointScalar.jclinitDone) return;
        const jsaved = JThrowable.take(); DisplayPointScalar.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DisplayPointScalar.jclinitDone = true;
        DisplayPointScalar.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DisplayPointScalar | null = null;
    static get instance(): DisplayPointScalar | null {
        DisplayPointScalar.jclinit();
        return DisplayPointScalar.jv_instance;
    }
    static set instance(value: DisplayPointScalar | null) {
        DisplayPointScalar.jclinit();
        DisplayPointScalar.jv_instance = value;
    }
    static jclinit_instance(): void {
        DisplayPointScalar.jv_instance = new DisplayPointScalar().jinit_DisplayPointScalar_0();
    }
    

    static getInstance(): DisplayPointScalar | null {
        return DisplayPointScalar.instance;
    }
    

    jinit_DisplayPointScalar_0(): DisplayPointScalar {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    processX(value: i32): i32 {
        return value;
    }
    

    processY(value: i32): i32 {
        return value;
    }
    

    process(point: GPoint | null): GPoint | null {
        return point;
    }
}

