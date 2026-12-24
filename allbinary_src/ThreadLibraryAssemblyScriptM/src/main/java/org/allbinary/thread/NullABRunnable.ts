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

@global export class NullABRunnable extends ABRunnable {

    jclassName(): string {
        return "org.allbinary.thread.NullABRunnable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullABRunnable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullABRunnable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullABRunnable.jclinitDone = true;
        NullABRunnable.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NullABRunnable | null = null;
    static get instance(): NullABRunnable | null {
        NullABRunnable.jclinit();
        return NullABRunnable.jv_instance;
    }
    static set instance(value: NullABRunnable | null) {
        NullABRunnable.jclinit();
        NullABRunnable.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullABRunnable.jv_instance = new NullABRunnable().jinit_NullABRunnable_0();
    }

    jinit_NullABRunnable_0(): NullABRunnable {
        super.jinit_ABRunnable_0();
        return this;
    }
    

    static getInstance(): NullABRunnable | null {
        return NullABRunnable.instance;
    }
    

    isRunning(): bool {
        return false;
    }
}

