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
// package org.allbinary.logic.communication.log

//ActualPlatform
@global export class LogUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.LogUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LogUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogUtil.jclinitDone = true;
        LogUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LogUtil | null = null;
    static get instance(): LogUtil | null {
        LogUtil.jclinit();
        return LogUtil.jv_instance;
    }
    static set instance(value: LogUtil | null) {
        LogUtil.jclinit();
        LogUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LogUtil.jv_instance = new LogUtil().jinit_LogUtil_0();
    }
    

    static getInstance(): LogUtil | null {
        return LogUtil.instance;
    }
    

    jinit_LogUtil_0(): LogUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    putP(log: Log | null): void {
    }
    

    putF(specialMessage: string | null, anyType: Object | null, functionName: string | null): void {
    }
    

    putFS(specialMessage: string | null, className: string | null, functionName: string | null): void {
    }
    

    put(specialMessage: string | null, anyType: Object | null, functionName: string | null, exception: Object | null): void {
    }
}

