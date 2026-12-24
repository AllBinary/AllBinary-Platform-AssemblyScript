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

@global export class SWTProcessorUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.emulator.swt.SWTProcessorUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SWTProcessorUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); SWTProcessorUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SWTProcessorUtil.jclinitDone = true;
        SWTProcessorUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SWTProcessorUtil | null = null;
    static get instance(): SWTProcessorUtil | null {
        SWTProcessorUtil.jclinit();
        return SWTProcessorUtil.jv_instance;
    }
    static set instance(value: SWTProcessorUtil | null) {
        SWTProcessorUtil.jclinit();
        SWTProcessorUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        SWTProcessorUtil.jv_instance = new SWTProcessorUtil().jinit_SWTProcessorUtil_0();
    }
    swtProcessor: SWTProcessor | null = null;

    jfields_SWTProcessorUtil(): void {
    this.swtProcessor = SWTProcessor.getInstance();
    }

    jinit_SWTProcessorUtil_0(): SWTProcessorUtil {
        super.jinit_JObject_0();
        this.jfields_SWTProcessorUtil();
        return this;
    }
    

    static getInstance(): SWTProcessorUtil | null {
        return SWTProcessorUtil.instance;
    }
}

