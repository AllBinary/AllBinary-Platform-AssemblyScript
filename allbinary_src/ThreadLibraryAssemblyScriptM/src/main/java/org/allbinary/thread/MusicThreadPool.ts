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
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil

@global export class MusicThreadPool extends ThreadPool {

    jclassName(): string {
        return "org.allbinary.thread.MusicThreadPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MusicThreadPool.jclinitDone) return;
        const jsaved = JThrowable.take(); MusicThreadPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MusicThreadPool.jclinitDone = true;
        MusicThreadPool.jclinit_THREAD_POOL(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_THREAD_POOL: ThreadPool | null = null;
    static get THREAD_POOL(): ThreadPool | null {
        MusicThreadPool.jclinit();
        return MusicThreadPool.jv_THREAD_POOL;
    }
    static set THREAD_POOL(value: ThreadPool | null) {
        MusicThreadPool.jclinit();
        MusicThreadPool.jv_THREAD_POOL = value;
    }
    static jclinit_THREAD_POOL(): void {
        MusicThreadPool.jv_THREAD_POOL = new ThreadPool().jinit_ThreadPool_3("Music", 2, ThreadPool.NORMAL_PRIORITY);
    }
    

    static getInstance(): ThreadPool | null {
        return MusicThreadPool.THREAD_POOL;
    }
    

    jinit_MusicThreadPool_3(poolName: string | null, numThreads: i32, priority: i32): MusicThreadPool {
        if (JThrowable.pending !== null) return this;
        super.jinit_ThreadPool_3(poolName, numThreads, priority);
        return this;
    }
    

    runTask(task: JRunnable | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(task))).appendlong(JSystem.currentTimeMillis())), this, this.threadPoolStrings!.ADD_TASK); if (JThrowable.pending !== null) return;
        super.runTask(task); if (JThrowable.pending !== null) return;
    }
    

    startTask(task: JRunnable | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.threadPoolStrings!.START_TASK)).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(task))).appendlong(JSystem.currentTimeMillis())), this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
    }
    

    completedTask(task: JRunnable | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.threadPoolStrings!.COMPLETE_TASK)).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(task))).appendlong(JSystem.currentTimeMillis())), this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return;
    }
}

