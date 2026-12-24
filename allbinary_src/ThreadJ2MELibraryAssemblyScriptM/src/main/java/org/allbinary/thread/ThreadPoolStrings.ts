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

@global export class ThreadPoolStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.thread.ThreadPoolStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ThreadPoolStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); ThreadPoolStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ThreadPoolStrings.jclinitDone = true;
        ThreadPoolStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThreadPoolStrings | null = null;
    static get instance(): ThreadPoolStrings | null {
        ThreadPoolStrings.jclinit();
        return ThreadPoolStrings.jv_instance;
    }
    static set instance(value: ThreadPoolStrings | null) {
        ThreadPoolStrings.jclinit();
        ThreadPoolStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        ThreadPoolStrings.jv_instance = new ThreadPoolStrings().jinit_ThreadPoolStrings_0();
    }
    ADD_TASK: string | null = null;
    START_TASK: string | null = null;
    COMPLETE_TASK: string | null = null;

    jfields_ThreadPoolStrings(): void {
    this.ADD_TASK = "addTask";
    this.START_TASK = "Started Task: ";
    this.COMPLETE_TASK = "Completed Task: ";
    }

    jinit_ThreadPoolStrings_0(): ThreadPoolStrings {
        super.jinit_JObject_0();
        this.jfields_ThreadPoolStrings();
        return this;
    }
    

    static getInstance(): ThreadPoolStrings | null {
        return ThreadPoolStrings.instance;
    }
}

