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
// package org.allbinary.graphics.paint

@global export class ProcessPaintableSingletonFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.paint.ProcessPaintableSingletonFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ProcessPaintableSingletonFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ProcessPaintableSingletonFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ProcessPaintableSingletonFactory.jclinitDone = true;
        ProcessPaintableSingletonFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: ProcessPaintable | null = null;
    static get SINGLETON(): ProcessPaintable | null {
        ProcessPaintableSingletonFactory.jclinit();
        return ProcessPaintableSingletonFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: ProcessPaintable | null) {
        ProcessPaintableSingletonFactory.jclinit();
        ProcessPaintableSingletonFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        ProcessPaintableSingletonFactory.jv_SINGLETON = new ProcessPaintable().jinit_ProcessPaintable_0();
    }
    

    jinit_ProcessPaintableSingletonFactory_0(): ProcessPaintableSingletonFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ProcessPaintable | null {
        return ProcessPaintableSingletonFactory.SINGLETON;
    }
}

