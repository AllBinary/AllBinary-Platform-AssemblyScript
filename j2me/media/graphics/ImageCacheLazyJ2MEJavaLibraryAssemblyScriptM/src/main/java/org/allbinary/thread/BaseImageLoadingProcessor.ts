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
// package org.allbinary.thread

@global export class BaseImageLoadingProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.thread.BaseImageLoadingProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BaseImageLoadingProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); BaseImageLoadingProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BaseImageLoadingProcessor.jclinitDone = true;
        BaseImageLoadingProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BaseImageLoadingProcessor | null = null;
    static get instance(): BaseImageLoadingProcessor | null {
        BaseImageLoadingProcessor.jclinit();
        return BaseImageLoadingProcessor.jv_instance;
    }
    static set instance(value: BaseImageLoadingProcessor | null) {
        BaseImageLoadingProcessor.jclinit();
        BaseImageLoadingProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        BaseImageLoadingProcessor.jv_instance = new BaseImageLoadingProcessor().jinit_BaseImageLoadingProcessor_0();
    }

    jinit_BaseImageLoadingProcessor_0(): BaseImageLoadingProcessor {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): BaseImageLoadingProcessor | null {
        return BaseImageLoadingProcessor.instance;
    }
    

    runTask(): void {
    }
}

