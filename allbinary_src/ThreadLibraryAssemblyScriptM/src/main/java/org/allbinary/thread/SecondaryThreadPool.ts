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
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil

//This is mainly for network communications.
@global export class SecondaryThreadPool extends ThreadPool {

    jclassName(): string {
        return "org.allbinary.thread.SecondaryThreadPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SecondaryThreadPool.jclinitDone) return;
        const jsaved = JThrowable.take(); SecondaryThreadPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SecondaryThreadPool.jclinitDone = true;
        SecondaryThreadPool.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThreadPool | null = null;
    static get instance(): ThreadPool | null {
        SecondaryThreadPool.jclinit();
        return SecondaryThreadPool.jv_instance;
    }
    static set instance(value: ThreadPool | null) {
        SecondaryThreadPool.jclinit();
        SecondaryThreadPool.jv_instance = value;
    }
    static jclinit_instance(): void {
        SecondaryThreadPool.jv_instance = new SecondaryThreadPool().jinit_SecondaryThreadPool_3("Secondary", 1, ThreadPool.NORMAL_PRIORITY);
    }
    

    static getInstance(): ThreadPool | null {
        return SecondaryThreadPool.instance;
    }
    

    jinit_SecondaryThreadPool_3(poolName: string | null, numThreads: i32, priority: i32): SecondaryThreadPool {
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

