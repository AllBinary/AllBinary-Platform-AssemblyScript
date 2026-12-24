/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// import org.allbinary.logic.string.StringUtil

@global export class NullThread extends JObject {

    jclassName(): string {
        return "org.allbinary.thread.NullThread";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullThread.jclinitDone) return;
        const jsaved = JThrowable.take(); NullThread.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullThread.jclinitDone = true;
        NullThread.jclinit_NULL_THREAD(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_THREAD: JThread | null = null;
    static get NULL_THREAD(): JThread | null {
        NullThread.jclinit();
        return NullThread.jv_NULL_THREAD;
    }
    static set NULL_THREAD(value: JThread | null) {
        NullThread.jclinit();
        NullThread.jv_NULL_THREAD = value;
    }
    static jclinit_NULL_THREAD(): void {
        NullThread.jv_NULL_THREAD = new JThread().jinit_JThread_2(NullRunnable.getInstance(), jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING);
    }

    jinit_NullThread_0(): NullThread {
        super.jinit_JObject_0();
        return this;
    }
}

