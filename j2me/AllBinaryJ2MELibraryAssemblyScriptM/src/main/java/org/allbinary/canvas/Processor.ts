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
// package org.allbinary.canvas

@global export class Processor extends JObject {

    jclassName(): string {
        return "org.allbinary.canvas.Processor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Processor.jclinitDone) return;
        const jsaved = JThrowable.take(); Processor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Processor.jclinitDone = true;
        Processor.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: Processor | null = null;
    static get SINGLETON(): Processor | null {
        Processor.jclinit();
        return Processor.jv_SINGLETON;
    }
    static set SINGLETON(value: Processor | null) {
        Processor.jclinit();
        Processor.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        Processor.jv_SINGLETON = new Processor().jinit_Processor_0();
    }

    jinit_Processor_0(): Processor {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): Processor | null {
        return Processor.SINGLETON;
    }
    

    process(): void {
    }
    

    processt(timeDelta: i64): void {
    }
}

