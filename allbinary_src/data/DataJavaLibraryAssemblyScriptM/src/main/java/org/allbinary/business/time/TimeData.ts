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
// package org.allbinary.business.time

@global export class TimeData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.time.TimeData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TimeData.jclinitDone) return;
        const jsaved = JThrowable.take(); TimeData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TimeData.jclinitDone = true;
        TimeData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TimeData | null = null;
    static get instance(): TimeData | null {
        TimeData.jclinit();
        return TimeData.jv_instance;
    }
    static set instance(value: TimeData | null) {
        TimeData.jclinit();
        TimeData.jv_instance = value;
    }
    static jclinit_instance(): void {
        TimeData.jv_instance = new TimeData().jinit_TimeData_0();
    }
    NAME: string | null = null;
    START: string | null = null;
    END: string | null = null;

    jfields_TimeData(): void {
    this.NAME = "TIME_NAME";
    this.START = "TIME_START";
    this.END = "TIME_END";
    }
    

    static getInstance(): TimeData | null {
        return TimeData.instance;
    }
    

    jinit_TimeData_0(): TimeData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TimeData();
        return this;
    }
}

