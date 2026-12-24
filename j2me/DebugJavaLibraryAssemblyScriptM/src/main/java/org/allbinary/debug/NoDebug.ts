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
// package org.allbinary.debug

@global export class NoDebug extends JObject implements DebugInterface {

    jclassName(): string {
        return "org.allbinary.debug.NoDebug";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoDebug.jclinitDone) return;
        const jsaved = JThrowable.take(); NoDebug.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoDebug.jclinitDone = true;
        NoDebug.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: DebugInterface | null = null;
    static get SINGLETON(): DebugInterface | null {
        NoDebug.jclinit();
        return NoDebug.jv_SINGLETON;
    }
    static set SINGLETON(value: DebugInterface | null) {
        NoDebug.jclinit();
        NoDebug.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NoDebug.jv_SINGLETON = new NoDebug().jinit_NoDebug_0();
    }

    jinit_NoDebug_0(): NoDebug {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DebugInterface | null {
        return NoDebug.SINGLETON;
    }
    

    start(): void {
    }
    

    stop(): void {
    }
    

    getMaxTime(): i64 {
        return (<i64>10000);
    }
    

    getStartTime(): i64 {
        return (<i64>0);
    }
    

    isRunning(): bool {
        return false;
    }
}

