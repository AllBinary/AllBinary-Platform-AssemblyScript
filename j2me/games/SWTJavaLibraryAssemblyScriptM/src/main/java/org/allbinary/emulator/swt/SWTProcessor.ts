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
// import org.allbinary.thread.NullRunnable
// import org.eclipse.swt.widgets.EclipseDisplay

@global export class SWTProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.emulator.swt.SWTProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SWTProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); SWTProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SWTProcessor.jclinitDone = true;
        SWTProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SWTProcessor | null = null;
    static get instance(): SWTProcessor | null {
        SWTProcessor.jclinit();
        return SWTProcessor.jv_instance;
    }
    static set instance(value: SWTProcessor | null) {
        SWTProcessor.jclinit();
        SWTProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        SWTProcessor.jv_instance = new SWTProcessor().jinit_SWTProcessor_0();
    }
    runnable: JRunnable | null = null;

    jfields_SWTProcessor(): void {
    this.runnable = NullRunnable.getInstance();
    }
    

    static getInstance(): SWTProcessor | null {
        return SWTProcessor.instance;
    }
    

    jinit_SWTProcessor_0(): SWTProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_SWTProcessor();
        return this;
    }
    

    process(display: EclipseDisplay | null): void {
        if (JThrowable.pending !== null) return;
        display!.sleep(); if (JThrowable.pending !== null) return;
    }
}

