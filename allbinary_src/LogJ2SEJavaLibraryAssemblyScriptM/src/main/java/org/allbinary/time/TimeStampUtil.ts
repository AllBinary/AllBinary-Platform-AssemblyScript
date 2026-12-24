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
// package org.allbinary.time
// import java.text.SimpleDateFormat
// import java.util.Calendar
// import java.util.Date

//ActualPlatform
@global export class TimeStampUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.time.TimeStampUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TimeStampUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); TimeStampUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TimeStampUtil.jclinitDone = true;
        TimeStampUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TimeStampUtil | null = null;
    static get instance(): TimeStampUtil | null {
        TimeStampUtil.jclinit();
        return TimeStampUtil.jv_instance;
    }
    static set instance(value: TimeStampUtil | null) {
        TimeStampUtil.jclinit();
        TimeStampUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        TimeStampUtil.jv_instance = new TimeStampUtil().jinit_TimeStampUtil_0();
    }
    simpleDataFormat: JSimpleDateFormat | null = null;

    jfields_TimeStampUtil(): void {
    this.simpleDataFormat = new JSimpleDateFormat().jinit_JSimpleDateFormat_1("yyyy-MM-dd HH:mm:ss.SSS");
    }
    

    static getInstance(): TimeStampUtil | null {
        return TimeStampUtil.instance;
    }
    

    jinit_TimeStampUtil_0(): TimeStampUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TimeStampUtil();
        return this;
    }
    

    getAsString(): string | null {
        if (JThrowable.pending !== null) return null;
        let calendar: JCalendar | null = JCalendar.getInstance(); if (JThrowable.pending !== null) return null;
        let date: JDate | null = calendar!.getTime(); if (JThrowable.pending !== null) return null;
        return this.simpleDataFormat!.format(date);
    }
}

