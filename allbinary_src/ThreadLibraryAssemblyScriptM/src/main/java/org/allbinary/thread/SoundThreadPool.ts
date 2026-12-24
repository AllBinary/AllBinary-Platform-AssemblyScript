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
// package org.allbinary.thread

@global export class SoundThreadPool extends JObject {

    jclassName(): string {
        return "org.allbinary.thread.SoundThreadPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SoundThreadPool.jclinitDone) return;
        const jsaved = JThrowable.take(); SoundThreadPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SoundThreadPool.jclinitDone = true;
        SoundThreadPool.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThreadPool | null = null;
    static get instance(): ThreadPool | null {
        SoundThreadPool.jclinit();
        return SoundThreadPool.jv_instance;
    }
    static set instance(value: ThreadPool | null) {
        SoundThreadPool.jclinit();
        SoundThreadPool.jv_instance = value;
    }
    static jclinit_instance(): void {
        SoundThreadPool.jv_instance = new ThreadPool().jinit_ThreadPool_3("Sound", 1, ThreadPool.NORMAL_PRIORITY);
    }

    jinit_SoundThreadPool_0(): SoundThreadPool {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ThreadPool | null {
        return SoundThreadPool.instance;
    }
}

