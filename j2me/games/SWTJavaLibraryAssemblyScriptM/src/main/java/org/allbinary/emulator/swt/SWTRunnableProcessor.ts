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
// package org.allbinary.emulator.swt
// import org.eclipse.swt.widgets.EclipseDisplay

@global export class SWTRunnableProcessor extends SWTProcessor {

    jclassName(): string {
        return "org.allbinary.emulator.swt.SWTRunnableProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SWTRunnableProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); SWTRunnableProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SWTRunnableProcessor.jclinitDone = true;
        SWTRunnableProcessor.jclinit_instanceR(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceR: SWTRunnableProcessor | null = null;
    static get instanceR(): SWTRunnableProcessor | null {
        SWTRunnableProcessor.jclinit();
        return SWTRunnableProcessor.jv_instanceR;
    }
    static set instanceR(value: SWTRunnableProcessor | null) {
        SWTRunnableProcessor.jclinit();
        SWTRunnableProcessor.jv_instanceR = value;
    }
    static jclinit_instanceR(): void {
        SWTRunnableProcessor.jv_instanceR = new SWTRunnableProcessor().jinit_SWTRunnableProcessor_0();
    }
    

    static getInstance(): SWTRunnableProcessor | null {
        return SWTRunnableProcessor.instanceR;
    }
    

    jinit_SWTRunnableProcessor_0(): SWTRunnableProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_SWTProcessor_0();
        return this;
    }
    

    process(display: EclipseDisplay | null): void {
        if (JThrowable.pending !== null) return;
        this.runnable!.run(); if (JThrowable.pending !== null) return;
    }
}

