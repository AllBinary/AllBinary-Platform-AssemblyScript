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
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.communication.log.LogUtil

//This is mainly for network communications.
@global export class ImageThreadPool extends ThreadPool {

    jclassName(): string {
        return "org.allbinary.thread.ImageThreadPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageThreadPool.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageThreadPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageThreadPool.jclinitDone = true;
        ImageThreadPool.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThreadPool | null = null;
    static get instance(): ThreadPool | null {
        ImageThreadPool.jclinit();
        return ImageThreadPool.jv_instance;
    }
    static set instance(value: ThreadPool | null) {
        ImageThreadPool.jclinit();
        ImageThreadPool.jv_instance = value;
    }
    static jclinit_instance(): void {
        ImageThreadPool.jv_instance = new ImageThreadPool().jinit_ImageThreadPool_3("ImageLoader", 1, ThreadPool.NORMAL_PRIORITY);
    }
    logUtil: LogUtil | null = null;

    jfields_ImageThreadPool(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    static getInstance(): ThreadPool | null {
        return ImageThreadPool.instance;
    }
    

    jinit_ImageThreadPool_3(poolName: string | null, numThreads: i32, priority: i32): ImageThreadPool {
        if (JThrowable.pending !== null) return this;
        super.jinit_ThreadPool_3(poolName, numThreads, priority);
        this.jfields_ImageThreadPool();
        return this;
    }
    

    runTask(task: JRunnable | null): void {
        if (JThrowable.pending !== null) return;
        super.runTask(task); if (JThrowable.pending !== null) return;
    }
    

    startTask(task: JRunnable | null): void {
    }
    

    completedTask(task: JRunnable | null): void {
    }
}

